// TORRE (sinnoh): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { ot as cn } from "/js/arenas/common/fence-wires.js";
import { azarDePunto as Jn, punto as w, ruidoFractal as C, tono as S, azarDePunto as PRI_emb_o, lienzo as PRI_emb_u, punto as PRI_emb_d, tono as PRI_emb_p, azarConSemilla as PR_cat_g, azarConSemilla as PR_cat_g_2 } from "/js/arenas/common/pixels.js";
import { n as E, n as E_2 } from "/js/engine/canvas-renderer.js";
import { mt as Et } from "/js/game/shape-bounds.js";
import { prFaseHorario as PRI_cur_prFaseHorario, prFaseHorario as PRI_cur_prFaseHorario_2 } from "/js/game/curves.js";
import { costado, tapa, luzRedonda, VISTA_ARRIBA, VISTA_PIE } from "/js/arenas/common/column.js";
import { zi as PR_tex_zi } from "/js/arenas/common/trim.js";
import { t as T, d as At, g as Mt, t as T_2, _ as kt } from "/js/game/textures.js";
import { ja as _, ka as v, ja as __2, ka as v_2 } from "/js/rules/regions.js";
import { s as w_2, s as w_3 } from "/js/engine/filter.js";
import { PR_tex_Hi, PR_ens_bl, PR_min_A } from "/js/arenas/common/art-base.js";
import { i as PR_ele_i, t as PR_ele_r } from "/js/game/electric-arcs.js";
import { n as PR_lig_d, i as PR_lig_g, s as PR_lig_h } from "/js/game/lightning-path.js";
import { a as n, w as o } from "/js/engine/canvas-pool.js";
import { k as PRpiezaDeTextura } from "/js/arenas/common/piece-texture.js";

var Sj = [1053994, 1712448, 2502744, 3885690];

var Cj = 527128;

var wj = 200;

var Tj = 40;

function Ej(e, t) {
  let n = C(28896, wj, 10, 2);
  for (let r = 0; r < wj; r++)
    for (let i = 0; i < wj; i++) {
      let a = i % Tj,
        o = r % Tj,
        s = Math.floor(i / Tj),
        c = Math.floor(r / Tj),
        l = .42 + (n(i, r) - .5) * .2 + (Jn(i, r, 28897) - .5) * .06;
      (a === 1 || o === 1) && (l = .72), (a === 39 || o === 39) && (l = .28), (a === 0 || o === 0) && (l = .02);
      let u = (s + c) % 2 == 0,
        d = Math.abs(a - Tj / 2 + .5),
        f = Math.abs(o - Tj / 2 + .5);
      u && d < 1 && f < 1 ? l = .99 : u && d < 2 && f < 2 && (l = .7), w(e, i, r, S(t, l, i, r, .35))
    }
}



var PR_map_X = {

  periodo: 60,

  piso: 15,

  pisos: 4

};

var PR_ind_Aj = {
  escala: 8,
  aire: 8,
  ancho: 5,
  alto: 7
};

var PR_ind_Dj = [8376560, 8376560, 16765807, 16751194, 16734842];

var PR_ind_kj = {
  P: [`XXXX.`, `X...X`, `X...X`, `XXXX.`, `X....`, `X....`, `X....`],
  1: [`..X..`, `.XX..`, `..X..`, `..X..`, `..X..`, `..X..`, `.XXX.`],
  2: [`.XXX.`, `X...X`, `....X`, `...X.`, `..X..`, `.X...`, `XXXXX`],
  3: [`XXXX.`, `....X`, `....X`, `.XXX.`, `....X`, `....X`, `XXXX.`],
  4: [`X...X`, `X...X`, `X...X`, `XXXXX`, `....X`, `....X`, `....X`]
};

var PR_ind_Oj = 1586778;

function PR_ind_jj(e) {
  let t = [`P`, String(e)],
    n = t.length * PR_ind_Aj.ancho * PR_ind_Aj.escala + (t.length - 1) * PR_ind_Aj.aire,
    r = PR_ind_Aj.alto * PR_ind_Aj.escala,
    i = PRI_emb_u(n, r),
    a = PR_ind_Dj[e] ?? PR_ind_Dj[1] ?? 16777215;
  return t.forEach((e, t) => {
    let n = PR_ind_kj[e] ?? [],
      r = t * (PR_ind_Aj.ancho * PR_ind_Aj.escala + PR_ind_Aj.aire);
    n.forEach((e, t) => {
      for (let n = 0; n < PR_ind_Aj.ancho; n++)
        if (e[n] === `X`)
          for (let e = 0; e < PR_ind_Aj.escala; e++)
            for (let o = 0; o < PR_ind_Aj.escala; o++) PRI_emb_d(i, r + n * PR_ind_Aj.escala + o, t * PR_ind_Aj.escala + e, a)
    })
  }), PR_min_A(i, PR_ind_Oj), i
}

var PR_seg_dp = {
  luces: 64,
  adentro: 7,
  lado: 3,
  quieta: .3
};

function PR_seg_gp(e) {
  let t = e.halfWidth - PR_seg_dp.adentro,
    n = PR_seg_dp.adentro,
    r = e.depth - PR_seg_dp.adentro,
    i = 2 * t * 2 + 2 * (r - n),
    a = [];
  for (let e = 0; e < PR_seg_dp.luces; e++) {
    let o = e / PR_seg_dp.luces * i;
    o < 2 * t ? a.push({
      x: -t + o,
      z: r
    }) : (o -= 2 * t, o < r - n ? a.push({
      x: t,
      z: r - o
    }) : (o -= r - n, o < 2 * t ? a.push({
      x: t - o,
      z: n
    }) : (o -= 2 * t, a.push({
      x: -t,
      z: n + o
    }))))
  }
  return a
}



















var PR_tex_V = {

  cara: [1316893, 1843496, 2370098, 2896700],

  lado: 856083,

  empalme: 3291716,

  remache: 6977672,

  filo: 10470110,

  biselFilo: 4675178,

  tapa: 3686732,

  cantoTapa: 9417420,

  contorno: 592654

};

