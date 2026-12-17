// DERRUMBE (sinnoh): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import pisoNido from "/js/arenas/common/floors/nest.js";
import { azarDePunto as PRI_emb_o, lienzo as PRI_emb_u, punto as PRI_emb_d, ruidoFractal as PRI_emb_s, tono as PRI_emb_p, azarConSemilla as PR_cat_g } from "/js/arenas/common/pixels.js";
import { At as $e, prFaseHorario as PRI_cur_prFaseHorario, Mt as et, Pt as tt } from "/js/game/curves.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { oo as En, ho as kn } from "/js/arenas/common/cracks.js";
import { mt as Et, J as St, ft as Tt } from "/js/game/shape-bounds.js";
import { Ut as PRI_ear_Ut, qt as PRI_ear_qt } from "/js/arenas/common/hole.js";
import { gi as PR_seg_sd } from "/js/arenas/common/pieces-base.js";
import { t as T } from "/js/game/textures.js";
import { ja as _, ka as v } from "/js/rules/regions.js";
import { $ as an } from "/js/game/shape-distance.js";
import { s as w } from "/js/engine/filter.js";
import { Vi, PR_ens_vl, PR_ens_yl, PR_seg_Y, PR_min_A } from "/js/arenas/common/art-base.js";

function PR_seg_Id(e) {
  return {
    ...e,
    obstaculos: e.obstaculos.filter(e => e.horario === void 0)
  }
}

var PR_seg_Xu = new Map;

function PR_seg_Zu(e, t) {
  return PR_seg_Xu.has(e) || PR_seg_Xu.set(e, t()), PR_seg_Xu.get(e) ?? null
}

var PR_seg_Pd = {
  celda: 36,
  junta: 1.1
};

function PR_seg_Rd(e, t, n) {
  let r = PR_seg_Pd.celda,
    i = Math.floor(e / r),
    a = Math.floor(t / r),
    o = 1 / 0,
    s = 1 / 0,
    c = .5,
    l = [i, a];
  for (let u = 0; u < 9; u++) {
    let d = i + u % 3 - 1,
      f = a + Math.floor(u / 3) - 1,
      p = (d + .15 + PRI_emb_o(d, f, n) * .7) * r,
      m = (f + .15 + PRI_emb_o(d, f, n + 1) * .7) * r,
      h = (e - p) ** 2 + (t - m) ** 2;
    h < o ? (s = o, o = h, c = .3 + PRI_emb_o(d, f, n + 2) * .4, l = [d, f]) : h < s && (s = h)
  }
  return {
    v: c,
    junta: Math.sqrt(s) - Math.sqrt(o),
    celda: l
  }
}

var PR_seg_Md = 4867126;

function PR_seg_Bd(e, t, n) {
  return e === 0 ? (t === 0 || t === 6) && n <= 6 || (n === 0 || n === 6) && t <= 6 : e === 1 ? t <= 7 && n <= 7 && (t === n || t === 7 - n && t > 1 && t < 6) : t === 3 && n <= 8 || n === 4 && t >= 1 && t <= 5 || n === 1 && t >= 2 && t <= 4
}

function PR_seg_zd(e, t, n, r) {
  let [i, a] = n;
  if (PRI_emb_o(i, a, r + 9) > .3) return !1;
  let o = PR_seg_Pd.celda,
    s = (i + .3 + PRI_emb_o(i, a, r + 3) * .3) * o,
    c = (a + .3 + PRI_emb_o(i, a, r + 4) * .3) * o,
    l = Math.floor(e - s),
    u = Math.floor(t - c);
  return l < 0 || u < 0 || l > 8 || u > 8 ? !1 : PR_seg_Bd(Math.floor(PRI_emb_o(i, a, r + 5) * 3), l, u)
}

var PR_seg_jd = [8288358, 10722438, 12432800, 14209212];

