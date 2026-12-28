// ENTRENAMIENTO (hoenn): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { ruidoFractal as C, tono as S, ruido as qn, punto as w, azarConSemilla as x, TAM_PISO as X, VUELTA as LA, punto as PRI_emb_d, lienzo as PRI_emb_u } from "/js/arenas/common/pixels.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { PR_tex_Hi } from "/js/arenas/common/art-base.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { s as w_2 } from "/js/engine/filter.js";

var HA = {
    cuadro: 40,
    tablillas: 4
  };

function UA(e, t) {
  let {
    cuadro: n,
    tablillas: r
  } = HA, i = n / r, a = qn(23066, X, 40), o = C(23067, X, 50, 2), s = x(23068), c = X / n, l = Array.from({
    length: c * c * r
  }, () => .42 + s() * .22);
  for (let s = 0; s < X; s++)
    for (let u = 0; u < X; u++) {
      let d = Math.floor(u / n),
        f = Math.floor(s / n),
        p = (d + f) % 2 == 0,
        m = p ? u % n : s % n,
        h = p ? s % n : u % n,
        ee = (f * c + d) * r + Math.floor(h / i),
        te = Math.sin(LA * (h % i / 3.2 + .9 * a(u, s) + m / 160)),
        ne = (l[ee] ?? .5) + (o(u, s) - .5) * .2 + (te > .75 ? -.18 : 0);
      h % i === 1 && (ne += .16);
      let re = h % i === 0 || m === 0;
      w(e, u, s, S(t, re ? 0 : Math.max(.27, ne), u, s, .35))
    }
}

var PR_seg_yc = window.PR_IDIOMA.dicc(`roomSigns`);

function PR_seg_gc(e) {
  let t = e.obstaculos.flatMap(e => e.tipo === `muro` && e.forma.forma === `rect` ? [e.forma] : []),
    n = [...new Set(t.map(e => (e.xMin + e.xMax) / 2))].sort((e, t) => e - t);
  return t.map(e => {
    let r = (e.xMin + e.xMax) / 2;
    return {
      tramo: e,
      cartel: t.some(t => (t.xMin + t.xMax) / 2 === r && t.zMax < e.zMin) ? n.indexOf(r) : null
    }
  })
}

var PR_seg_G = {
  alto: 30,
  rebanada: 10,
  zocalo: 5,
  sombra: 9,
  sombraAlfa: .28,
  tenue: .45
};

var PR_seg_mc = new Map;

var PR_seg_fc = {
  alto: 11,
  paso: 4,
  aire: 3
};

var PR_seg_dc = {
  marco: 3021840,
  fondo: 8015404,
  luz: 10119742,
  sombra: 6175264,
  letra: 16049340
};

var PR_seg_uc = {
  A: [`.#.`, `#.#`, `###`, `#.#`, `#.#`],
  C: [`.##`, `#..`, `#..`, `#..`, `.##`],
  D: [`##.`, `#.#`, `#.#`, `#.#`, `##.`],
  E: [`###`, `#..`, `##.`, `#..`, `###`],
  F: [`###`, `#..`, `##.`, `#..`, `#..`],
  I: [`###`, `.#.`, `.#.`, `.#.`, `###`],
  L: [`#..`, `#..`, `#..`, `#..`, `###`],
  N: [`#.#`, `###`, `###`, `#.#`, `#.#`],
  O: [`.#.`, `#.#`, `#.#`, `#.#`, `.#.`],
  P: [`##.`, `#.#`, `##.`, `#..`, `#..`],
  S: [`.##`, `#..`, `.#.`, `..#`, `##.`],
  V: [`#.#`, `#.#`, `#.#`, `#.#`, `.#.`]
};

function PR_seg_pc(e) {
  let {
    alto: t,
    paso: n,
    aire: r
  } = PR_seg_fc, i = e.length * n - 1 + 2 * r, a = PRI_emb_u(i, t);
  for (let e = 0; e < t; e++)
    for (let n = 0; n < i; n++) {
      let r = n === 0 || e === 0 || n === i - 1 || e === t - 1;
      PRI_emb_d(a, n, e, r ? PR_seg_dc.marco : e === 1 ? PR_seg_dc.luz : e === t - 2 ? PR_seg_dc.sombra : PR_seg_dc.fondo)
    }
  return [...e].forEach((e, t) => {
    (PR_seg_uc[e] ?? []).forEach((e, i) => {
      [...e].forEach((e, o) => {
        e === `#` && PRI_emb_d(a, r + t * n + o, 3 + i, PR_seg_dc.letra)
      })
    })
  }), a
}