// A steel post: a wide round foot, the tube with riveted joints and a cap
function PR_tex_lr(e) {
  let cx = e / 2,
    r = e / 2,
    t = PRI_emb_u(e, 84 + Math.round(r * VISTA_PIE)),
    piso = 83,
    rf = r * .7,
    arriba = Math.round(r * VISTA_ARRIBA) + 1,
    V = PR_tex_V,
    acero = sube => (s, x, y) => s < -.86 ? V.biselFilo : s < -.72 ? V.filo : s < -.6 ? V.biselFilo : s > .88 ? V.lado : PRI_emb_p(V.cara, luzRedonda(s) + sube, x, y);
  costado(t, cx, r, piso - 4, piso, acero(.1), VISTA_PIE), tapa(t, cx, r, piso - 4, (s, x, y, v) => s * s + (v * 2 - 1) ** 2 > .84 ? V.biselFilo : V.tapa, VISTA_PIE);
  costado(t, cx, rf, arriba + 6, piso - 4, (s, x, y, v) => {
    let d = Math.round(v * (piso - 10 - arriba)),
      k = d % 20;
    if (d < 4) return V.lado;
    if (k >= 16) {
      // The joint: a band with rivets
      let q = (Math.asin(s) / Math.PI + .5) * 8;
      return k === 16 ? V.biselFilo : k === 19 ? V.lado : Math.abs(q - Math.round(q)) < .16 ? V.remache : V.empalme
    }
    return acero((PRI_emb_o(x, y, 41440) - .5) * .1)(s, x, y)
  }, VISTA_ARRIBA, VISTA_PIE);
  costado(t, cx, r, arriba, arriba + 6, acero(.12), VISTA_ARRIBA);
  tapa(t, cx, r, arriba, () => V.cantoTapa, VISTA_ARRIBA), tapa(t, cx, r - 1.5, arriba, () => V.tapa, VISTA_ARRIBA);
  tapa(t, cx, r * .5, arriba, (s, x, y, v) => v < .3 ? V.lado : V.empalme, VISTA_ARRIBA);
  return PR_min_A(t, V.contorno), {
    lienzo: t,
    pieX: Math.floor(cx),
    baseAncho: e
  }
}

var PR_tex__r = {

  borde: 13793834,

  medio: 16758862,

  centro: 16773312

};

var PR_tex_vr = new Set(Object.values(PR_tex__r));



var PR_tex_Er = (() => {

  let e = [-.62, -.58, .53],

    t = Math.hypot(...e);

  return [e[0] / t, e[1] / t, e[2] / t]

})();



















var PR_tex_Nr = {

  borde: 13788714,

  medio: 16758856,

  centro: 16774344

};


var PR_tex_Pr = new Set(Object.values(PR_tex_Nr));


var PR_tex_Wr = {

  alto: 21,

  aro: 6

};

var PR_tex_Vr = [2106410, 3949130, 6844538, 10923704];

var PR_tex_Hr = [5514770, 9587228, 13006898, 15642206];

// A floor circle at that depth as the camera shows it: how round it is (height / width; the nearer, the rounder) and how much
// it leans, which changes as the camera moves sideways
function floorView(x, z, camX) {
  let near = _(x, z - 1, camX),
    far = _(x, z + 1, camX),
    down = near.sy - far.sy;
  return {
    round: down / 2 / v(z),
    lean: (near.sx - far.sx) / down
  }
}

// The wide axle of floor 1: the circle of its plate, raised. Its top and its foot lean like the plate at each moment, so it
// never comes out of it. radius: in texture pixels (one per floor unit)
function axleArt(radius, round, lean) {
  let b = radius * round,
    // Half width of the leaning ellipse
    half = Math.sqrt(radius * radius + lean * lean * b * b),
    w = Math.ceil(half) * 2,
    cx = w / 2,
    h = Math.ceil(PR_tex_Wr.alto + b * 2),
    c = PRI_emb_u(w, h),
    qa = lean * lean / (radius * radius) + 1 / (b * b);
  for (let x = 0; x < w; x++) {
    let u = x + .5 - cx,
      // The back and the front edge of the ellipse in this column
      mid = u * lean / (radius * radius) / qa,
      disc = mid * mid - (u * u / (radius * radius) - 1) / qa;
    if (disc < 0) continue;
    let d = Math.sqrt(disc),
      back = Math.round(b + mid - d),
      front = Math.round(b + mid + d),
      s = u / half;
    for (let y = front; y < front + PR_tex_Wr.alto && y < h; y++) {
      let q = (y - front) / PR_tex_Wr.alto,
        t = .7 - Math.abs((s + 1) / 2 - .32) * 1.2 + (Math.abs(q - .55) < .035 ? -.3 : 0) + PRI_emb_o(x, y, 59393) * .1;
      PRI_emb_d(c, x, y, PRI_emb_p(PR_tex_Vr, t, x, y))
    }
    for (let y = back; y < front; y++) {
      let e = (y + .5 - b) / b,
        a = (u - lean * e * b) / radius,
        rim = a * a + e * e > .55,
        t = rim ? (e < 0 ? .85 : .4) - Math.abs(a) * .2 : .55 - e * .25;
      PRI_emb_d(c, x, y, PRI_emb_p(rim ? PR_tex_Hr : PR_tex_Vr, t, x, y))
    }
  }
  for (let e = -1; e <= 1; e++)
    for (let t = -1; t <= 0; t++) PRI_emb_d(c, Math.floor(cx) + e, Math.round(b) + t, t === -1 ? PR_tex_Vr[3] : PR_tex_Vr[1]);
  return c
}

// Each lean is drawn once and kept (steps of about one pixel)
var axleTextures = new Map;

function axleTexture(form, camX) {
  let view = floorView(form.x, form.z, camX),
    lean = Math.round(view.lean * 16) / 16,
    key = `${form.radio}|${form.z}|${lean}`,
    t = axleTextures.get(key);
  return t || axleTextures.set(key, t = PR_tex_Hi(axleArt(form.radio + 2, view.round, lean))), t
}