function PR_seg_Vd(e, t = 54224) {
  let n = Math.round(e.halfWidth * 2),
    r = Math.round(e.depth),
    i = -e.halfWidth,
    a = PRI_emb_u(n, r),
    o = PR_seg_Id(e).obstaculos.find(e => e.tipo === `hoyo` && e.forma.forma === `afuera`)?.forma,
    s = PRI_emb_s(t, 480, 6, 2);
  for (let c = 0; c < r; c++)
    for (let r = 0; r < n; r++) {
      let n = {
        x: i + r + .5,
        z: e.depth - c - .5
      };
      if (o && an(o, n) <= 0) continue;
      let l = PR_seg_Rd(n.x + 1e3, n.z + 1e3, t);
      if (l.junta < PR_seg_Pd.junta) {
        PRI_emb_d(a, r, c, PR_seg_Md);
        continue
      }
      if (PR_seg_zd(n.x + 1e3, n.z + 1e3, l.celda, t)) {
        PRI_emb_d(a, r, c, PR_seg_jd[0]);
        continue
      }
      let u = (PRI_emb_o(r, c, t + 7) - .5) * .18 + (s(r, c) - .5) * .25;
      PRI_emb_d(a, r, c, PRI_emb_p(PR_seg_jd, Math.max(.2, Math.min(.99, l.v + u)), r, c, .6))
    }
  return {
    lienzo: a,
    x0: i,
    zMax: e.depth
  }
}

function PR_seg_Qu(e, t, n, r, i = !1) {
  let a = PR_seg_Y(e, () => t.lienzo),
    o = new PR_ens_vl(a, [PR_ens_yl(t.x0, t.x0 + a.width, t.zMax - a.height, t.zMax)], r);
  return i ? n.addChildAt(o.mesh, 0) : n.addChild(o.mesh), o
}

function PR_seg_Ld(e) {
  return e.obstaculos.flatMap((e, t) => e.tipo === `hoyo` && e.horario && e.forma.forma === `circulo` ? [{
    indice: t,
    obstaculo: e,
    forma: e.forma
  }] : [])
}

var PR_seg_V = {
  ramas: 7,
  etapas: 4,
  quiebres: 5
};

function PR_seg_ro(e, t) {
  let n = e.slice(1).map((t, n) => Math.hypot(t.x - (e[n]?.x ?? 0), t.z - (e[n]?.z ?? 0))),
    r = n.reduce((e, t) => e + t, 0) * t,
    i = [e[0]];
  for (let t = 0; t < n.length; t++) {
    let a = e[t],
      o = e[t + 1],
      s = n[t] ?? 0;
    if (r >= s) {
      i.push(o), r -= s;
      continue
    }
    let c = s > 0 ? r / s : 0;
    i.push({
      x: a.x + (o.x - a.x) * c,
      z: a.z + (o.z - a.z) * c
    });
    break
  }
  return i
}

function PR_seg_no(e, t, n, r) {
  let i = PR_cat_g(n),
    a = [],
    o = Math.max(0, Math.min(1, r));
  for (let n = 0; n < PR_seg_V.ramas; n++) {
    let r = (n + i() * .6) / PR_seg_V.ramas * Math.PI * 2,
      s = t * (.85 + i() * .25),
      c = [e];
    for (let t = 1; t <= PR_seg_V.quiebres; t++) {
      let n = s * t / PR_seg_V.quiebres,
        a = r + (i() - .5) * .5;
      c.push({
        x: e.x + Math.cos(a) * n,
        z: e.z + Math.sin(a) * n
      })
    }
    o > 0 && a.push(PR_seg_ro(c, o))
  }
  return a
}

function PR_seg_Ud(e, t, n, r, i, a) {
  let o = Math.max(-a.halfWidth, t),
    s = Math.min(a.halfWidth, n),
    c = Math.max(0, r),
    l = Math.min(a.depth, i),
    u = PRI_emb_u(s - o, l - c),
    d = Math.round(o - e.x0),
    f = Math.round(e.zMax - l);
  for (let t = 0; t < u.alto; t++)
    for (let n = 0; n < u.ancho; n++) {
      let r = ((t + f) * e.lienzo.ancho + n + d) * 4,
        i = e.lienzo.datos[r + 3] ?? 0;
      i !== 0 && PRI_emb_d(u, n, t, (e.lienzo.datos[r] ?? 0) << 16 | (e.lienzo.datos[r + 1] ?? 0) << 8 | (e.lienzo.datos[r + 2] ?? 0), i)
    }
  return {
    lienzo: u,
    x0: o,
    zMax: l
  }
}