function PR_seg_hc(e) {
  let t = PR_seg_mc.get(e);
  if (t) return t;
  let n = PR_tex_Hi(PR_seg_pc(e));
  return PR_seg_mc.set(e, n), n
}

var PR_seg_K = {
  tapa: 15524038,
  canto: 10258534,
  luz: 14207142,
  sombra: 11706494,
  frente: 12890766,
  zocalo: 6964264,
  zocaloSombra: 5124120,
  piso: 1182212
};

function PR_seg_q(e, t, n, r) {
  let i = _(e, t, r);
  return [i.sx, i.sy - n * i.scale]
}

function PR_seg_vc(e, t, n, r, i, a, o) {
  return [...PR_seg_q(e, t, i, o), ...PR_seg_q(n, r, i, o), ...PR_seg_q(n, r, a, o), ...PR_seg_q(e, t, a, o)]
}

var PR_seg__c = class {
  tramos = [];
  sombra = new E;
  constructor(e, t, n, r) {
    n.addChild(this.sombra);
    for (let {
        tramo: n,
        cartel: i
      }
      of PR_seg_gc(e)) {
      let e = [];
      for (let t = n.zMin; t < n.zMax - 1e-6; t += PR_seg_G.rebanada) {
        let n = new E;
        n.zIndex = -t, r.addChild(n), e.push(n)
      }
      let a = new E;
      a.zIndex = -n.zMin + .002, r.addChild(a);
      let o = i === null ? void 0 : t[i],
        s = null;
      o && (s = new w_2(PR_seg_hc(o)), s.anchor.set(.5, 1), s.zIndex = -n.zMin + .003, r.addChild(s)), this.tramos.push({
        forma: n,
        rebanadas: e,
        frente: a,
        cartel: s
      })
    }
  }
  // mine: the fighters of whoever plays on this PC (the wall that covers one of them goes see-through)
  update(e, mine) {
    this.sombra.clear();
    for (let n of this.tramos) {
      let r = mine.some(a => a && this.tapaA(n.forma, a.pos)) ? PR_seg_G.tenue : 1;
      this.dibujarTramo(n, e, r), this.dibujarSombra(n.forma, e)
    }
  }
  tapaA(e, t) {
    return t.z > e.zMax - 4 && t.z < e.zMax + PR_seg_G.alto * 1.6 && Math.abs(t.x - (e.xMin + e.xMax) / 2) < 36
  }
  dibujarTramo(e, t, n) {
    let r = e.forma,
      i = (r.xMin + r.xMax) / 2 < t ? r.xMax : r.xMin,
      a = i === r.xMax ? PR_seg_K.sombra : PR_seg_K.luz;
    e.rebanadas.forEach((e, o) => {
      let s = r.zMin + o * PR_seg_G.rebanada,
        c = Math.min(r.zMax, s + PR_seg_G.rebanada);
      e.clear(), e.alpha = n, e.poly(PR_seg_vc(i, s, i, c, 0, PR_seg_G.alto, t)).fill(a), e.poly(PR_seg_vc(i, s, i, c, 0, PR_seg_G.zocalo, t)).fill(i === r.xMax ? PR_seg_K.zocaloSombra : PR_seg_K.zocalo);
      let l = [PR_seg_q(r.xMin, s, PR_seg_G.alto, t), PR_seg_q(r.xMax, s, PR_seg_G.alto, t), PR_seg_q(r.xMax, c, PR_seg_G.alto, t), PR_seg_q(r.xMin, c, PR_seg_G.alto, t)];
      e.poly(l.flat()).fill(PR_seg_K.tapa), e.moveTo(...l[0]).lineTo(...l[3]).stroke({
        width: 1,
        color: PR_seg_K.canto
      }), e.moveTo(...l[1]).lineTo(...l[2]).stroke({
        width: 1,
        color: PR_seg_K.canto
      })
    });
    let o = e.frente;
    o.clear(), o.alpha = n, o.poly(PR_seg_vc(r.xMin, r.zMin, r.xMax, r.zMin, 0, PR_seg_G.alto, t)).fill(PR_seg_K.frente), o.poly(PR_seg_vc(r.xMin, r.zMin, r.xMax, r.zMin, 0, PR_seg_G.zocalo, t)).fill(PR_seg_K.zocalo);
    let s = PR_seg_q(r.xMin, r.zMin, PR_seg_G.alto, t),
      c = PR_seg_q(r.xMax, r.zMin, PR_seg_G.alto, t);
    if (o.moveTo(s[0], s[1]).lineTo(c[0], c[1]).stroke({
        width: 1,
        color: PR_seg_K.canto
      }), e.cartel) {
      let i = _((r.xMin + r.xMax) / 2, r.zMin, t),
        a = v(r.zMin);
      e.cartel.position.set(Math.round(i.sx), Math.round(i.sy - (PR_seg_G.alto - 3) * a)), e.cartel.scale.set(a), e.cartel.alpha = n
    }
  }
  dibujarSombra(e, t) {
    let n = PR_seg_G.sombra,
      r = [PR_seg_q(e.xMax, e.zMin - n, 0, t), PR_seg_q(e.xMax + n, e.zMin - n, 0, t), PR_seg_q(e.xMax + n, e.zMax - n, 0, t), PR_seg_q(e.xMax, e.zMax, 0, t)];
    if (this.sombra.poly(r.flat()).fill({
        color: PR_seg_K.piso,
        alpha: PR_seg_G.sombraAlfa
      }), e.zMin <= 0) return;
    let i = [PR_seg_q(e.xMin + n, e.zMin - n, 0, t), PR_seg_q(e.xMax, e.zMin - n, 0, t), PR_seg_q(e.xMax, e.zMin, 0, t), PR_seg_q(e.xMin, e.zMin, 0, t)];
    this.sombra.poly(i.flat()).fill({
      color: PR_seg_K.piso,
      alpha: PR_seg_G.sombraAlfa
    })
  }
  destroy() {
    for (let e of this.tramos) {
      for (let t of e.rebanadas) t.destroy();
      e.frente.destroy(), e.cartel?.destroy()
    }
    this.sombra.destroy()
  }
};