// The pieces TORRE draws on its round walls (decorado.columnas: obstacle number -> piece; the rest are "pilar"; "eje" is Axle)
var PR_tex_Li = {
  pilar: e => PR_tex_lr(e)
};

function PR_tex_Ri(e, t, n) {

  let r = PR_tex_Li[e](Math.round(t), n);

  return {

    ...r,

    lienzo: PR_tex_zi(r.lienzo)

  }

}

var PR_seg_vd = {
  alpha: .3,
  achatado: .3,
  margen: 1,
  corrimientoX: .3,
  corrimientoY: -.75,
  // Half height of the round ground cut of a post, as a part of its width
  base: .17
};

// A circle of the floor (x, z, radius) as the camera shows it: a polygon of projected points
function PR_seg_circulo(e, t, n, r) {
  let i = [];
  for (let a = 0; a < 32; a++) {
    let o = a / 32 * Math.PI * 2,
      s = _(t.x + Math.cos(o) * n, t.z + Math.sin(o) * n, r);
    i.push(s.sx, s.sy)
  }
  return e.poly(i)
}

var PR_seg_yd = class {
  sprite;
  mascara = new E;
  sombra = new E;
  forma;
  pieX;
  constructor(e, t, n, r, i) {
    this.forma = n, this.pieX = t, this.sprite = new w_2(e), this.sprite.anchor.set(t / e.width, 1), this.sprite.zIndex = Et(n), this.sprite.mask = this.mascara, this.mascara.zIndex = this.sprite.zIndex, i.addChild(this.mascara, this.sprite), r.addChild(this.sombra), this.mostrar(0)
  }
  // The axle (Axle) changes its drawing with the camera
  turn(camX) {}
  get footScale() {
    return v(this.forma.z - this.forma.radio)
  }
  dibujar(e, t) {
    t > 0 && this.turn(e);
    // Foot: the front edge of its circle, under the circle's centre as the floor shows it (the floor leans sideways)
    let n = {
        x: this.forma.x,
        z: this.forma.z - this.forma.radio
      },
      r = {
        sx: _(this.forma.x, this.forma.z, e).sx,
        sy: _(n.x, n.z, e).sy
      },
      i = this.footScale,
      a = this.sprite.texture,
      o = t > 0;
    if (this.sprite.visible = o, this.mascara.visible = o, this.sombra.visible = o, !o) return;
    // Fully up it is not cut: its foot rests on the floor
    let entera = t >= 1;
    (this.sprite.mask = entera ? null : this.mascara), this.mascara.visible = !entera;
    let s = a.height * i;
    this.sprite.position.set(r.sx, r.sy + s * (1 - t)), this.sprite.scale.set(i);
    let c = a.width * i + 4,
      // Ground cut: its circle as the floor shows it, so the column comes out of a round hole and not off a flat line
      PRcentro = _(this.forma.x, this.forma.z, e);
    this.mascara.clear(), this.mascara.rect(r.sx - this.pieX * i - 2, r.sy - s - 4, c, s + 4 - (r.sy - PRcentro.sy)).fill(16777215), PR_seg_circulo(this.mascara, this.forma, this.forma.radio + 1, e).fill(16777215);
    let l = (a.width / 2 + PR_seg_vd.margen) * i * t,
      u = l * PR_seg_vd.achatado;
    this.sombra.clear(), this.sombra.ellipse(r.sx + (a.width / 2 - this.pieX) * i + l * PR_seg_vd.corrimientoX, r.sy + u * PR_seg_vd.corrimientoY, l, u).fill({
      color: 0,
      alpha: PR_seg_vd.alpha * t
    })
  }
  mostrar(e) {
    let t = e > 0;
    this.sprite.visible = t, this.mascara.visible = t, this.sombra.visible = t
  }
  destroy() {
    this.sprite.destroy(), this.mascara.destroy(), this.sombra.destroy()
  }
};

// The wide axle: the floor circle of its plate, raised (axleArt)
class Axle extends PR_seg_yd {
  turn(camX) {
    let t = axleTexture(this.forma, camX);
    this.sprite.texture = t, this.pieX = t.width / 2, this.sprite.anchor.set(.5, 1)
  }
  get footScale() {
    return v(this.forma.z)
  }
}

function PR_seg_mp(e) {
  let t = new w_2(T().glow);
  return t.anchor.set(.5, .8), t.blendMode = `add`, t.tint = e, t.visible = !1, t
}

var PR_ind_Mj = {
  aro: 4872832,
  aroLuz: 8031416,
  fondo: 790559,
  anillo: 1844548,
  ojo: 2898534
};

function PR_ind_Nj(e) {
  let t = e * 2 + 2,
    n = PRI_emb_u(t, t),
    r = (t - 1) / 2;
  for (let i = 0; i < t; i++)
    for (let a = 0; a < t; a++) {
      let o = Math.hypot(a - r, i - r);
      if (o > e) continue;
      if (o > e - 2) {
        PRI_emb_d(n, a, i, a + i < t ? PR_ind_Mj.aroLuz : PR_ind_Mj.aro);
        continue
      }
      let s = Math.abs(o % 7 - 3.5) < .6 && o > 6,
        c = Math.abs(Math.atan2(i - r, a - r) % (Math.PI / 4)) < .03 && o > 6;
      PRI_emb_d(n, a, i, o < 5 ? PR_ind_Mj.ojo : s || c ? PR_ind_Mj.anillo : PR_ind_Mj.fondo)
    }
  return n
}

function PR_map_$n(e) {

  let t = (e % PR_map_X.periodo + PR_map_X.periodo) % PR_map_X.periodo;

  return 1 + Math.floor(t / PR_map_X.piso)

}

var PR_seg_up = {
  aviso: 1.5,
  corre: 40,
  cola: 9,
  despues: .6
};

var PR_seg_fp = {
  late: 12
};

function PR_seg_bd(e) {
  return .5 - .5 * Math.cos(Math.max(0, Math.min(1, e)) * Math.PI)
}