var PR_seg_Fd = 16;

function PR_seg_Hd(e, t) {
  let n = {
      ...e,
      id: `${e.id}:agujero`,
      obstaculos: [{
        tipo: `hoyo`,
        forma: t.forma
      }]
    },
    r = PRI_ear_Ut(n);
  if (!r) return null;
  let i = St(t.forma);
  return PR_seg_Ud(r, Math.floor(i.xMin - 2), Math.ceil(i.xMax + 2), Math.floor(i.zMin - PR_seg_Fd - 2), Math.ceil(i.zMax + 2), e)
}

var PR_seg_Nd = 5919814;

function PR_seg_Wd(e, t, n) {
  let r = Math.ceil(t + 3) * 2,
    i = PRI_emb_u(r, r),
    a = r / 2;
  for (let o = 0; o < r; o++)
    for (let s = 0; s < r; s++) {
      let r = s + .5 - a,
        c = o + .5 - a,
        l = Math.hypot(r, c);
      if (l > t + 1.5) continue;
      if (l > t - 1) {
        PRI_emb_d(i, s, o, c > 0 ? PR_seg_Md : PR_seg_Nd);
        continue
      }
      let u = PR_seg_Rd(e.x + r + 1e3, e.z - c + 1e3, n);
      u.junta < PR_seg_Pd.junta ? PRI_emb_d(i, s, o, PR_seg_Md) : PRI_emb_d(i, s, o, PRI_emb_p(PR_seg_jd, u.v + (PRI_emb_o(s, o, n + 7) - .5) * .18, s, o, .6))
    }
  return i
}

var PR_seg_$u = {
  color: 0,
  alpha: .3,
  achatado: .3,
  margen: 1,
  corrimientoX: .3,
  corrimientoY: -.75
};

var PR_seg_ed = class {
  sprite;
  sombra;
  forma;
  pieX;
  constructor(e, t, n, r, i) {
    this.forma = t, this.pieX = n.pieX;
    let a = PR_seg_Y(e, () => n.lienzo);
    this.sprite = new w(a), this.sprite.anchor.set(n.pieX / a.width, 1), this.sprite.zIndex = Et(t), this.sombra = new E;
    let o = a.width / 2 + PR_seg_$u.margen,
      s = o * PR_seg_$u.achatado;
    this.sombra.ellipse(a.width / 2 - n.pieX + o * PR_seg_$u.corrimientoX, s * PR_seg_$u.corrimientoY, o, s).fill({
      color: PR_seg_$u.color,
      alpha: PR_seg_$u.alpha
    }), r.addChild(this.sombra), i.addChild(this.sprite)
  }
  update(e) {
    let t = Tt(this.forma),
      n = _(t.x, t.z, e),
      r = v(t.z);
    this.sprite.position.set(n.sx, n.sy), this.sprite.scale.set(r), this.sombra.position.set(n.sx, n.sy), this.sombra.scale.set(r)
  }
  get pie() {
    return this.pieX
  }
  destroy() {
    this.sprite.destroy(), this.sombra.destroy()
  }
};

var PR_seg_id = [3817032, 6975616, 10002606, 13160152];

function PR_seg_ld(e, t, n, r, i) {
  let a = n / 2;
  for (let n = Math.ceil(t - a); n < t + a; n++) PRI_emb_d(e, n, r, PRI_emb_p(PR_seg_id, i + PR_seg_sd((n + .5 - t) / a) * .5, n, r))
}

function PR_seg_cd(e, t, n, r, i, a = 0) {
  let o = n / 2;
  for (let n = Math.ceil(t - o); n < t + o; n++) {
    let s = (n + .5 - t) / o,
      c = Math.abs(Math.round(s * 4) - s * 4) < .18 ? -.16 : 0;
    PRI_emb_d(e, n, r, PRI_emb_p(PR_seg_id, .12 + PR_seg_sd(s) * .7 + c + a + (PRI_emb_o(n, r, i) - .5) * .08, n, r))
  }
}