// Gym corners between the walls: racks with punching bags (the solid circles of the map) that sway and swing away from
// who brushes them, mats (the map's slow floor, "charco") and weights left lying around. decorado.gimnasio: the racks
// of the left half (the other half is the cross mirror (x, z) -> (-x, depth - z)) and every weight, as it was left.
var GIM = {
  pivote: 78,
  barra: 3,
  poste: 3,
  saco: { arriba: 56, abajo: 16, ancho: 13 },
  resorte: 14,
  freno: 2.2,
  empuje: 2.6,
  alcance: 28,
  meneo: .035,
  tope: .32,
  color: {
    madera: 6175264, maderaLuz: 9067570, metal: 5592405, metalLuz: 9408399, cadena: 3355443,
    saco: 12072238, sacoLuz: 14177098, sacoSombra: 8392990, faja: 2236962, tapa: 6627869,
    colchoneta: 3044798, colchonetaLuz: 4692944, colchonetaBorde: 1716340,
    disco: 2763306, discoLuz: 4868682, sombra: 1182212
  }
};

function espejoGim(p, depth) {
  return p.x1 !== void 0 ? { ...p, x1: -p.x2, x2: -p.x1, z: depth - p.z } : { ...p, x: -p.x, z: depth - p.z }
}

// Convex hull of screen points (monotone chain)
function envolvente(pts) {
  let p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]),
    cruz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]),
    medio = lista => {
      let h = [];
      for (let q of lista) {
        for (; h.length >= 2 && cruz(h[h.length - 2], h[h.length - 1], q) <= 0;) h.pop();
        h.push(q)
      }
      return h.pop(), h
    };
  return [...medio(p), ...medio([...p].reverse())]
}