function PR_seg_xd(e, t) {
  if (e.periodo === void 0 || e.dura === void 0 || t < e.desde) return null;
  let n = ((t - e.desde) % e.periodo + e.periodo) % e.periodo;
  return n >= e.dura ? n - e.dura : null
}

function PR_seg_Sd(e, t, n, r) {
  let i = PRI_cur_prFaseHorario(e, t);
  if (i.fase === `encendido`) return PR_seg_bd(i.hace / n);
  let a = PR_seg_xd(e, t);
  return a === null ? 0 : 1 - PR_seg_bd(a / r)
}

var PR_seg_lp = {
  sube: .45,
  baja: .35,
  destello: .35,
  chispas: 14
};

var PR_seg_pp = {
  parpadea: 14,
  late: 3,
  chispas: 18,
  colorAviso: 16774048,
  colorEncendida: 12577023,
  // Lightning over a plate that is on: how many bolts and every how many seconds they change
  rayos: 3,
  titila: .07
};

var PR_seg_hp = class {
  numeros = [];
  luces = new E;
  puntosDelBorde;
  columnas = [];
  placas = [];
  fx;
  relojPropio = 0;
  tiempo = 0;
  // d: the arena's decorado (columnas: obstacle number -> piece, default pilar)
  constructor(e, t, n, r, d) {
    this.fx = r;
    let i = {
      x: 0,
      z: e.depth / 2
    };
    for (let e = 1; e <= PR_map_X.pisos; e++) {
      let n = PR_ens_bl(PR_tex_Hi(PR_ind_jj(e)), i);
      n.mesh.visible = !1, t.addChild(n.mesh), this.numeros.push(n)
    }
    t.addChild(this.luces), this.puntosDelBorde = PR_seg_gp(e), e.obstaculos.forEach((e, PRk) => {
      if (e.horario && e.forma.forma === `circulo`) {
        if (e.tipo === `muro`) {
          let axle = d?.columnas?.[PRk] === `eje`,
            r = axle ? null : PR_tex_Ri(`pilar`, e.forma.radio * 2),
            i = axle ? new Axle(axleTexture(e.forma, 0), 0, e.forma, t, n) : new PR_seg_yd(PR_tex_Hi(r.lienzo), r.pieX, e.forma, t, n),
            a = PR_seg_mp(12577023);
          a.zIndex = i.sprite.zIndex + 5e-4, n.addChild(a), this.columnas.push({
            forma: e.forma,
            horario: e.horario,
            cuerpo: i,
            destello: a,
            arriba: !1
          })
        } else if (e.tipo === `rayo`) {
          let n = PR_ens_bl(PR_tex_Hi(PR_ind_Nj(e.forma.radio)), {
              x: e.forma.x,
              z: e.forma.z
            }),
            r = new E;
          t.addChild(n.mesh, r);
          // Lightning that crackles over the plate while it is on
          let PRrayos = new PR_ele_a(t, PR_seg_pp.rayos, 52711 + PRk * 7);
          this.placas.push({
            forma: e.forma,
            horario: e.horario,
            malla: n,
            anillo: r,
            rayos: PRrayos,
            encendida: !1
          })
        }
      }
    })
  }
  update(e, t, n) {
    this.relojPropio += t, this.tiempo = (this.tiempo + t) % 3600;
    let r = n ?? this.relojPropio,
      i = PR_map_$n(r),
      a = (r % PR_map_X.piso + PR_map_X.piso) % PR_map_X.piso,
      o = PR_map_X.piso - a,
      s = o <= PR_seg_up.aviso ? 1 - o / PR_seg_up.aviso : 0;
    this.dibujarNumero(e, i, s), this.dibujarLuces(e, i, s, a, r);
    for (let t of this.columnas) this.actualizarColumna(t, e, r);
    for (let t of this.placas) this.actualizarPlaca(t, e, r)
  }
  dibujarNumero(e, t, n) {
    this.numeros.forEach((r, i) => {
      r.mesh.visible = i + 1 === t, r.mesh.visible && (r.update(e), r.mesh.alpha = n > 0 ? .55 + .45 * (.5 + .5 * Math.sin(this.tiempo * PR_seg_fp.late)) : 1)
    })
  }
  dibujarLuces(e, t, n, r, i) {
    let a = this.luces;
    a.clear();
    let o = t % PR_map_X.pisos + 1,
      s = PR_ind_Dj[t] ?? 16777215,
      c = PR_ind_Dj[n > 0 ? o : t] ?? 16777215,
      l = this.puntosDelBorde.length,
      u = Math.floor(i * PR_seg_up.corre) % l,
      d = r < PR_seg_up.despues ? 1 - r / PR_seg_up.despues : 0;
    this.puntosDelBorde.forEach((t, r) => {
      let i = _(t.x, t.z, e),
        o = v(t.z),
        f = Math.max(1, Math.round(PR_seg_dp.lado * o)),
        p = PR_seg_dp.quieta,
        m = s;
      if (n > 0) {
        let e = ((u - r) % l + l) % l;
        e < PR_seg_up.cola ? (p = 1 - e / PR_seg_up.cola, m = c) : p = PR_seg_dp.quieta * .5
      } else d > 0 && (p = PR_seg_dp.quieta + (1 - PR_seg_dp.quieta) * d);
      a.rect(Math.round(i.sx - f / 2), Math.round(i.sy - f / 2), f, f).fill({
        color: m,
        alpha: p
      })
    })
  }
  actualizarColumna(e, t, n) {
    let r = PRI_cur_prFaseHorario(e.horario, n),
      i = PR_seg_Sd(e.horario, n, PR_seg_lp.sube, PR_seg_lp.baja);
    e.cuerpo.dibujar(t, i);
    let a = r.fase === `encendido`,
      o = _(e.forma.x, e.forma.z, t),
      s = v(e.forma.z);
    a && !e.arriba && this.chispas(o, s, PR_seg_lp.chispas, 12577023), e.arriba = a;
    let c = r.fase === `encendido` ? r.hace : 1 / 0,
      l = c < PR_seg_lp.destello ? 1 - c / PR_seg_lp.destello : 0;
    if (e.destello.visible = l > 0, l <= 0) return;
    let u = T().glow.width;
    e.destello.position.set(o.sx, o.sy), e.destello.scale.set(e.forma.radio * 5 * s / u, e.forma.radio * 6 * s / u), e.destello.alpha = .9 * l
  }
  actualizarPlaca(e, t, n) {
    e.malla.update(t);
    let r = PRI_cur_prFaseHorario(e.horario, n),
      i = _(e.forma.x, e.forma.z, t),
      a = v(e.forma.z),
      o = r.fase === `encendido`;
    if (e.rayos.begin(Math.floor(this.tiempo / PR_seg_pp.titila)), o && this.dibujarRayos(e, t), o && !e.encendida && this.chispas(i, a, PR_seg_pp.chispas, PR_seg_pp.colorEncendida), e.encendida = o, e.anillo.clear(), r.fase === `aviso`) {
      let n = 1 - r.falta / e.horario.aviso;
      Math.sin(this.tiempo * PR_seg_pp.parpadea * (.6 + n)) > 0 && this.elipse(e.anillo, e.forma, e.forma.radio - 1, t).stroke({
        width: Math.max(1, 2 * a),
        color: PR_seg_pp.colorAviso,
        alpha: .4 + .5 * n
      });
      return
    }
    if (!o) return;
    let s = .5 + .5 * Math.sin(this.tiempo * PR_seg_pp.late + e.forma.x * .01);
    this.elipse(e.anillo, e.forma, e.forma.radio - 1, t).stroke({
      width: Math.max(1, 2.5 * a),
      color: PR_seg_pp.colorEncendida,
      alpha: .6 + .35 * s
    }), this.elipse(e.anillo, e.forma, e.forma.radio * .7, t).fill({
      color: PR_seg_pp.colorEncendida,
      alpha: .1 + .1 * s
    })
  }
  // Bolts from the centre of the plate to points of its ring, new ones every few frames
  dibujarRayos(e, t) {
    let n = e.forma,
      r = _(n.x, n.z, t),
      i = v(n.z),
      a = Math.floor(this.tiempo / PR_seg_pp.titila);
    for (let o = 0; o < PR_seg_pp.rayos; o++) {
      let s = (o / PR_seg_pp.rayos + PR_cat_g(a * 31 + o + Math.round(n.x))() * .3) * Math.PI * 2,
        c = _(n.x + Math.cos(s) * n.radio * .9, n.z + Math.sin(s) * n.radio * .9, t);
      e.rayos.drawNext({
        ax: r.sx,
        ay: r.sy,
        bx: c.sx,
        by: c.sy,
        half: 2.5 * i,
        stroke: .9
      })
    }
  }
  elipse(e, t, n, r) {
    return PR_seg_circulo(e, t, n, r)
  }
  chispas(e, t, n, r) {
    let i = T();
    this.fx.particles.burst(n, () => {
      let n = Math.random() * Math.PI * 2;
      return {
        texture: i.spark,
        x: e.sx,
        y: e.sy - 2 * t,
        vx: Math.cos(n) * (60 + Math.random() * 90) * t,
        vy: -(70 + Math.random() * 140) * t,
        gravity: 300 * t,
        drag: .8,
        life: .3 + Math.random() * .3,
        scaleFrom: .14 * t,
        scaleTo: .04 * t,
        alphaFrom: 1,
        alphaTo: 0,
        tint: r,
        blend: `add`,
        faceVelocity: !0,
        depthScale: t
      }
    })
  }
  destroy() {
    for (let e of this.numeros) e.mesh.destroy();
    this.luces.destroy();
    for (let e of this.columnas) e.cuerpo.destroy(), e.destello.destroy();
    for (let e of this.placas) e.malla.mesh.destroy(), e.anillo.destroy(), e.rayos.destroy()
  }
};