var PR_seg_ad = 1974568;

var PR_seg_od = 14212324;

function PR_seg_ud(e, t, n, r) {
  let i = e + 4,
    a = PRI_emb_u(i, t),
    o = i / 2;
  PR_seg_ld(a, o, i, t - 1, .1), PR_seg_ld(a, o, i, t - 2, .1), PR_seg_ld(a, o, i, t - 3, .38), PR_seg_ld(a, o, i - 2, t - 4, .12), PR_seg_ld(a, o, i - 2, t - 5, .4);
  let s = e - 2;
  if (!r) {
    for (let e = 7; e < t - 5; e++) PR_seg_cd(a, o, s, e, n);
    return PR_seg_ld(a, o, i - 2, 6, .12), PR_seg_ld(a, o, i - 2, 5, .42), PR_seg_ld(a, o, i, 4, .14), PR_seg_ld(a, o, i, 3, .46), PR_seg_ld(a, o, i, 2, .5), PR_min_A(a, PR_seg_ad), {
      lienzo: a,
      pieX: Math.floor(o),
      baseAncho: e
    }
  }
  let c = s / 2;
  for (let e = Math.ceil(o - c); e < o + c; e++) {
    let r = (e + .5 - o) / c,
      i = 2 + Math.floor(PRI_emb_o(e >> 1, 0, n) * 5) + (PRI_emb_o(e, 1, n) < .3 ? 2 : 0) + Math.round((1 - Math.abs(r)) * 1.5);
    for (let o = i; o < t - 5; o++) {
      let t = Math.abs(Math.round(r * 4) - r * 4) < .18 ? -.16 : 0;
      PRI_emb_d(a, e, o, PRI_emb_p(PR_seg_id, .12 + PR_seg_sd(r) * .7 + t + (PRI_emb_o(e, o, n) - .5) * .08, e, o))
    }
    PRI_emb_d(a, e, i, PR_seg_od), PRI_emb_o(e, 2, n) < .5 && PRI_emb_d(a, e, i + 1, PRI_emb_p(PR_seg_id, .9, e, i + 1))
  }
  return PR_min_A(a, PR_seg_ad), {
    lienzo: a,
    pieX: Math.floor(o),
    baseAncho: e
  }
}

var PR_seg_qd = {
  alto: 66
};

var PR_seg_Gd = {
  dura: .7,
  achica: .55,
  baja: 26
};

var PR_seg_Kd = {
  nubes: 7,
  esquirlas: 12
};