var Gimnasio = class {
  sacos = [];
  tiempo = 0;
  constructor(mapa, gim, piso, mundo) {
    let d = mapa.depth,
      doble = (lista, f) => [...lista, ...lista.map(e => f(e, d))];
    this.racks = doble(gim.racks ?? [], espejoGim);
    this.colchonetas = mapa.obstaculos.filter(e => e.tipo === `charco` && e.forma.forma === `rect`).map(e => e.forma);
    this.pesas = gim.pesas ?? [];
    this.piso = new E, piso.addChild(this.piso);
    let azar = x(23071);
    // The bags are the round walls of the map: each one hangs from the rack over it
    for (let o of mapa.obstaculos) {
      if (o.tipo !== `muro` || o.forma.forma !== `circulo`) continue;
      let g = new E;
      g.zIndex = -o.forma.z, mundo.addChild(g), this.sacos.push({ x: o.forma.x, z: o.forma.z, ax: 0, az: 0, vx: 0, vz: 0, fase: azar() * Math.PI * 2, g })
    }
    this.racks.forEach(r => {
      r.g = new E, r.g.zIndex = -r.z + .5, mundo.addChild(r.g)
    });
    // Weights lie flat (lower than any Pokémon): on the floor layer, under the actors
    this.capaPesas = new E, piso.addChild(this.capaPesas)
  }
  update(cam, dt, actores) {
    this.tiempo = (this.tiempo + dt) % 3600;
    let h = Math.min(dt, .05),
      cerca = (actores ?? []).filter(e => e.isAlive && e.altura < GIM.saco.arriba);
    for (let s of this.sacos) {
      for (let e of cerca) {
        let dx = s.x - e.x,
          dz = s.z - e.z,
          dist = Math.hypot(dx, dz);
        dist < GIM.alcance && dist > 1e-6 && (s.vx += dx / dist * GIM.empuje * (1 - dist / GIM.alcance) * h * 10, s.vz += dz / dist * GIM.empuje * (1 - dist / GIM.alcance) * h * 10)
      }
      s.vx += (-GIM.resorte * s.ax - GIM.freno * s.vx) * h, s.vz += (-GIM.resorte * s.az - GIM.freno * s.vz) * h;
      s.ax = Math.max(-GIM.tope, Math.min(GIM.tope, s.ax + s.vx * h)), s.az = Math.max(-GIM.tope, Math.min(GIM.tope, s.az + s.vz * h));
      this.dibujarSaco(s, cam)
    }
    this.racks.forEach(r => this.dibujarRack(r, cam)), this.dibujarPiso(cam)
  }
  dibujarSaco(s, cam) {
    let g = s.g,
      c = GIM.color,
      { arriba, abajo, ancho } = GIM.saco,
      meneo = Math.sin(this.tiempo * 1.1 + s.fase) * GIM.meneo,
      ax = s.ax + meneo,
      az = s.az + meneo * .4,
      en = alto => ({ x: s.x + ax * (GIM.pivote - alto), h: alto, z: s.z + az * (GIM.pivote - alto) }),
      // The bag is a cylinder along the rope: its rings are perpendicular to that axis, so it keeps its perspective when it tilts
      n = Math.hypot(ax, 1, az),
      d = { x: ax / n, h: -1 / n, z: az / n },
      e1 = (() => { let l = Math.hypot(d.h, d.x) || 1; return { x: d.h / l, h: -d.x / l, z: 0 } })(),
      e2 = { x: d.h * e1.z - d.z * e1.h, h: d.z * e1.x - d.x * e1.z, z: d.x * e1.h - d.h * e1.x },
      r = ancho / 2,
      anillo = (alto, t0 = 0, t1 = Math.PI * 2, pasos = 16) => {
        let o = en(alto),
          pts = [];
        for (let i = 0; i <= pasos; i++) {
          let t = t0 + (t1 - t0) * i / pasos;
          pts.push(PR_seg_q(o.x + r * (Math.cos(t) * e1.x + Math.sin(t) * e2.x), o.z + r * (Math.cos(t) * e1.z + Math.sin(t) * e2.z), o.h + r * (Math.cos(t) * e1.h + Math.sin(t) * e2.h), cam))
        }
        return pts
      },
      // A strip of the side between two heights, from angle t0 to t1 (0 left, PI / 2 front, PI right)
      franja = (h0, h1, t0, t1) => [...anillo(h0, t0, t1, 8), ...anillo(h1, t0, t1, 8).reverse()].flat(),
      esc = v(s.z),
      pv = PR_seg_q(s.x, s.z, GIM.pivote, cam),
      pa = PR_seg_q(en(arriba).x, en(arriba).z, arriba, cam),
      piso = PR_seg_q(s.x, s.z, 0, cam);
    g.clear();
    g.ellipse(piso[0], piso[1], r * esc * 1.1, r * esc * .38).fill({ color: c.sombra, alpha: .25 });
    g.moveTo(pv[0], pv[1]).lineTo(pa[0], pa[1]).stroke({ width: Math.max(1, esc * 1.5), color: c.cadena });
    g.poly(envolvente([...anillo(arriba), ...anillo(abajo)]).flat()).fill(c.saco);
    g.poly(franja(arriba, abajo, Math.PI * .68, Math.PI)).fill(c.sacoSombra);
    g.poly(franja(arriba, abajo, Math.PI * .2, Math.PI * .34)).fill(c.sacoLuz);
    for (let f of [.25, .7]) {
      let h = arriba + (abajo - arriba) * f;
      g.poly(franja(h + 1.5, h - 1.5, 0, Math.PI)).fill(c.faja)
    }
    g.poly(anillo(arriba).flat()).fill(c.tapa)
  }
  dibujarRack(r, cam) {
    let g = r.g,
      c = GIM.color,
      esc = v(r.z);
    g.clear();
    for (let px of [r.x1, r.x2]) {
      let p0 = PR_seg_q(px, r.z, 0, cam),
        p1 = PR_seg_q(px, r.z, GIM.pivote + GIM.barra, cam),
        w = GIM.poste * esc;
      g.poly([p0[0] - w, p0[1], p0[0] + w, p0[1], p1[0] + w, p1[1], p1[0] - w, p1[1]]).fill(c.metal);
      g.poly([p0[0] - w, p0[1], p0[0] - w * .2, p0[1], p1[0] - w * .2, p1[1], p1[0] - w, p1[1]]).fill(c.metalLuz)
    }
    g.poly(PR_seg_vc(r.x1, r.z, r.x2, r.z, GIM.pivote, GIM.pivote + GIM.barra, cam)).fill(c.metal);
    let a = PR_seg_q(r.x1, r.z, GIM.pivote + GIM.barra, cam),
      b = PR_seg_q(r.x2, r.z, GIM.pivote + GIM.barra, cam);
    g.moveTo(a[0], a[1]).lineTo(b[0], b[1]).stroke({ width: 1, color: c.metalLuz })
  }
  dibujarPiso(cam) {
    let g = this.piso,
      c = GIM.color;
    g.clear();
    for (let m of this.colchonetas) {
      let cuad = (x0, z0, x1, z1) => [...PR_seg_q(x0, z0, 0, cam), ...PR_seg_q(x1, z0, 0, cam), ...PR_seg_q(x1, z1, 0, cam), ...PR_seg_q(x0, z1, 0, cam)];
      g.poly(cuad(m.xMin + 3, m.zMin - 3, m.xMax + 3, m.zMax - 3)).fill({ color: c.sombra, alpha: .3 });
      g.poly(cuad(m.xMin, m.zMin, m.xMax, m.zMax)).fill(c.colchonetaBorde);
      g.poly(cuad(m.xMin + 2, m.zMin + 2, m.xMax - 2, m.zMax - 2)).fill(c.colchoneta);
      // Five mats of the same width side by side, a lighter top edge
      for (let k = 1; k < 5; k++) {
        let sx = m.xMin + (m.xMax - m.xMin) * k / 5,
          a = PR_seg_q(sx, m.zMin + 2, 0, cam),
          b = PR_seg_q(sx, m.zMax - 2, 0, cam);
        g.moveTo(a[0], a[1]).lineTo(b[0], b[1]).stroke({ width: 1, color: c.colchonetaBorde })
      }
      g.poly(cuad(m.xMin + 2, m.zMax - 5, m.xMax - 2, m.zMax - 2)).fill(c.colchonetaLuz)
    }
    this.dibujarPesas(cam)
  }
  // Each weight: a bar of "largo" turned "giro" radians on the floor, with "discos" discs of radius "radio" at each end
  dibujarPesas(cam) {
    let g = this.capaPesas,
      c = GIM.color;
    g.clear();
    for (let p of [...this.pesas].sort((a, b) => b.z - a.z)) {
      let ux = Math.cos(p.giro ?? 0),
        uz = Math.sin(p.giro ?? 0),
        en = (k, lado = 0) => ({ x: p.x + ux * k + -uz * lado, z: p.z + uz * k + ux * lado }),
        a = en(-p.largo / 2),
        b = en(p.largo / 2),
        esc = v(p.z),
        s0 = PR_seg_q(a.x + 2, a.z - 3, 0, cam),
        s1 = PR_seg_q(b.x + 2, b.z - 3, 0, cam);
      g.moveTo(s0[0], s0[1]).lineTo(s1[0], s1[1]).stroke({ width: p.radio * esc, color: c.sombra, alpha: .25 });
      let q0 = PR_seg_q(a.x, a.z, p.radio, cam),
        q1 = PR_seg_q(b.x, b.z, p.radio, cam);
      g.moveTo(q0[0], q0[1]).lineTo(q1[0], q1[1]).stroke({ width: Math.max(1, 1.4 * esc), color: c.metalLuz });
      let discos = [];
      for (let k = 0; k < p.discos; k++)
        for (let pos of [-p.largo / 2 + 2 + k * 3, p.largo / 2 - 2 - k * 3]) discos.push({ pos, k, z: en(pos).z });
      // The far discs first; each disc stands upright across the bar and is 3 thick (a short cylinder along the bar)
      let aro = pos => {
        let pts = [];
        for (let i = 0; i < 14; i++) {
          let t = i / 14 * Math.PI * 2,
            o = en(pos, Math.cos(t) * p.radio);
          pts.push(PR_seg_q(o.x, o.z, p.radio + Math.sin(t) * p.radio, cam))
        }
        return pts
      };
      for (let d of discos.sort((a, b) => b.z - a.z)) {
        let afuera = d.pos < 0 ? -1 : 1,
          cara = aro(d.pos + afuera * 1.5);
        g.poly(envolvente([...aro(d.pos - afuera * 1.5), ...cara]).flat()).fill(c.disco);
        g.poly(cara.flat()).fill(d.k % 2 ? c.discoLuz : c.disco).stroke({ width: 1, color: c.discoLuz, alpha: .6 })
      }
    }
  }
  destroy() {
    for (let s of this.sacos) s.g.destroy();
    for (let r of this.racks) r.g.destroy();
    this.piso.destroy(), this.capaPesas.destroy()
  }
};