function PRpartesTorre(e, t, n, r, i, a) {
  let o = [];
  {
    // Electric fence that rises on a schedule
    let t = new PR_seg_yo(e, PRpiezaDeTextura(n, `poste`), r, i, a);
    o.push({
      update: (e, n, r, i) => t.update(e, n, i),
      destroy: () => t.destroy()
    })
  }
  {
    let PRcolumnas = new PR_seg_hp(e, r, i, a, t);
    o.push({
      update: (e, n, r, i) => PRcolumnas.update(e, n, i),
      destroy: () => PRcolumnas.destroy()
    })
  }
  return o
}

var PRal_o = o;

function PR_seg_vo(e) {
  let t = (e.xMin + e.xMax) / 2;
  return [{
    x: t,
    z: e.zMin
  }, {
    x: t,
    z: (e.zMin + e.zMax) / 2
  }, {
    x: t,
    z: e.zMax
  }]
}

var PR_sha_a = class {

  mesh;

  geometry;

  shader;

  u;

  constructor(i, a) {

    let o = a.grupo ?? `meshUniforms`;

    this.geometry = i, this.shader = n.from({

      gl: {

        vertex: At,

        fragment: a.fragment,

        name: a.name

      },

      resources: {

        [o]: a.uniforms

      }

    }), this.u = this.shader.resources[o].uniforms, this.mesh = new Mt({

      geometry: i,

      shader: this.shader,

      texture: PRal_o.WHITE

    }), this.mesh.visible = !1

  }

  hide() {

    this.mesh.visible = !1

  }

  destroy() {

    this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()

  }

};