var PR_seg_Jd = class {
  fx;
  mapa;
  piso;
  abismo;
  bruma;
  columnas = [];
  losas = [];
  relojPropio = 0;
  constructor(e, t, n, r) {
    this.fx = r, this.mapa = e;
    let i = PR_seg_Id(e),
      a = PR_seg_Zu(`derrumbe:piso:${e.id}`, () => PR_seg_Vd(e));
    this.piso = a ? PR_seg_Qu(`derrumbe:piso:${e.id}`, a, t, void 0, !0) : null;
    let o = PR_seg_Zu(`derrumbe:abismo:${e.id}`, () => PRI_ear_Ut(i));
    this.abismo = o ? PR_seg_Qu(`derrumbe:abismo:${e.id}`, o, t) : null;
    let s = PR_seg_Zu(`derrumbe:bruma:${e.id}`, () => PRI_ear_qt(i));
    if (s) {
      let n = PR_seg_Y(`derrumbe:bruma:${e.id}`, () => s.lienzo),
        r = Vi(n),
        i = new PR_ens_vl(n, [PR_ens_yl(s.x0, s.x0 + n.width, s.zMax - n.height, s.zMax)], r.shader);
      t.addChild(i.mesh), this.bruma = {
        malla: i,
        shader: r
      }
    } else this.bruma = null;
    let c = {
      oscuro: PR_seg_Md,
      claro: En(PR_seg_Md),
      finas: !0
    };
    for (let {
        indice: n,
        obstaculo: r,
        forma: i
      }
      of PR_seg_Ld(e)) {
      if (!r.horario) continue;
      let a = {
          x: i.x,
          z: i.z
        },
        o = 54176 + n * 31,
        s = Array.from({
          length: PR_seg_V.etapas
        }, (r, s) => {
          let l = kn(PR_seg_no(a, i.radio, o, (s + 1) / PR_seg_V.etapas), o + s, c);
          if (!l) return null;
          let u = PR_seg_Qu(`derrumbe:grietas:${e.id}:${n}:${s}`, l, t);
          return u.mesh.visible = !1, u
        }),
        l = PR_seg_Zu(`derrumbe:agujero:${e.id}:${n}`, () => PR_seg_Hd(e, r)),
        u = l ? PR_seg_Qu(`derrumbe:agujero:${e.id}:${n}`, l, t) : null;
      u && (u.mesh.visible = !1);
      let d = new w(PR_seg_Y(`derrumbe:suelta:${e.id}:${n}`, () => PR_seg_Wd(a, i.radio, o)));
      d.anchor.set(.5, .5), d.visible = !1, t.addChild(d), this.losas.push({
        centro: a,
        radio: i.radio,
        horario: r.horario,
        grietas: s,
        agujero: u,
        suelta: d,
        rota: !1
      })
    }
    e.obstaculos.forEach((r, i) => {
      r.tipo === `muro` && r.forma.forma === `circulo` && this.columnas.push(new PR_seg_ed(`derrumbe:columna:${e.id}:${i}`, r.forma, PR_seg_ud(Math.round(r.forma.radio * 2), PR_seg_qd.alto, 3073 + i * 7, !1), t, n))
    })
  }
  update(e, t, n) {
    this.relojPropio += t;
    let r = n ?? this.relojPropio;
    if (this.piso?.update(e), this.abismo?.update(e), this.bruma) {
      let n = tt(r, et(this.mapa));
      this.bruma.shader.avanzar(t, $e(n).x, n.fuerza), this.bruma.malla.update(e)
    }
    for (let t of this.columnas) t.update(e);
    for (let t of this.losas) this.actualizarLosa(t, r, e)
  }
  actualizarLosa(e, t, n) {
    let r = PRI_cur_prFaseHorario(e.horario, t),
      i = r.fase === `encendido`;
    i && !e.rota && r.hace < PR_seg_Gd.dura && this.desprender(e, n), e.rota = i;
    let a = r.fase === `aviso` ? Math.min(PR_seg_V.etapas, 1 + Math.floor((1 - r.falta / e.horario.aviso) * PR_seg_V.etapas)) : 0;
    e.grietas.forEach((e, t) => {
      e && (e.mesh.visible = a === t + 1, e.mesh.visible && e.update(n))
    }), e.agujero && (e.agujero.mesh.visible = i, i && e.agujero.update(n));
    let o = i && r.hace < PR_seg_Gd.dura;
    if (e.suelta.visible = o, !o) return;
    let s = r.hace / PR_seg_Gd.dura,
      c = v(e.centro.z),
      l = _(e.centro.x, e.centro.z, n);
    e.suelta.position.set(l.sx, l.sy + PR_seg_Gd.baja * s * s * c), e.suelta.scale.set(c * (1 - PR_seg_Gd.achica * s), c * (1 - PR_seg_Gd.achica * s) * (1 - .35 * s) * Math.max(.2, Math.min(1, Math.abs(_(e.centro.x, e.centro.z + 12, n).sy - _(e.centro.x, e.centro.z - 12, n).sy) / Math.max(1e-3, Math.abs(_(e.centro.x + 12, e.centro.z, n).sx - _(e.centro.x - 12, e.centro.z, n).sx))))), e.suelta.alpha = 1 - s * s;
    let u = Math.round(255 * (1 - .6 * s));
    e.suelta.tint = u << 16 | u << 8 | u
  }
  desprender(e, t) {
    let n = T(),
      r = _(e.centro.x, e.centro.z, t),
      i = v(e.centro.z),
      a = e.radio * i;
    this.fx.smoke.burst(PR_seg_Kd.nubes, () => ({
      texture: n.puff,
      x: r.sx + (Math.random() - .5) * a * 1.6,
      y: r.sy - Math.random() * 6 * i,
      vx: (Math.random() - .5) * 24 * i,
      vy: -(10 + Math.random() * 14) * i,
      drag: 1,
      life: .9 + Math.random() * .5,
      scaleFrom: .35 * i,
      scaleTo: .75 * i,
      alphaFrom: .4,
      alphaTo: 0,
      tint: 13617076,
      depthScale: i
    })), this.fx.particles.burst(PR_seg_Kd.esquirlas, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: n.spark,
        x: r.sx + Math.cos(e) * a * .8,
        y: r.sy + Math.sin(e) * a * .4,
        vx: Math.cos(e) * (30 + Math.random() * 50) * i,
        vy: -(50 + Math.random() * 70) * i,
        gravity: 300 * i,
        drag: .4,
        life: .45 + Math.random() * .3,
        scaleFrom: .14 * i,
        scaleTo: .07 * i,
        alphaFrom: 1,
        alphaTo: .2,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 10,
        tint: 14209212,
        depthScale: i
      }
    })
  }
  destroy() {
    this.piso?.mesh.destroy(), this.abismo?.mesh.destroy(), this.bruma?.malla.mesh.destroy();
    for (let e of this.columnas) e.destroy();
    for (let e of this.losas) {
      for (let t of e.grietas) t?.mesh.destroy();
      e.agujero?.mesh.destroy(), e.suelta.destroy()
    }
  }
};