function PRpartesSalas(e, t, n, r, i, a) {
  if (!t.tabiques) return [];
  let c = PR_seg_yc().salas,
    s = new PR_seg__c(e, t.tabiques.carteles.map(e => c[e]), r, i),
    g = t.gimnasio ? new Gimnasio(e, t.gimnasio, r, i) : null;
  return [{
    update: (e, t, n, r, i) => (s.update(e, i), g?.update(e, t, n)),
    destroy: () => (s.destroy(), g?.destroy())
  }]
}

export default {
  id: "salas",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "salas",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 5,
    region: "hoenn",
    obstaculos: [
      { tipo: "muro", forma: { forma: "rect", xMin: -127, xMax: -113, zMin: 0, zMax: 150 } },
      { tipo: "muro", forma: { forma: "rect", xMin: -127, xMax: -113, zMin: 330, zMax: 480 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 113, xMax: 127, zMin: 0, zMax: 150 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 113, xMax: 127, zMin: 330, zMax: 480 } },
      { tipo: "muro", forma: { forma: "rect", xMin: -307, xMax: -293, zMin: 0, zMax: 150 } },
      { tipo: "muro", forma: { forma: "rect", xMin: -307, xMax: -293, zMin: 330, zMax: 480 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 293, xMax: 307, zMin: 0, zMax: 150 } },
      { tipo: "muro", forma: { forma: "rect", xMin: 293, xMax: 307, zMin: 330, zMax: 480 } },
      { tipo: "muro", forma: { forma: "circulo", x: -250, z: 405, radio: 9 } },
      { tipo: "muro", forma: { forma: "circulo", x: -170, z: 405, radio: 9 } },
      { tipo: "muro", forma: { forma: "circulo", x: 250, z: 75, radio: 9 } },
      { tipo: "muro", forma: { forma: "circulo", x: 170, z: 75, radio: 9 } },
      { tipo: "charco", factor: 0.8, forma: { forma: "rect", xMin: -282, xMax: -138, zMin: 22, zMax: 128 } },
      { tipo: "charco", factor: 0.8, forma: { forma: "rect", xMin: 138, xMax: 282, zMin: 352, zMax: 458 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#2e75be",
    carpeta: "salas",
    porCodigo: { piso: "parquet", pintura: 15786688, muros: {} },
    marcas: "cancha",
    lineaDelMedio: "linea",
    tabiques: { carteles: [] },
    gimnasio: {
      racks: [{ x1: -286, x2: -134, z: 405 }],
      pesas: [
        { x: -348, z: 62, giro: .45, largo: 40, radio: 7, discos: 2 },
        { x: -336, z: 118, giro: -.9, largo: 18, radio: 4.5, discos: 1 },
        { x: -350, z: 418, giro: 1.2, largo: 18, radio: 5, discos: 1 },
        { x: 344, z: 405, giro: -.35, largo: 40, radio: 6, discos: 1 },
        { x: 352, z: 455, giro: .8, largo: 18, radio: 4.5, discos: 1 },
        { x: 336, z: 70, giro: 2.1, largo: 18, radio: 5, discos: 1 }
      ]
    },
    muros: [],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 23069, sueltas: 0, alPie: 0 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-oak",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "parquet", paleta: [5913118, 9067570, 11039806, 12749900], oscuro: 3810322, pintar: UA }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesSalas,
};