var PR_thu_l = `#version 300 es

precision highp float;

in vec2 vUV;

out vec4 finalColor;

uniform float uProgress; // front of the leader (in "arrive")

uniform float uLeader;   // brightness of the leader (faint)

uniform float uStroke;   // brightness of the stroke

uniform float uAfter;    // what stays on the retina

uniform float uCore;     // fraction of the half width that is white core

uniform float uBody;     // fraction of the half width that is yellow body

uniform vec4 uColor;


// the Pokémon bolt as light: white core, yellow body melting into the golden halo, the amber

// only in the halo falloff (never a hard edge); just a cold touch in the wide halo

const vec3 WHITE = vec3(1.0);

const vec3 HOTWHITE = vec3(1.0, 0.97, 0.82);

const vec3 YELLOW = vec3(1.0, 0.88, 0.29);

const vec3 RIM = vec3(0.96, 0.55, 0.04);

const vec3 GOLD = vec3(1.0, 0.72, 0.12);

const vec3 AFTER = vec3(1.0, 0.78, 0.42);

const vec3 COOL = vec3(0.86, 0.92, 1.0);


// gaussian halo rescaled so it is 0 right at the strip edge (d = 1)

float halo(float d, float k) {

  return max(0.0, (exp(-d * d * k) - exp(-k)) / (1.0 - exp(-k)));

}


float band(float d, float edge, float aa) {

  return 1.0 - smoothstep(edge - aa, edge + aa, d);

}


void main() {

  float d = abs(vUV.x);

  float aa = fwidth(vUV.x) + 1e-4;

  // core with a soft edge; gaussian body (≈0.2 at d = uBody) melting into the halo: no bands

  float core = 1.0 - smoothstep(uCore * 0.6, uCore + aa, d);

  float body = exp(-(d * d) / max(uBody * uBody, 1e-5) * 1.6);

  // only what the front already covered; the freshly formed tip glows more (the latest step)

  float behind = uProgress - vUV.y;

  float shown = smoothstep(-0.006, 0.0, behind);

  float tip = exp(-max(behind, 0.0) / 0.05);

  float leader = uLeader * shown * (0.3 + 0.7 * tip);

  float stroke = uStroke * shown;

  float after = uAfter * shown;


  float lit = clamp((leader + stroke * 2.0) / (leader + stroke * 2.0 + after + 1e-4), 0.0, 1.0);

  float wideA = halo(d, 2.4) * stroke * 0.3;

  float g = halo(d, 5.0);

  float glowA = clamp(g * (leader * 0.4 + stroke * 0.7 + after * 0.2), 0.0, 1.0);

  float bodyA = body * clamp(leader * 0.6 + stroke * 1.4 + after * 0.45, 0.0, 1.0);

  float coreA = core * clamp(leader * 0.9 + stroke * 1.6 + after * 0.5, 0.0, 1.0);

  vec3 bodyCol = mix(AFTER, YELLOW, lit);

  vec3 coreCol = mix(AFTER, mix(HOTWHITE, WHITE, clamp(stroke * 2.0, 0.0, 1.0)), lit);

  // the amber lives in the halo falloff, not on an edge

  vec3 glowCol = mix(RIM, GOLD, g);


  // layers from outside in, premultiplied (the mesh is added to the scene: it is light)

  vec3 rgb = mix(GOLD, COOL, 0.15) * wideA;

  float a = wideA;

  rgb = glowCol * glowA + rgb * (1.0 - glowA);

  a = glowA + a * (1.0 - glowA);

  rgb = bodyCol * bodyA + rgb * (1.0 - bodyA);

  a = bodyA + a * (1.0 - bodyA);

  rgb = coreCol * coreA + rgb * (1.0 - coreA);

  a = coreA + a * (1.0 - coreA);

  finalColor = vec4(rgb, a) * uColor;

}

`;

var PR_sha_o = e => ({

  value: e,

  type: `f32`

});

var PR_thu_u = class extends PR_sha_a {

  canales;

  positions;

  uvs;

  xs;

  ys;

  hs;

  constructor(t) {

    let n = t.reduce((e, t) => e + PR_lig_h(t.points.length), 0),

      i = t.reduce((e, t) => Math.max(e, t.points.length), 1),

      o = new Float32Array(Math.max(4, n) * 2),

      s = new Float32Array(Math.max(4, n) * 2),

      u = [],

      d = 0;

    for (let e of t) {

      for (let t = 0; t < e.points.length - 1; t++) {

        let n = e.arrive[t] ?? 0,

          r = e.arrive[t + 1] ?? n;

        s.set([1, n, -1, n, 1, r, -1, r], (d + t * 4) * 2)

      }

      PR_lig_g(e.points.length, d, u), d += PR_lig_h(e.points.length)

    }

    super(new kt({

      positions: o,

      uvs: s,

      indices: new Uint32Array(u.length > 0 ? u : [0, 0, 0])

    }), {

      fragment: PR_thu_l,

      name: `thunderbolt-channel`,

      grupo: `boltUniforms`,

      uniforms: {

        uProgress: PR_sha_o(0),

        uLeader: PR_sha_o(0),

        uStroke: PR_sha_o(0),

        uAfter: PR_sha_o(0),

        uCore: PR_sha_o(.14),

        uBody: PR_sha_o(.3)

      }

    }), this.canales = t, this.positions = o, this.uvs = s, this.xs = new Float32Array(i), this.ys = new Float32Array(i), this.hs = new Float32Array(i), this.mesh.blendMode = `add`

  }

  draw(e) {

    let t = this.canales.length > 0 && e.leader + e.stroke + e.after > .004 && e.progress > 0;

    if (this.mesh.visible = t, !t) return;

    let n = 0;

    for (let t of this.canales) {

      let r = t.points.length;

      for (let n = 0; n < r; n++) {

        let r = t.points[n];

        r && (this.xs[n] = e.x + r.x * e.height, this.ys[n] = e.y + r.y * e.height, this.hs[n] = e.half * (t.width[n] ?? 1))

      }

      PR_lig_d(this.xs, this.ys, this.hs, r, this.positions, this.uvs, n), n += PR_lig_h(r)

    }

    this.geometry.getBuffer(`aPosition`).update(), this.geometry.getBuffer(`aUV`).update();

    let r = this.u;

    r.uProgress = e.progress, r.uLeader = e.leader, r.uStroke = e.stroke, r.uAfter = e.after, r.uCore = e.core, r.uBody = e.body

  }

};