function PRpartesDerrumbe(e, t, n, r, i, a) {
  let o = [];
  {
    let t = new PR_seg_Jd(e, r, i, a);
    o.push({
      update: (e, n, r, i) => t.update(e, n, i),
      destroy: () => t.destroy()
    })
  }
  return o
}

export default {
  id: "derrumbe",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "derrumbe",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 13,
    region: "sinnoh",
    viento: true,
    rafagasCada: 10,
    abismo: true,
    obstaculos: [
      {
        tipo: "hoyo",
        forma: {
          forma: "afuera",
          circulos: [
            // The two big side areas overlap the centre one a little: no narrow neck between them
            { x: -235, z: 240, radio: 112 },
            { x: 235, z: 240, radio: 112 },
            { x: 0, z: 240, radio: 150 },
            { x: -120, z: 400, radio: 56 },
            { x: 120, z: 80, radio: 56 },
            { x: 120, z: 400, radio: 56 },
            { x: -120, z: 80, radio: 56 }
          ]
        }
      },
      { tipo: "hoyo", forma: { forma: "circulo", x: 0, z: 350, radio: 30 }, horario: { desde: 15, aviso: 2 } },
      { tipo: "hoyo", forma: { forma: "circulo", x: 0, z: 130, radio: 30 }, horario: { desde: 15, aviso: 2 } },
      { tipo: "hoyo", forma: { forma: "circulo", x: -90, z: 290, radio: 30 }, horario: { desde: 30, aviso: 2 } },
      { tipo: "hoyo", forma: { forma: "circulo", x: 90, z: 190, radio: 30 }, horario: { desde: 30, aviso: 2 } },
      { tipo: "hoyo", forma: { forma: "circulo", x: 0, z: 240, radio: 40 }, horario: { desde: 45, aviso: 2 } },
      // Columns: at the centre of the four small areas
      { tipo: "muro", forma: { forma: "circulo", x: -120, z: 400, radio: 14 } },
      { tipo: "muro", forma: { forma: "circulo", x: 120, z: 80, radio: 14 } },
      { tipo: "muro", forma: { forma: "circulo", x: 120, z: 400, radio: 14 } },
      { tipo: "muro", forma: { forma: "circulo", x: -120, z: 80, radio: 14 } }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#7a6a5a",
    carpeta: "derrumbe",
    porCodigo: { piso: "nido", pintura: 15261904, muros: {} },
    muros: [],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 54227, sueltas: 0, alPie: 0 },
    sinnoh: { derrumbe: true }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-blue",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [pisoNido],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesDerrumbe,
};