var PR_ele_a = class {

  arcs;

  used = 0;

  base = 0;

  constructor(t, a, o = Math.floor(Math.random() * 1e6), s = PR_ele_r) {

    let c = PR_cat_g_2(o);

    this.arcs = Array.from({

      length: a

    }, () => new PR_thu_u(PR_ele_i(c, s)));

    for (let e of this.arcs) t.addChild(e.mesh)

  }

  begin(e = 0) {

    this.used = 0, this.base = Math.floor(e);

    for (let e of this.arcs) e.hide()

  }

  drawNext(e) {

    this.used >= this.arcs.length || this.draw(this.base + this.used, e)

  }

  draw(e, t) {

    let n = Math.hypot(t.bx - t.ax, t.by - t.ay);

    if (n < 1) return;

    let r = this.arcs[(e % this.arcs.length + this.arcs.length) % this.arcs.length];

    r && (this.used++, r.draw({

      x: 0,

      y: 0,

      height: n,

      half: t.half,

      core: t.core ?? .1,

      body: t.body ?? .22,

      progress: t.progress ?? 1,

      leader: 0,

      stroke: t.stroke,

      after: 0

    }), r.mesh.position.set(t.ax, t.ay), r.mesh.rotation = Math.atan2(t.bx - t.ax, -(t.by - t.ay)))

  }

  get size() {

    return this.arcs.length

  }

  setZ(e) {

    for (let t of this.arcs) t.mesh.zIndex = e

  }

  destroy() {

    for (let e of this.arcs) e.destroy()

  }

};

var PR_seg_mo = {
  color: 1711394,
  alpha: .9,
  apagado: .55,
  caida: 11
};

var PR_seg_go = {
  titila: .06,
  medio: 3,
  stroke: .95,
  debajo: .6
};

var PR_seg_ho = {
  color: 2303789,
  alpha: .55,
  luz: 9357567,
  luzAlpha: .22
};

var PR_seg__o = {
  chispas: 26,
  sube: 70,
  arco: .7
};

var PR_seg_yo = class {
  rejas = [];
  fx;
  alto;
  tiempo = 0;
  relojPropio = 0;
  constructor(e, t, n, r, i) {
    this.fx = i, this.alto = t.height, e.obstaculos.forEach((e, i) => {
      if (e.tipo !== `cerco` || !e.horario || e.forma.forma !== `rect`) return;
      let a = PR_seg_vo(e.forma).map(e => {
          let n = new w_3(t),
            PRcorte = new E_2;
          return n.anchor.set(.5, 1), n.zIndex = -e.z, n.mask = PRcorte, r.addChild(PRcorte, n), {
            en: e,
            sprite: n,
            corte: PRcorte
          }
        }),
        o = a.slice(1).map((e, t) => {
          let n = new E_2;
          n.zIndex = -Math.max(e.en.z, a[t]?.en.z ?? e.en.z) - .001, r.addChild(n);
          let o = new PR_ele_a(r, 2, 319904 + i * 8 + t);
          return o.setZ(n.zIndex + 5e-4), {
            a: t,
            b: t + 1,
            hilos: n,
            arcos: o
          }
        }),
        s = new E_2;
      n.addChild(s), this.rejas.push({
        forma: e.forma,
        horario: e.horario,
        postes: a,
        tramos: o,
        riel: s,
        fase: `apagado`
      })
    })
  }
  update(e, t, n) {
    this.relojPropio += t, this.tiempo = (this.tiempo + t) % 3600;
    let r = n ?? this.relojPropio,
      i = cn.map(e => this.alto - e);
    for (let n of this.rejas) {
      let a = PRI_cur_prFaseHorario_2(n.horario, r);
      n.fase = a.fase;
      let o = a.fase === `encendido` ? 1 : a.fase === `aviso` ? 1 - a.falta / n.horario.aviso : 0,
        // Posts come out of the floor while the fence is on and go back down after (like the columns)
        PRsube = PR_seg_Sd(n.horario, r, PR_seg_lp.sube, PR_seg_lp.baja),
        PRbajo = this.alto * (1 - PRsube),
        s = n.postes.map(t => {
          let n = __2(t.en.x, t.en.z, e),
            r = v_2(t.en.z),
            PRancho = t.sprite.texture.width * r,
            PRry = PRancho * PR_seg_vd.base;
          t.sprite.visible = t.corte.visible = PRsube > 0, t.sprite.position.set(n.sx, n.sy + PRbajo * r), t.sprite.scale.set(r), t.corte.clear();
          PRsube > 0 && t.corte.rect(n.sx - PRancho / 2 - 2, n.sy - this.alto * r - 4, PRancho + 4, this.alto * r + 4 - PRry).fill(16777215).ellipse(n.sx, n.sy - PRry, PRancho / 2 + 2, PRry).fill(16777215);
          return {
            x: n.sx,
            y: n.sy,
            s: r
          }
        });
      n.riel.visible = PRsube > 0, PRsube > 0 && this.dibujarRiel(n, e, a.fase === `encendido`);
      for (let e of n.tramos) {
        let t = s[e.a],
          n = s[e.b];
        if (!t || !n) continue;
        e.hilos.clear();
        if (PRsube <= 0) {
          e.arcos.begin(Math.floor(this.tiempo / PR_seg_go.titila));
          continue
        }
        let r = PR_seg_mo.caida * (1 - o) * ((t.s + n.s) / 2);
        for (let a of i.map(e => e - PRbajo).filter(e => e > 0)) e.hilos.moveTo(t.x, t.y - a * t.s).quadraticCurveTo((t.x + n.x) / 2, (t.y - a * t.s + n.y - a * n.s) / 2 + r * (a / (i[0] ?? a)), n.x, n.y - a * n.s);
        if (e.hilos.stroke({
            width: 1,
            color: PR_seg_mo.color,
            alpha: o >= 1 ? PR_seg_mo.alpha : PR_seg_mo.apagado + (PR_seg_mo.alpha - PR_seg_mo.apagado) * o
          }), e.arcos.begin(Math.floor(this.tiempo / PR_seg_go.titila)), a.fase !== `encendido` || PRsube < 1) continue;
        let c = (t.s + n.s) / 2;
        i.forEach((r, i) => e.arcos.drawNext({
          ax: t.x,
          ay: t.y - r * t.s,
          bx: n.x,
          by: n.y - r * n.s,
          half: PR_seg_go.medio * c,
          stroke: i === 0 ? PR_seg_go.stroke : PR_seg_go.debajo
        }))
      }
      a.fase === `aviso` && this.chispasDeAviso(s, o, t)
    }
  }
  dibujarRiel(e, t, n) {
    let r = e.forma,
      i = [__2(r.xMin, r.zMin, t), __2(r.xMax, r.zMin, t), __2(r.xMax, r.zMax, t), __2(r.xMin, r.zMax, t)];
    e.riel.clear(), e.riel.poly(i.flatMap(e => [e.sx, e.sy])).fill({
      color: PR_seg_ho.color,
      alpha: PR_seg_ho.alpha
    }), n && e.riel.poly(i.flatMap(e => [e.sx, e.sy])).fill({
      color: PR_seg_ho.luz,
      alpha: PR_seg_ho.luzAlpha
    })
  }
  chispasDeAviso(e, t, n) {
    let r = T_2();
    for (let i of e) Math.random() > PR_seg__o.chispas * t * n || this.fx.particles.burst(1, () => ({
      texture: r.spark,
      x: i.x + (Math.random() - .5) * 3 * i.s,
      y: i.y - Math.random() * 4 * i.s,
      vx: (Math.random() - .5) * 10 * i.s,
      vy: -PR_seg__o.sube * i.s * (.7 + Math.random() * .6),
      gravity: 0,
      drag: 1.5,
      life: .25 + Math.random() * .2,
      scaleFrom: .12 * i.s,
      scaleTo: .04 * i.s,
      alphaFrom: PR_seg__o.arco,
      alphaTo: 0,
      tint: 16774048,
      depthScale: i.s
    }))
  }
  destroy() {
    for (let e of this.rejas) {
      for (let t of e.postes) t.sprite.destroy(), t.corte.destroy();
      for (let t of e.tramos) t.hilos.destroy(), t.arcos.destroy();
      e.riel.destroy()
    }
  }
};

export default {
  id: "torre",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "torre",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 14,
    region: "sinnoh",
    obstaculos: [
      { tipo: "cerco", forma: { forma: "rect", xMin: -380, xMax: 380, zMin: 0, zMax: 18 } },
      { tipo: "cerco", forma: { forma: "rect", xMin: -380, xMax: 380, zMin: 462, zMax: 480 } },
      { tipo: "cerco", forma: { forma: "rect", xMin: -380, xMax: -362, zMin: 0, zMax: 480 } },
      { tipo: "cerco", forma: { forma: "rect", xMin: 362, xMax: 380, zMin: 0, zMax: 480 } },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: -100, z: 360, radio: 20 },
        horario: { desde: 15, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 100, z: 120, radio: 20 },
        horario: { desde: 15, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 100, z: 360, radio: 20 },
        horario: { desde: 15, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: -100, z: 120, radio: 20 },
        horario: { desde: 15, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "cerco",
        forma: { forma: "rect", xMin: -156, xMax: -144, zMin: 60, zMax: 200 },
        horario: { desde: 30, periodo: 60, dura: 15, aviso: 1 }
      },
      {
        tipo: "cerco",
        forma: { forma: "rect", xMin: 144, xMax: 156, zMin: 280, zMax: 420 },
        horario: { desde: 30, periodo: 60, dura: 15, aviso: 1 }
      },
      {
        tipo: "cerco",
        forma: { forma: "rect", xMin: -156, xMax: -144, zMin: 280, zMax: 420 },
        horario: { desde: 30, periodo: 60, dura: 15, aviso: 1 }
      },
      {
        tipo: "cerco",
        forma: { forma: "rect", xMin: 144, xMax: 156, zMin: 60, zMax: 200 },
        horario: { desde: 30, periodo: 60, dura: 15, aviso: 1 }
      },
      {
        tipo: "rayo",
        forma: { forma: "circulo", x: 0, z: 390, radio: 34 },
        horario: { desde: 45, periodo: 60, dura: 15, aviso: 1.5 },
        golpe: { fraccion: 0.2 }
      },
      {
        tipo: "rayo",
        forma: { forma: "circulo", x: 0, z: 90, radio: 34 },
        horario: { desde: 45, periodo: 60, dura: 15, aviso: 1.5 },
        golpe: { fraccion: 0.2 }
      },
      {
        tipo: "rayo",
        forma: { forma: "circulo", x: -150, z: 240, radio: 34 },
        horario: { desde: 45, periodo: 60, dura: 15, aviso: 1.5 },
        golpe: { fraccion: 0.2 }
      },
      {
        tipo: "rayo",
        forma: { forma: "circulo", x: 150, z: 240, radio: 34 },
        horario: { desde: 45, periodo: 60, dura: 15, aviso: 1.5 },
        golpe: { fraccion: 0.2 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 0, z: 390, radio: 30 },
        horario: { desde: 0, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 0, z: 90, radio: 30 },
        horario: { desde: 0, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: -150, z: 240, radio: 30 },
        horario: { desde: 0, periodo: 60, dura: 15, aviso: 1.5 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 150, z: 240, radio: 30 },
        horario: { desde: 0, periodo: 60, dura: 15, aviso: 1.5 }
      }
    ],
    terrenoElectrico: true
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#6a5a8a",
    carpeta: "torre",
    porCodigo: { piso: "torre", pintura: 8376560, muros: {} },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 28896, sueltas: 0, alPie: 0 },
    sinnoh: { torre: true },
    // Rising columns drawn with another piece than the pillar: obstacle number -> piece (the axes on the 4 plates,
    // floor 1; floor 2 the pillars, floor 3 the electric fences, floor 4 the plates)
    columnas: { 16: "eje", 17: "eje", 18: "eje", 19: "eje" }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-surge",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "torre", paleta: Sj, oscuro: Cj, pintar: Ej }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesTorre,
};
