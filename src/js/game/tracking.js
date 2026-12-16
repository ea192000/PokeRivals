import {
  L as e,
  R as t,
  a as n,
  f as r,
  l as i,
  u as a,
  w as o
} from "/js/engine/canvas-pool.js";
import {
  i as s,
  n as c
} from "/js/game/trainers.js";
import {
  n as l
} from "/js/game/language.js";
import {
  $a as u,
  Aa as d,
  Ga as f,
  Ii as p,
  Ja as m,
  Ka as ee,
  La as te,
  Pa as ne,
  Ra as h,
  Wa as re,
  Za as ie,
  _o as g,
  ao as ae,
  bo as oe,
  ho as se,
  ja as _,
  ka as v,
  lo as ce,
  po as le,
  ro as ue,
  to as de,
  uo as y
} from "/js/rules/regions.js";
import {
  o as fe,
  v as pe
} from "/js/game/catalog.js";
import {
  n as me,
  r as he
} from "/js/game/names.js";
import {
  t as ge
} from "/js/game/public-version.js";
import {
  $ as _e,
  At as ve,
  B as ye,
  G as be,
  Gt as xe,
  H as Se,
  Ht as b,
  J as Ce,
  K as we,
  Mt as Te,
  Pt as Ee,
  U as De,
  X as Oe,
  _t as ke,
  a as Ae,
  bt as je,
  c as Me,
  ct as Ne,
  dt as Pe,
  gt as Fe,
  ht as Ie,
  i as Le,
  kt as Re,
  l as ze,
  lt as Be,
  ot as x,
  pt as Ve,
  q as He,
  rt as Ue,
  st as We,
  u as Ge,
  vt as S,
  wt as Ke,
  yt as qe
} from "/js/game/hud-stages.js";
import {
  o as Je,
  r as Ye,
  s as Xe
} from "/js/game/life.js";
import {
  arenaImage,
  arenaLayers
} from "/js/game/arena-art.js";
import {
  $ as Qe,
  At as $e,
  Mt as et,
  Pt as tt,
  R as nt,
  Z as rt,
  et as it,
  ft as at,
  nt as ot,
  qt as st,
  vt as ct
} from "/js/game/curves.js";
import {
  l as C,
  s as w,
  t as lt
} from "/js/engine/filter.js";
import {
  i as ut
} from "/js/engine/render-target-system.js";
import {
  T as dt,
  _ as ft,
  b as pt,
  c as mt,
  i as ht,
  o as gt,
  r as _t,
  w as vt,
  x as yt,
  y as bt
} from "/js/game/battle-scene.js";
import {
  S as xt,
  _ as St,
  b as Ct,
  g as wt,
  h as Tt,
  v as Et,
  x as Dt,
  y as Ot
} from "/js/game/ambush.js";
import {
  _ as kt,
  d as At,
  f as jt,
  g as Mt,
  n as Nt,
  t as T,
  u as Pt
} from "/js/game/textures.js";
import {
  t as Ft
} from "/js/engine/default-filter.vert.js";
import {
  n as E
} from "/js/engine/canvas-renderer.js";
import {
  t as It
} from "/js/engine/text.js";
import {
  Ct as Lt,
  Et as Rt,
  Ft as zt,
  Mt as Bt,
  Nt as Vt,
  Ot as Ht,
  St as Ut,
  Tt as Wt,
  bt as Gt,
  c as Kt,
  ct as qt,
  kt as Jt,
  lt as Yt,
  n as Xt,
  s as Zt,
  wt as Qt,
  xt as $t
} from "/js/game/index.js";
import {
  t as en
} from "/js/game/charge-aura.js";
import {
  B as tn,
  L as nn,
  S as rn,
  c as an,
  g as on,
  n as sn,
  t as cn,
  w as ln
} from "/js/game/layers.js";
import {
  t as un
} from "/js/game/battle-events.js";
import {
  n as dn
} from "/js/game/electric-arcs.js";
import {
  C as fn,
  S as pn,
  T as mn,
  _ as hn,
  a as gn,
  b as _n,
  c as vn,
  d as yn,
  f as bn,
  g as xn,
  h as Sn,
  i as Cn,
  l as wn,
  m as Tn,
  n as En,
  o as Dn,
  p as On,
  r as kn,
  s as An,
  u as jn,
  v as Mn,
  w as Nn,
  x as Pn,
  y as Fn
} from "/js/game/earthquake-palette.js";
import {
  n as In
} from "/js/game/earthquake-shared.js";
import {
  t as Ln
} from "/js/game/substitute-art.js";
import {
  n as Rn
} from "/js/game/network-quality.js";
/* >>> ARENAS-NUEVAS-IMPORTS (generado por generar-render-arenas-nuevas.py) */
import {
  sueltas as PRrec_sueltas,
  minaApi as PRrec_mina
} from "/js/game/new-arenas-recipes.js";
import {
  u as PRI_emb_u,
  d as PRI_emb_d,
  p as PRI_emb_p,
  s as PRI_emb_s,
  o as PRI_emb_o,
  l as PRI_emb_l
} from "/js/game/ambush.js";
import {
  Vn as PRI_cur_Vn,
  prFaseHorario as PRI_cur_prFaseHorario
} from "/js/game/curves.js";
import {
  Ut as PRI_ear_Ut,
  qt as PRI_ear_qt
} from "/js/game/earthquake-palette.js";
/* <<< ARENAS-NUEVAS-IMPORTS */
var zn = `
in vec2 vTextureCoord;

out vec4 finalColor;

uniform float uAlpha;
uniform sampler2D uTexture;

void main()
{
    finalColor =  texture(uTexture, vTextureCoord) * uAlpha;
}
`,
  Bn = `struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct AlphaUniforms {
  uAlpha:f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> alphaUniforms : AlphaUniforms;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>
  };

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);  
}

fn getSize() -> vec2<f32>
{
  return gfu.uGlobalFrame.zw;
}
  
@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>, 
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @builtin(position) position: vec4<f32>
) -> @location(0) vec4<f32> {
 
    var sample = textureSample(uTexture, uSampler, uv);
    
    return sample * alphaUniforms.uAlpha;
}`,
  Vn = class e extends lt {
    constructor(t) {
      t = {
        ...e.defaultOptions,
        ...t
      };
      let n = a.from({
          vertex: {
            source: Bn,
            entryPoint: `mainVertex`
          },
          fragment: {
            source: Bn,
            entryPoint: `mainFragment`
          }
        }),
        o = r.from({
          vertex: Ft,
          fragment: zn,
          name: `alpha-filter`
        }),
        {
          alpha: s,
          ...c
        } = t,
        l = new i({
          uAlpha: {
            value: s,
            type: `f32`
          }
        });
      super({
        ...c,
        gpuProgram: n,
        glProgram: o,
        resources: {
          alphaUniforms: l
        }
      })
    }
    get alpha() {
      return this.resources.alphaUniforms.uniforms.uAlpha
    }
    set alpha(e) {
      this.resources.alphaUniforms.uniforms.uAlpha = e
    }
  };
Vn.defaultOptions = {
  alpha: 1
};
var Hn = Vn,
  D = 40,
  Un = 4,
  Wn = 96,
  Gn = 16765503,
  Kn = 16777215,
  qn = 8255999,
  Jn = [`Oxanium`, `system-ui`, `sans-serif`],
  Yn = class {
    tira = new C;
    piso = new C;
    tactil = !1;
    fondo = new E;
    retratos = [];
    cartel = new It({
      text: ``,
      style: {
        fontFamily: Jn,
        fontWeight: `800`,
        fontSize: 10,
        fill: 16777215,
        stroke: {
          color: 0,
          width: 3
        }
      }
    });
    zona = new E;
    marca = new E;
    t = 0;
    ultimaZona = ``;
    constructor() {
      this.tira.addChild(this.fondo, this.cartel), this.tira.zIndex = 1e5, this.piso.addChild(this.zona, this.marca), this.hide()
    }
    hide() {
      this.tira.visible = !1, this.piso.visible = !1
    }
    draw(e, t) {
      this.t += t, this.espejo = e.espejo === !0 || e.jugador?.ladoId === 1, this.tira.visible = !this.tactil, this.piso.visible = !0, this.tactil || this.dibujarTira(e), this.dibujarPiso(e)
    }
    dibujarTira(e) {
      let t = e.jugador.equipo.length;
      for (; this.retratos.length < t;) this.retratos.push(this.nuevoRetrato());
      let n = t * D + (t - 1) * Un,
        r = _(e.entrenador.x, e.entrenador.z, e.camX),
        ancla = e.ancla || e.entrenador,
        ry = _(ancla.x, ancla.z, e.camX),
        margen = 6,
        pad = 4,
        anchoMin = 223,
        anchoFondo = Math.max(n + pad * 2, anchoMin),
        i = e.ladoDerecho || this.espejo ? Math.round(g.width - margen - anchoFondo + pad) : e.fijo ? margen + pad : Math.round(Math.min(g.width - anchoFondo + pad, Math.max(margen + pad, r.sx - n / 2))),
        a0 = Math.round(ry.sy - rn.alto * ry.scale - Wn - D),
        fondoTop = e.fijo ? this.yBarras() : Math.max(a0 - 22, margen),
        a = fondoTop + 22;
      this.fondo.clear(), this.fondo.rect(i - pad, fondoTop, anchoFondo, 72).fill({
        color: 723732,
        alpha: .55
      }), e.jugador.equipo.forEach((t, n) => {
        let r = this.retratos[n];
        if (!r) return;
        let s = this.espejo ? i + (e.jugador.equipo.length - 1 - n) * 44 : i + n * 44,
          c = e.actores[n],
          l = n === e.jugador.activo,
          u = l && c?.isAlive ? c.hp : t.hp,
          d = t.ko ? 0 : Math.max(0, Math.min(1, u / t.maxHp)),
          f = l ? Gn : n === e.marcado ? Kn : 3359829;
        r.caja.clear(), r.caja.rect(s, a, D, D).fill({
          color: t.ko ? 1710626 : 1581626
        }).stroke({
          color: f,
          width: l || n === e.marcado ? 2 : 1
        });
        let p = d > .5 ? 6086748 : d > .25 ? 15909198 : 14701133;
        if (r.caja.rect(s, a + D + 2, D, 4).fill({
            color: 0,
            alpha: .8
          }), d > 0 && r.caja.rect(s, a + D + 2, Math.max(1, Math.round(D * d)), 4).fill(p), c) {
          r.sprite.texture = c.currentTexture;
          let e = c.currentTexture,
            t = Math.max(1, Math.floor(Math.min(D / Math.max(1, e.width), D / Math.max(1, e.height))));
          r.sprite.scale.set(t), r.sprite.position.set(s + D / 2, a + D / 2 + 2)
        } else r.sprite.texture = o.EMPTY;
        r.sprite.tint = t.ko ? 5592416 : 16777215, r.sprite.alpha = t.ko ? .55 : 1, r.mascara.clear(), r.mascara.rect(s + 1, a + 1, 38, 38).fill(16777215), r.numero.text = `${n+1}`, r.numero.position.set(s + 2, a + 2), r.caja.visible = r.sprite.visible = r.numero.visible = !0
      });
      for (let e = t; e < this.retratos.length; e++) {
        let t = this.retratos[e];
        t && (t.caja.visible = t.sprite.visible = t.numero.visible = !1)
      }
      let s = un().tira,
        c = e.eligeEn === null ? e.espera > 0 ? s.cambioEn(S(e.espera)) : s.elegir($t(Lt(t), `–`)) : s.eligeOtro(S(e.eligeEn));
      this.cartel.text = c.toUpperCase(), this.cartel.position.set(i, a - 21), this.cartel.style.fill = e.espera > 0 && e.eligeEn === null ? 16747136 : 15263984
    }
    yBarras() {
      if (this.yCache && this.t - this.ultY < 1) return this.yCache;
      this.ultY = this.t;
      let y = 170;
      try {
        let h = document.querySelector(`.hud-a`);
        if (h) {
          let hr = h.getBoundingClientRect(),
            k = hr.width / g.width,
            m = 0;
          h.querySelectorAll(`.lado`).forEach(l => {
            m = Math.max(m, (l.getBoundingClientRect().bottom - hr.top) / k)
          }), m > 40 && m < 260 && (y = Math.round(m))
        }
      } catch {}
      return this.yCache = y
    }
    dibujarPiso(e) {
      let t = tn(e.jugador.ladoId),
        n = `${e.jugador.ladoId}|${Math.round(e.camX)}`;
      n !== this.ultimaZona && (this.ultimaZona = n, Xn(this.zona, t, e.camX)), this.marca.visible = !this.tactil;
      let r = {
          x: Math.min(t.xMax, Math.max(t.xMin, e.caida.x)),
          z: Math.min(t.zMax, Math.max(t.zMin, e.caida.z))
        },
        i = _(r.x, r.z, e.camX),
        a = 1 + .08 * Math.sin(this.t * 9),
        o = 16 * i.scale * a;
      this.marca.clear(), this.marca.ellipse(i.sx, i.sy, o, o * .5).stroke({
        color: 16777215,
        width: 2,
        alpha: .95
      }), this.marca.ellipse(i.sx, i.sy, o * .35, o * .17).fill({
        color: 16732240,
        alpha: .9
      }), this.marca.moveTo(i.sx - o * 1.3, i.sy).lineTo(i.sx - o * .7, i.sy).moveTo(i.sx + o * .7, i.sy).lineTo(i.sx + o * 1.3, i.sy).stroke({
        color: 16777215,
        width: 1.5,
        alpha: .8
      })
    }
    nuevoRetrato() {
      let e = new E,
        t = new w;
      t.anchor.set(.5, .5);
      let n = new E;
      t.mask = n;
      let r = new It({
        text: ``,
        style: {
          fontFamily: Jn,
          fontWeight: `800`,
          fontSize: 10,
          fill: 16765503,
          stroke: {
            color: 0,
            width: 3
          }
        }
      });
      return this.tira.addChild(e, t, n, r), {
        caja: e,
        sprite: t,
        mascara: n,
        numero: r
      }
    }
    destroy() {
      this.tira.destroy({
        children: !0
      }), this.piso.destroy({
        children: !0
      })
    }
  };

function Xn(e, t, n) {
  let r = [_(t.xMin, t.zMin, n), _(t.xMax, t.zMin, n), _(t.xMax, t.zMax, n), _(t.xMin, t.zMax, n)];
  e.clear(), e.poly(r.flatMap(e => [e.sx, e.sy])).fill({
    color: qn,
    alpha: .08
  }).stroke({
    color: qn,
    width: 2,
    alpha: .7
  })
}

function Zn(e, t = ce.modo) {
  return e === `ambos` || e === `propio` ? e : t
}

function Qn(e) {
  return Math.max(0, e - g.width / (2 * se.nearScale))
}
var $n = Qn(oe.halfWidth);

function er(e, t = $n) {
  return Math.min(t, Math.max(-t, e))
}

function tr(e, t, n, r = $n, i = ce.margenPropio) {
  if (e === `propio` || !n) return er(t.x, r);
  let a = Math.max(0, (g.width / 2 - i) / v(t.z)),
    o = (t.x + n.x) / 2;
  return er(Math.min(t.x + a, Math.max(t.x - a, o)), r)
}

function nr(e, t, n, r = le.cameraLerp) {
  return e + (t - e) * (1 - (1 - r) ** n)
}
var rr = {
  sigue: .45,
  desvanece: .15,
  margen: 4
};

function ir(e, t, n) {
  return t === `quieto` ? Math.max(0, e - n) : rr.sigue
}

function ar(e) {
  return Math.min(1, Math.max(0, e / rr.desvanece))
}

function or(e, t, n = g, r = rr.margen) {
  if (e.x >= 0 && e.x <= n.width) return null;
  let i = e.x < 0 ? -1 : 1,
    a = i < 0 ? r + t.ancho / 2 : n.width - r - t.ancho / 2,
    o = Math.min(n.height - r, Math.max(r + t.alto, e.y));
  return {
    x: Math.round(a),
    y: Math.round(o),
    lado: i
  }
}
var sr = 4,
  cr = .75,
  lr = 2,
  ur = class {
    container = new C;
    marco = new E;
    sprite = new w;
    resta = 0;
    claveMarco = ``;
    constructor() {
      this.container.label = `retrato-entrenador`, this.container.visible = !1, this.container.addChild(this.marco, this.sprite)
    }
    draw(e, t, n, r) {
      if (!e) {
        this.hide();
        return
      }
      let i = e.vista();
      this.resta = ir(this.resta, i.pose, r);
      let a = i.escala * n,
        o = Math.round(i.altura * a) + 8,
        s = Math.round(i.altura * cr * a) + 8,
        c = this.resta > 0 ? or({
          x: t.x + i.pie.x * n,
          y: t.y + i.pie.y * n
        }, {
          ancho: s,
          alto: o
        }) : null;
      c ? (this.dibujarMarco(c, s, o), this.sprite.texture = i.textura, this.sprite.anchor.set(i.ancla.x, i.ancla.y), this.sprite.scale.set(i.mira * a, a), this.sprite.position.set(c.x, c.y - sr), this.container.alpha = ar(this.resta), this.container.visible = !0) : this.container.visible = !1
    }
    hide() {
      this.resta = 0, this.container.visible = !1
    }
    dibujarMarco(e, t, n) {
      let r = Math.round(e.x - t / 2),
        i = e.y - n,
        a = `${r},${i},${t},${n}`;
      if (a === this.claveMarco) return;
      this.claveMarco = a;
      let o = this.marco.clear();
      o.rect(r, i, t, n).fill({
        color: 16777215,
        alpha: .5
      }), o.rect(r + lr, i + lr, t - 4, n - 4).fill({
        color: 725024,
        alpha: .6
      });
      let s = e.lado > 0 ? r + t - lr - 2 : r + lr + 2,
        c = i + Math.round(n * .3);
      for (let t = 0; t < 4; t++) {
        let n = 2 + 4 * t,
          r = s - e.lado * (t + 1) * 2 - (e.lado > 0 ? 0 : 2);
        o.rect(r, c - n / 2, 2, n).fill({
          color: 16777215,
          alpha: .9
        })
      }
    }
  };

function dr(e, t) {
  // EV and nature of the team member (nature-data.js): before the reinforcement and the starting HP, because the HP EV
  // change the max HP
  window.__PR_NATURALEZAS?.aplicarACombatiente(e, t);
  t.refuerzo && e.reforzar(t.refuerzo.ps, t.refuerzo.dano, t.refuerzo.curas), t.hp !== void 0 && (e.hp = Math.max(1, Math.min(e.maxHp, Math.round(e.maxHp * t.hp)))), nt(e, t, e.data.dex)
}
var fr = `arena.skinDelBot`,
  pr = `azul`;

function mr(e, t, n = Math.random) {
  let r = c[e],
    i = r.filter(e => e !== t),
    a = i.length > 0 ? i : r;
  return a[Math.min(a.length - 1, Math.floor(n() * a.length))] ?? pr
}

function hr() {
  try {
    return window.localStorage
  } catch {
    return
  }
}

function gr(e, t = hr(), n = Math.random) {
  let r = null;
  try {
    r = t?.getItem(fr) ?? null
  } catch {}
  let i = mr(e, r, n);
  try {
    t?.setItem(fr, i)
  } catch {}
  return i
}
var _r = {
  tipo: `nada`
};

function vr(e, t) {
  let n = e.equipo[t];
  return !!n && !n.ko && t !== e.activo
}

function yr(e, t) {
  if (t !== null) return vr(e, t) ? t : nn(e, t, 1);
  let n = e.anterior;
  if (n !== null && vr(e, n)) return n;
  let r = e.equipo.findIndex((t, n) => vr(e, n));
  return r >= 0 ? r : null
}
var br = class {
  marcado = null;
  recienElegido = null;
  eleccion = null;
  tabDesde = null;
  eligio = !1;
  abierta(e) {
    return e.tabApretado || e.tiraForzada
  }
  elegido(e) {
    return yr(e, this.eleccion)
  }
  reiniciar() {
    this.marcado = null, this.recienElegido = null, this.eleccion = null, this.tabDesde = null, this.eligio = !1
  }
  paso(e, t) {
    if (this.eleccion !== null && (this.eleccion = yr(t, this.eleccion)), this.recienElegido = null, e.elegir !== 0) {
      let n = this.elegido(t);
      n !== null && (this.eleccion = nn(t, n, Math.sign(e.elegir))), this.recienElegido = this.elegido(t)
    }
    e.tabRecienApretado && (this.tabDesde = e.ahora, this.eligio = !1, this.marcado = this.elegido(t));
    let n = _r;
    if (this.abierta(e) && (e.rueda !== 0 && (this.recienElegido = this.marcado = nn(t, this.marcado, -Math.sign(e.rueda))), e.digito !== null && vr(t, e.digito) ? n = {
        tipo: `lanzar`,
        slot: e.digito
      } : e.click && this.marcado !== null && vr(t, this.marcado) && (n = {
        tipo: `lanzar`,
        slot: this.marcado
      }), n.tipo === `lanzar` && (this.eligio = !0)), e.tabSoltado) {
      let r = this.tabDesde !== null && !this.eligio && e.ahora - this.tabDesde < ln.toque;
      this.tabDesde = null, this.marcado = null, r && n.tipo === `nada` && (n = {
        tipo: `rapido`,
        slot: this.elegido(t)
      })
    }
    return n
  }
};

function xr(e, t, n) {
  let r = un().sinCambio;
  return e.cambiando ? r.yaCambia : n !== null && !t.equipo[n] ? r.nadieAhi : n !== null && t.equipo[n]?.ko ? r.estaKo : n !== null && n === t.activo ? r.yaEnArena : e.espera > 0 ? e.enCombate ? r.enCombate(S(e.espera)) : r.cambioEn(S(e.espera)) : n === null ? r.nadieParaCambiar : r.terminaElMovimiento
}

function Sr(e, t, n) {
  return n === null || e.cambiando || e.espera > 0 || !t.equipo[n] || t.equipo[n]?.ko === !0 || n === t.activo
}

function Cr(e, t, n) {
  e.scale.set(t), t === 1 ? e.position.set(0, 0) : e.position.set(Math.round(g.width / 2 - n.x * t), Math.round(g.height / 2 - n.y * t))
}

function wr(e) {
  let t = window.devicePixelRatio || 1,
    n = ye();
  return Ce(we(), n), e.renderer.resize(g.width, g.height, n.fisica), e.canvas.style.width = `${Math.round(g.width*n.css*t)/t}px`, e.canvas.style.height = `${Math.round(g.height*n.css*t)/t}px`, e.canvas.style.imageRendering = n.entera ? `pixelated` : `auto`, n.css
}

function Tr(e, t) {
  return e === t || !e.isInvisible ? e.hp : at(e)?.shownHp ?? e.hp
}
var O = `local`;
async function Er(e, t) {
  let n = await Promise.allSettled(t),
    r = n.find(e => e.status === `rejected`),
    i = n.flatMap(e => e.status === `fulfilled` ? [e.value] : []);
  if (!r) return i;
  for (let t of i) e.descartar(t);
  throw e.flush(), r.reason
}
async function Dr(e, t, n, r, i, a, o, s = {}) {
  let {
    localEsBot: c = !1,
    retenerBot: l = !1,
    historia: d,
    humanos: H = null,
    skinBot: SB = null
  } = s, hu = id => !!H && H.indexOf(id) >= 0, eh = x => {
    let k = x - i.length;
    if (k < a.length) return hu(`bot`);
    k -= a.length;
    for (let q = 0; q < PX.length; q++) {
      if (k < PX[q].equipo.length) return hu(`bot${q+2}`);
      k -= PX[q].equipo.length
    }
    for (let q = 0; q < PL.length; q++) {
      if (k < PL[q].equipo.length) return hu(`aliado${q+2}`);
      k -= PL[q].equipo.length
    }
    return !1
  }, f = async (t, x) => {
    // A bare species has no EV or nature: it is logged (nature-data.js) and fights with 0 EV and a neutral nature
    if (typeof t == `string`) {
      let n = await e.crearActor(t);
      return window.__PR_NATURALEZAS?.aplicarACombatiente(n, { key: t }), n
    }
    let n = await e.crearActor(t.key, t.movimientos, t.nivel, t.shiny);
    return dr(n, t), await window.__PR_MEGA_COMBATE?.alCrear(e, n, t, x < i.length || eh(x)), n
  }, PX = d?.extra ?? [], PL = d?.aliados ?? [], p = await Er(e, [...i, ...a, ...PX.flatMap(e => e.equipo), ...PL.flatMap(e => e.equipo)].map(f)), m = p.slice(0, i.length), ee = p.slice(i.length, i.length + a.length), PA = [], PB = [];
  // Ditto & co.: the forms they could copy, with their own shine, are loaded before the battle starts
  await window.__PR_PASIVAS_COMBATE?.precargarCopias?.(p);
  {
    let e = i.length + a.length;
    for (let t of PX) PA.push(p.slice(e, e + t.equipo.length)), e += t.equipo.length;
    for (let t of PL) PB.push(p.slice(e, e + t.equipo.length)), e += t.equipo.length
  }
  if (r) {
    let t = [...r.lados.keys()].flatMap(e => r.actoresDe(e));
    r.destroy();
    for (let n of t) e.descartar(n)
  }
  n.splice(0);
  let te = d ? {
    nivel: d.perfil,
    skin: d.skin,
    sinEntrenador: d.sinEntrenador
  } : {
    nivel: o,
    skin: SB ?? gr(xe(u(t)))
  };
  return new gt(t, n, [{
    id: O,
    ladoId: 0,
    local: H ? !c && hu(O) : !c,
    actores: m,
    nivel: c || H && !hu(O) ? o : void 0,
    skin: d?.skinLocal ?? `rojo`
  }, {
    id: `bot`,
    ladoId: 1,
    local: hu(`bot`),
    actores: ee,
    ...te
  }, ...PX.map((e, t) => ({
    id: `bot${t+2}`,
    ladoId: 1,
    local: hu(`bot${t+2}`),
    actores: PA[t],
    nivel: e.perfil,
    skin: e.skin
  })), ...PL.map((e, t) => ({
    id: `aliado${t+2}`,
    ladoId: 0,
    local: hu(`aliado${t+2}`),
    actores: PB[t],
    nivel: e.perfil,
    skin: e.skin
  }))], d?.semilla, l ? [`bot`] : void 0)
}

function Or(e, t, n) {
  return xr({
    espera: e.esperaDeCambio(t.id),
    cambiando: !!e.cambioDe(t.id),
    enCombate: e.enCombate(t.id)
  }, t, n)
}
var kr = 8,
  Ar = class {
    cola = [];
    renderer;
    constructor(e) {
      this.renderer = e
    }
    pedir(e) {
      this.cola.push(e)
    }
    get pendientes() {
      return this.cola.length
    }
    subirUna() {
      for (let e = this.cola.shift(); e; e = this.cola.shift())
        if (!e.destroyed) {
          this.renderer.texture.initSource(e);
          return
        }
    }
    async subirTodas(e, t, n = () => !0) {
      let r = performance.now() + t;
      for (; this.cola.length > 0 && performance.now() < r && n();) {
        let t = performance.now();
        do this.subirUna(); while (this.cola.length > 0 && performance.now() - t < kr);
        await e()
      }
    }
  },
  jr = {
    suelta: [170, 300],
    alPie: [70, 140],
    rama: [40, 80]
  };

function Mr(e, t) {
  return Math.abs(t.x) > e.halfWidth - 4 || t.z < 4 || t.z > e.depth - 4 || ee(e, t) || m(e, t) < 1 || te(e, t) !== null || ae(e, t, 2) ? !1 : e.obstaculos.every(e => e.tipo !== `hoyo`) || ie({
    ...e,
    obstaculos: e.obstaculos.filter(e => e.tipo === `hoyo`)
  }, t, 2)
}

function Nr(e, t) {
  let n = [];
  for (let r of t) {
    if (!Mr(e, r)) break;
    n.push(r)
  }
  return n
}

function Pr(e, [t, n]) {
  return t + e() * (n - t)
}

function Fr(e, t, n, r, i) {
  let a = Nr(e, In(n, r, i, t, n, i * 1.5));
  if (a.length < 3) return [];
  let o = [a];
  if (t() < .5) {
    let n = a[1 + Math.floor(t() * (a.length - 2))],
      i = t() < .5 ? -1 : 1,
      s = Pr(t, jr.rama),
      c = Nr(e, In(n, r + i * (.6 + t() * .5), s, t, n, s * 1.5));
    c.length >= 3 && o.push(c)
  }
  return o
}

function Ir(e, t) {
  let {
    semilla: n,
    sueltas: r,
    alPie: i
  } = t.fisuras, a = st(n), o = [];
  for (let t = 0, n = 0; t < r && n < r * 30; n++) {
    let n = {
      x: (a() - .5) * 2 * (e.halfWidth - 40),
      z: 30 + a() * (e.depth - 60)
    };
    if (!Mr(e, n) || !ie(e, n, 4)) continue;
    let r = Fr(e, a, n, a() * Math.PI * 2, Pr(a, jr.suelta));
    r.length !== 0 && (o.push(...r), t++)
  }
  for (let n of t.muros) {
    let t = e.obstaculos[n.obstaculo];
    if (!t) continue;
    let r = h(t.forma),
      s = St(t.forma);
    for (let t = 0; t < i; t++) {
      let t = -Math.PI / 2 + (a() - .5) * Math.PI * 1.4,
        n = (s.xMax - s.xMin) / 2 + 1,
        i = (s.zMax - s.zMin) / 2 + 1,
        c = {
          x: r.x + Math.cos(t) * n,
          z: r.z + Math.sin(t) * i
        };
      o.push(...Fr(e, a, c, t + (a() - .5) * .4, Pr(a, jr.alPie)))
    }
  }
  return o
}
async function Lr(e, t) {
  if (e.pisoDeEstadio) return {
    piezas: {},
    texturas: {}
  };
  if (!e.porCodigo) return Rr(e);
  let n = await Dn(t, e),
    r = e.porCodigo.imagenes ?? [];
  if (r.length === 0) return n;
  let i = await Rr(e, r);
  return {
    piezas: {
      ...n.piezas,
      ...i.piezas
    },
    texturas: {
      ...n.texturas,
      ...i.texturas
    }
  }
}
async function Rr(e, t) {
  let n = e.carpeta,
    r = arenaLayers(n);
  let i = t ? Object.fromEntries(t.map(e => {
      let t = r[e];
      if (!t) throw Error(window.PR_CONSOLA.texto(`capasSinPieza`, [n, e]));
      return [e, t]
    })) : r,
    a = Object.keys(i),
    o = await Promise.all(a.map(e => xt.load(arenaImage(n, e)))),
    s = {};
  return a.forEach((e, t) => {
    let r = o[t];
    if (!r) throw Error(window.PR_CONSOLA.texto(`noImagen`, [e, n]));
    r.source.scaleMode = `nearest`, s[e] = r
  }), {
    piezas: i,
    texturas: s
  }
}

function k(e, t) {
  let n = e.texturas[t];
  if (!n) throw Error(window.PR_CONSOLA.texto(`faltaPieza`, [t]));
  return n
}

function zr(e, n) {
  let r = k(e, n),
    i = e.piezas[n],
    a = i?.cuadros ?? 1,
    s = i?.anchoCuadro ?? r.width / a;
  return Array.from({
    length: a
  }, (e, n) => new o({
    source: r.source,
    frame: new t(n * s, 0, s, r.height)
  }))
}
var A = {
    vida: 1.3,
    radio: [4, 15],
    color: 5215172,
    cadaQuieto: 1.6,
    cadaBoya: 1.8
  },
  j = {
    vida: .8,
    cada: .03,
    ancho: 9,
    apertura: 24,
    minVelocidad: 20,
    nadador: .7,
    bloque: 2.5,
    tonos: [15399167, 10475248, 5215172]
  },
  Br = .38,
  Vr = {
    sumergido: .25,
    anchoCollar: 1.15,
    puntos: 14,
    titila: 5
  },
  Hr = class {
    mapa;
    world;
    trazo = new E;
    aros = new Map;
    ondas = [];
    rastros = new WeakMap;
    boyas;
    reloj = 0;
    constructor(e, t, n) {
      this.mapa = e, this.world = n, t.addChild(this.trazo), this.boyas = e.obstaculos.filter(e => e.tipo === `muro`).map((e, t) => ({
        en: h(e.forma),
        t: t * .7
      }))
    }
    update(e, t, n) {
      for (let e of this.boyas) e.t -= t, e.t <= 0 && (e.t += A.cadaBoya, this.ondas.push({
        en: e.en,
        escala: 1,
        alza: 0,
        t: 0
      }));
      this.trazo.clear();
      let r = new Set;
      // A Substitute doll is not in the actor list: it gets its float ring too (without it, it gave the trick away).
      // A body nobody sees (alpha 0, e.g. the real one behind a Substitute for the rival) gets no ring or wake.
      for (let i of [...n, ...n.map(a => a.__senuelo).filter(a => a && !a.isRetired)]) {
        if (!i.isAlive || !i.container.visible || i.container.alpha <= 0) continue;
        r.add(i);
        // Dynamax / Gigamax swim instead of using the float ring (visual only; speed keeps the base rule)
        let n = de(this.mapa, i),
          dina = !!i.__dinamax && n !== `vuela`,
          aro = n === `flotador` && !dina;
        i.sumergir(dina || n === `nadador` ? Vr.sumergido : 0), n === `vuela` ? (this.rastros.delete(i), this.esconderAro(i)) : (this.seguirRastro(i, aro ? 1 : j.nadador, e, t), aro ? this.dibujarAro(i) : this.dibujarCollar(i))
      }
      this.reloj += t;
      for (let [e, t] of this.aros) r.has(e) || (Ur(t), this.aros.delete(e));
      this.dibujarOndas(e, t)
    }
    seguirRastro(e, t, n, r) {
      let i = this.rastros.get(e) ?? {
        nodos: [],
        reloj: 0,
        ondaT: Math.random() * A.cadaQuieto,
        antes: {
          x: e.x,
          z: e.z
        }
      };
      this.rastros.set(e, i);
      let a = e.x - i.antes.x,
        o = e.z - i.antes.z,
        s = Math.hypot(a, o);
      i.antes = {
        x: e.x,
        z: e.z
      };
      let c = e.estado === `suelo` && e.altura <= 0,
        l = c && s / Math.max(r, .001) > j.minVelocidad,
        u = e.bajoElAgua ? e.lineaDeFlotacion * e.sizeFactor : 0;
      l ? (i.reloj -= r, i.reloj <= 0 && (i.reloj += j.cada, i.nodos.push({
        x: e.x,
        z: e.z,
        px: -o / s,
        pz: a / s,
        escala: t * e.sizeFactor,
        alza: u,
        t: 0
      })), this.dibujarProa(e, a / s, o / s, t * e.sizeFactor, u, n)) : (i.reloj = 0, i.ondaT -= r, i.ondaT <= 0 && c && (i.ondaT = A.cadaQuieto, this.ondas.push({
        en: {
          x: e.x,
          z: e.z
        },
        escala: t * e.sizeFactor,
        alza: u,
        t: 0
      })));
      for (let e = i.nodos.length - 1; e >= 0; e--) {
        let t = i.nodos[e];
        if (t.t += r, t.t >= j.vida) {
          i.nodos.splice(e, 1);
          continue
        }
        let a = t.t / j.vida,
          o = (j.ancho + j.apertura * a) * t.escala,
          s = j.tonos[a < .3 ? 0 : a < .65 ? 1 : 2],
          c = v(t.z),
          l = Math.max(1, Math.round((j.bloque - a * 2) * c * t.escala)),
          u = t.alza * c;
        if (this.bloque(t.x + t.px * o, t.z + t.pz * o, l, s, n, u), this.bloque(t.x - t.px * o, t.z - t.pz * o, l, s, n, u), a < .4) {
          let e = o - 3 * t.escala;
          this.bloque(t.x + t.px * e, t.z + t.pz * e, l, j.tonos[1], n, u), this.bloque(t.x - t.px * e, t.z - t.pz * e, l, j.tonos[1], n, u)
        }
      }
    }
    dibujarProa(e, t, n, r, i, a) {
      let o = v(e.z) * r,
        s = Math.max(1, Math.round(j.bloque * o)),
        c = y.bodyRadius * .85 * r,
        l = -n,
        u = t,
        d = i * v(e.z);
      for (let i of [-1, 0, 1]) this.bloque(e.x + t * c + l * i * 3 * r, e.z + n * c + u * i * 3 * r, s, j.tonos[i === 0 ? 0 : 1], a, d);
      let f = j.ancho * r;
      for (let r of [-1, 1]) this.bloque(e.x + l * r * f - t * 2, e.z + u * r * f - n * 2, s, j.tonos[1], a, d)
    }
    bloque(e, t, n, r, i, a = 0) {
      let o = _(e, t, i);
      this.trazo.rect(Math.round(o.sx - n / 2), Math.round(o.sy - a - n / 2), n, n).fill(r)
    }
    dibujarOndas(e, t) {
      let n = this.trazo;
      for (let r = this.ondas.length - 1; r >= 0; r--) {
        let i = this.ondas[r];
        if (i.t += t, i.t >= A.vida) {
          this.ondas.splice(r, 1);
          continue
        }
        let a = i.t / A.vida,
          o = _(i.en.x, i.en.z, e),
          s = v(i.en.z),
          c = (A.radio[0] + (A.radio[1] - A.radio[0]) * Math.sqrt(a)) * s * i.escala;
        n.ellipse(o.sx, o.sy - i.alza * s, c, c * Br).stroke({
          width: 1,
          color: A.color,
          alpha: .6 * (1 - a)
        })
      }
    }
    aroDe(e) {
      let t = this.aros.get(e);
      if (t) return t;
      let n = On(Tn(e.data.sombraPx?.[0] ?? 10 + e.data.sombra * 6)),
        r = {
          atras: new E,
          adelante: new E,
          flotadorAtras: new w(n.atras),
          flotadorAdelante: new w(n.adelante)
        };
      return r.flotadorAtras.anchor.set(n.centro.x / n.atras.width, 1), r.flotadorAdelante.anchor.set(n.centro.x / n.adelante.width, 0), this.world.addChild(r.atras, r.adelante, r.flotadorAtras, r.flotadorAdelante), this.aros.set(e, r), r
    }
    esconderAro(e) {
      let t = this.aros.get(e);
      t && (t.atras.visible = t.adelante.visible = t.flotadorAtras.visible = t.flotadorAdelante.visible = !1)
    }
    dibujarCollar(e) {
      let t = this.aroDe(e);
      t.flotadorAtras.visible = t.flotadorAdelante.visible = !1;
      let n = e.bajoElAgua;
      if (t.atras.visible = t.adelante.visible = n, !n) return;
      let r = e.feetScreenPoint,
        i = e.depthScale,
        a = (e.data.sombraPx?.[0] ?? 10 + e.data.sombra * 6) * Vr.anchoCollar / 2 * i,
        o = Math.max(1, a * Br * .6),
        s = r.y - e.lineaDeFlotacion * i,
        c = Math.max(1, Math.round(i * 1.5)),
        l = Math.floor(this.reloj * Vr.titila);
      t.atras.alpha = t.adelante.alpha = e.container.alpha;
      t.atras.zIndex = e.container.zIndex - 4e-4, t.adelante.zIndex = e.container.zIndex + 4e-4, t.atras.clear(), t.adelante.clear();
      for (let e = 0; e < Vr.puntos; e++) {
        let n = e / Vr.puntos * Math.PI * 2,
          i = Math.sin(n) * o,
          u = i >= 0 ? t.adelante : t.atras,
          d = (e + l) % 3 == 0 ? j.tonos[0] : j.tonos[1];
        u.rect(Math.round(r.x + Math.cos(n) * a - c / 2), Math.round(s + i - c / 2), c, c).fill(d)
      }
    }
    dibujarAro(e) {
      let t = this.aroDe(e);
      t.atras.visible = t.adelante.visible = !1;
      let n = e.estado === `suelo` && e.altura <= 2;
      if (t.flotadorAtras.visible = t.flotadorAdelante.visible = n, !n) return;
      let r = e.feetScreenPoint,
        i = e.depthScale;
      t.flotadorAtras.alpha = t.flotadorAdelante.alpha = e.container.alpha;
      t.flotadorAtras.zIndex = e.container.zIndex - 4e-4, t.flotadorAdelante.zIndex = e.container.zIndex + 4e-4;
      for (let e of [t.flotadorAtras, t.flotadorAdelante]) e.scale.set(i), e.position.set(r.x, Math.round(r.y - i))
    }
    destroy() {
      for (let e of this.aros.keys()) e.sumergir(0);
      for (let e of this.aros.values()) Ur(e);
      this.aros.clear()
    }
  };

function Ur(e) {
  for (let t of [e.atras, e.adelante, e.flotadorAtras, e.flotadorAdelante]) t.destroy()
}
var M = {
    arcos: 6,
    hueco: .35,
    vueltas: .18,
    ancho: 2,
    alpha: .75,
    puntos: 6
  },
  Wr = {
    relleno: .55,
    chispasPorSegundo: 40
  },
  Gr = class {
    baldosas = [];
    trazo = new E;
    mapa;
    fx;
    encima = new WeakMap;
    tiempo = 0;
    constructor(e, t, n) {
      this.mapa = e, this.fx = n;
      for (let t of e.obstaculos) {
        if (t.tipo !== `baldosa` || t.forma.forma !== `circulo`) continue;
        let e = t.par ?? 0;
        this.baldosas.push({
          x: t.forma.x,
          z: t.forma.z,
          radio: t.forma.radio,
          color: sn[e % sn.length] ?? 16777215,
          sentido: e % 2 == 0 ? 1 : -1,
          aviso: 0,
          chispas: 0
        })
      }
      this.trazo.blendMode = `add`, t.addChild(this.trazo)
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      for (let e of this.baldosas) e.aviso = 0;
      for (let e of n) this.medirAviso(e, t);
      let r = this.trazo;
      r.clear();
      for (let n of this.baldosas) this.dibujar(r, n, e), n.aviso > 0 && this.chispas(n, e, t)
    }
    medirAviso(e, t) {
      let n = e.isAlive && e.estado === `suelo` && e.altura <= 0,
        r = e.mapa.id === this.mapa.id,
        i = null,
        a = 0;
      if (r) {
        let t = e.avisoDeBaldosa;
        t && ({
          baldosa: i,
          progreso: a
        } = t)
      } else {
        let r = n ? te(this.mapa, e.pos) : null,
          o = this.encima.get(e),
          s = r && o?.baldosa === r ? o.t + t : 0;
        r ? this.encima.set(e, {
          baldosa: r,
          t: s
        }) : this.encima.delete(e), i = r, a = Math.min(1, s / y.baldosa.aviso)
      }
      let o = i?.forma;
      if (!o || o.forma !== `circulo`) return;
      let s = this.baldosas.find(e => e.x === o.x && e.z === o.z);
      s && (s.aviso = Math.max(s.aviso, a))
    }
    dibujar(e, t, n) {
      let r = t.radio + 1,
        i = this.tiempo * Math.PI * 2 * M.vueltas * t.sentido * (1 + t.aviso * 3),
        a = Math.PI * 2 / M.arcos;
      for (let o = 0; o < M.arcos; o++) {
        let s = [];
        for (let e = 0; e <= M.puntos; e++) {
          let c = i + o * a + e / M.puntos * a * (1 - M.hueco),
            l = _(t.x + Math.cos(c) * r, t.z + Math.sin(c) * r, n);
          s.push(l.sx, l.sy)
        }
        e.poly(s, !1).stroke({
          width: M.ancho,
          color: t.color,
          alpha: M.alpha + t.aviso * .25
        })
      }
      if (t.aviso <= 0) return;
      let o = _(t.x, t.z, n),
        s = v(t.z),
        c = t.radio * s * (.4 + .6 * t.aviso);
      e.ellipse(o.sx, o.sy, c, c * .36).fill({
        color: t.color,
        alpha: Wr.relleno * t.aviso
      })
    }
    chispas(e, t, n) {
      e.chispas += n * Wr.chispasPorSegundo * (.4 + e.aviso);
      let r = v(e.z),
        i = T();
      for (; e.chispas >= 1;) {
        --e.chispas;
        let n = Math.random() * Math.PI * 2,
          a = Math.sqrt(Math.random()) * e.radio,
          o = _(e.x + Math.cos(n) * a, e.z + Math.sin(n) * a, t);
        this.fx.particles.burst(1, () => ({
          texture: i.spark,
          x: o.sx,
          y: o.sy,
          vy: -(50 + Math.random() * 50) * r,
          life: .35,
          scaleFrom: .09 * r,
          scaleTo: .02 * r,
          alphaFrom: .9,
          alphaTo: 0,
          stretch: 2.5,
          faceVelocity: !0,
          tint: e.color,
          blend: `add`,
          depthScale: r
        }))
      }
    }
  },
  Kr = 42,
  qr = {
    color: 1711394,
    alpha: .9
  },
  Jr = {
    velocidad: 320,
    chispazos: .18,
    chispazoDura: .09,
    medio: 3.2,
    titila: .05
  },
  N = {
    cambia: .07,
    alcance: 16,
    alPiso: {
      cada: [1.4, 3.2],
      dura: .12
    }
  },
  Yr = class {
    postes = [];
    tramos = [];
    frente;
    fondo;
    perimetro;
    alto;
    tiempo = 0;
    pulso = 0;
    constructor(e, t, n) {
      let r = Xr(e.obstaculos.filter(e => e.tipo === `cerco` && e.forma.forma === `rect`)) / 2,
        i = e.halfWidth - r,
        a = [{
          x: -i,
          z: r
        }, {
          x: i,
          z: r
        }, {
          x: i,
          z: e.depth - r
        }, {
          x: -i,
          z: e.depth - r
        }],
        o = [];
      a.forEach((e, t) => {
        let n = a[(t + 1) % a.length],
          r = Math.max(1, Math.round(Math.hypot(n.x - e.x, n.z - e.z) / Kr));
        for (let t = 0; t < r; t++) o.push({
          x: e.x + (n.x - e.x) * t / r,
          z: e.z + (n.z - e.z) * t / r
        })
      }), this.alto = t.height;
      for (let e of o) {
        let r = new w(t);
        r.anchor.set(.5, 1), r.zIndex = -e.z, n.addChild(r), this.postes.push({
          en: e,
          sprite: r
        })
      }
      o.forEach((e, t) => {
        let i = (t + 1) % o.length,
          a = o[i],
          s = new E;
        s.zIndex = -Math.max(e.z, a.z) - .001, n.addChild(s), this.tramos.push({
          a: t,
          b: i,
          hilos: s,
          alFrente: e.z <= r + 1 && a.z <= r + 1,
          chispazo: 0
        })
      }), this.perimetro = 2 * (2 * i + (e.depth - 2 * r)), this.frente = new dn(n, 4, 844224), this.frente.setZ(-r + .002), this.fondo = new dn(n, 6, 844225), this.fondo.setZ(-e.depth)
    }
    update(e, t) {
      this.tiempo = (this.tiempo + t) % 3600;
      let n = cn.map(e => this.alto - e),
        r = this.postes.map(t => {
          let n = _(t.en.x, t.en.z, e),
            r = v(t.en.z);
          return t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(r), {
            x: n.sx,
            y: n.sy,
            s: r
          }
        });
      for (let e of this.tramos) {
        let t = r[e.a],
          i = r[e.b];
        if (t && i) {
          e.hilos.clear();
          for (let r of n) e.hilos.moveTo(t.x, t.y - r * t.s).lineTo(i.x, i.y - r * i.s);
          e.hilos.stroke({
            width: 1,
            color: qr.color,
            alpha: qr.alpha
          })
        }
      }
      this.dibujarCorriente(t, r, n[0] ?? 20)
    }
    dibujarCorriente(e, t, n) {
      this.pulso = (this.pulso + Jr.velocidad * e) % this.perimetro;
      let r = this.tramos.length,
        i = new Set([Math.floor(this.pulso / this.perimetro * r) % r, (r - 1 - Math.floor(this.pulso / this.perimetro * r) % r + r) % r]),
        a = Math.floor(this.tiempo / Jr.titila);
      this.frente.begin(a), this.fondo.begin(a), this.tramos.forEach((r, a) => {
        if (r.chispazo = Math.max(0, r.chispazo - e), Math.random() < Jr.chispazos * e && (r.chispazo = Jr.chispazoDura), !i.has(a) && r.chispazo <= 0) return;
        let o = t[r.a],
          s = t[r.b];
        if (!o || !s) return;
        let c = (o.s + s.s) / 2;
        (r.alFrente ? this.frente : this.fondo).drawNext({
          ax: o.x,
          ay: o.y - n * o.s,
          bx: s.x,
          by: s.y - n * s.s,
          half: Jr.medio * c,
          stroke: i.has(a) ? .95 : .7
        })
      })
    }
    destroy() {
      for (let e of this.postes) e.sprite.destroy();
      for (let e of this.tramos) e.hilos.destroy();
      this.frente.destroy(), this.fondo.destroy()
    }
  };

function Xr(e) {
  let t = e[0]?.forma;
  return t?.forma === `rect` ? Math.min(t.xMax - t.xMin, t.zMax - t.zMin) : 18
}
var Zr = class {
    bobinas = [];
    tiempo = 0;
    constructor(e, t) {
      e.forEach(({
        obstaculo: e,
        alto: n
      }, r) => {
        let i = new dn(t, 3, 45233 + r);
        i.setZ(Et(e.forma) + .002), this.bobinas.push({
          obstaculo: e,
          arcos: i,
          alto: n,
          rumbo: Math.random() * Math.PI * 2,
          cambio: 0,
          alPiso: 1 + Math.random() * 2
        })
      })
    }
    update(e, t) {
      this.tiempo = (this.tiempo + t) % 3600;
      for (let n of this.bobinas) {
        let r = Tt(n.obstaculo.forma),
          i = _(r.x, r.z, e),
          a = v(r.z),
          o = {
            x: i.sx,
            y: i.sy - (n.alto - 4) * a
          };
        n.cambio -= t, n.cambio <= 0 && (n.cambio = N.cambia, n.rumbo = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.6), n.alPiso -= t, n.arcos.begin(Math.floor(this.tiempo / N.cambia));
        let s = N.alcance * a * (.6 + Math.random() * .4);
        if (n.arcos.drawNext({
            ax: o.x,
            ay: o.y,
            bx: o.x + Math.cos(n.rumbo) * s,
            by: o.y + Math.sin(n.rumbo) * s * .7,
            half: 2.4 * a,
            stroke: .85
          }), n.alPiso < 0) {
          let e = Math.sin(n.rumbo * 7) < 0 ? -1 : 1;
          n.arcos.drawNext({
            ax: o.x,
            ay: o.y,
            bx: i.sx + e * 22 * a,
            by: i.sy + 4 * a,
            half: 3 * a,
            stroke: 1
          }), n.alPiso < -N.alPiso.dura && (n.alPiso = N.alPiso.cada[0] + Math.random() * (N.alPiso.cada[1] - N.alPiso.cada[0]))
        }
      }
    }
    destroy() {
      for (let e of this.bobinas) e.arcos.destroy()
    }
  },
  Qr = 12;

function $r(e, t, n) {
  let [r, i, a, o] = e, s = r.x + (i.x - r.x) * t, c = r.z + (i.z - r.z) * t, l = o.x + (a.x - o.x) * t, u = o.z + (a.z - o.z) * t;
  return {
    x: s + (l - s) * n,
    z: c + (u - c) * n
  }
}
var P = class {
  mesh;
  puntos = [];
  posiciones;
  uvBase;
  constructor(e, t, n) {
    let r = [],
      i = [];
    for (let e of t) {
      let [t, n, , a] = e.mundo, o = Math.max(1, Math.ceil(Math.hypot(n.x - t.x, n.z - t.z) / Qr)), s = Math.max(1, Math.ceil(Math.hypot(a.x - t.x, a.z - t.z) / Qr)), c = this.puntos.length;
      for (let t = 0; t <= s; t++)
        for (let n = 0; n <= o; n++) {
          this.puntos.push($r(e.mundo, n / o, t / s));
          let i = $r(e.uv, n / o, t / s);
          r.push(i.x, i.z)
        }
      for (let e = 0; e < s; e++)
        for (let t = 0; t < o; t++) {
          let n = c + e * (o + 1) + t,
            r = n + 1,
            a = n + o + 2,
            s = n + o + 1;
          i.push(n, r, a, n, a, s)
        }
    }
    this.posiciones = new Float32Array(this.puntos.length * 2), this.uvBase = new Float32Array(r);
    let a = new kt({
      positions: this.posiciones,
      uvs: new Float32Array(r),
      indices: new Uint32Array(i)
    });
    this.mesh = n ? new Mt({
      geometry: a,
      shader: n,
      texture: e
    }) : new Mt({
      geometry: a,
      texture: e
    })
  }
  update(e, t = 0, n = 0) {
    let r = this.posiciones;
    this.puntos.forEach((i, a) => {
      let o = _(i.x + t, i.z + n, e);
      r[a * 2] = o.sx, r[a * 2 + 1] = o.sy
    }), this.mesh.geometry.positions = r
  }
  correrUv(e, t) {
    let n = this.mesh.geometry.uvs;
    for (let r = 0; r < this.uvBase.length; r += 2) n[r] = (this.uvBase[r] ?? 0) + e, n[r + 1] = (this.uvBase[r + 1] ?? 0) + t;
    this.mesh.geometry.uvs = n
  }
};

function F(e, t, n, r) {
  return {
    mundo: [{
      x: e,
      z: n
    }, {
      x: t,
      z: n
    }, {
      x: t,
      z: r
    }, {
      x: e,
      z: r
    }],
    uv: [{
      x: 0,
      z: 1
    }, {
      x: 1,
      z: 1
    }, {
      x: 1,
      z: 0
    }, {
      x: 0,
      z: 0
    }]
  }
}

function I(e, t, n, r) {
  let i = [];
  for (let a = t; a < n - 1e-6; a += r) {
    let t = Math.min(n, a + r);
    i.push(ei(e, a, t, 0, (t - a) / r))
  }
  return i
}

function ei(e, t, n, r, i) {
  if (e.a === `x`) {
    let a = e.eje + e.filaEje,
      o = a - e.altoTex;
    return {
      mundo: [{
        x: t,
        z: o
      }, {
        x: n,
        z: o
      }, {
        x: n,
        z: a
      }, {
        x: t,
        z: a
      }],
      uv: [{
        x: r,
        z: 1
      }, {
        x: i,
        z: 1
      }, {
        x: i,
        z: 0
      }, {
        x: r,
        z: 0
      }]
    }
  }
  let a = e.eje - e.filaEje,
    o = a + e.altoTex;
  return {
    mundo: [{
      x: a,
      z: t
    }, {
      x: o,
      z: t
    }, {
      x: o,
      z: n
    }, {
      x: a,
      z: n
    }],
    uv: [{
      x: r,
      z: 0
    }, {
      x: r,
      z: 1
    }, {
      x: i,
      z: 1
    }, {
      x: i,
      z: 0
    }]
  }
}
var ti = class {
  mallas = [];
  tiempo = 0;
  cuadro = -1;
  constructor(e, t) {
    for (let n of e.obstaculos) {
      let e = n.tipo === `cinta` ? ni(n) : null;
      if (!e) continue;
      let r = new P(An(e.largo, e.ancho), [e.parche]);
      this.mallas.push(r), t.addChild(r.mesh)
    }
  }
  update(e, t) {
    this.tiempo = (this.tiempo + t) % 3600;
    let n = Math.floor(this.tiempo * y.cinta.velocidad) % _n.periodo,
      r = n !== this.cuadro;
    this.cuadro = n;
    for (let t of this.mallas) t.update(e), r && t.correrUv(0, n / _n.periodo)
  }
};

function ni(e) {
  let t = e.direccion,
    n = e.forma;
  if (!t || n.forma !== `rect`) return null;
  let r = [{
      x: n.xMin,
      z: n.zMin
    }, {
      x: n.xMax,
      z: n.zMin
    }, {
      x: n.xMax,
      z: n.zMax
    }, {
      x: n.xMin,
      z: n.zMax
    }],
    i = {
      x: t.z,
      z: -t.x
    },
    a = r.map(e => e.x * t.x + e.z * t.z),
    o = r.map(e => e.x * i.x + e.z * i.z),
    s = Math.min(...a),
    c = Math.min(...o),
    l = Math.round(Math.max(...a) - s),
    u = Math.round(Math.max(...o) - c);
  if (!(l > 0 && u > 0)) return null;
  let d = u * _n.periodo;
  return {
    parche: {
      mundo: r,
      uv: r.map((e, t) => ({
        x: ((a[t] ?? s) - s) / l,
        z: ((o[t] ?? c) - c) / d
      }))
    },
    largo: l,
    ancho: u
  }
}
var ri = {
    paso: 6,
    semilla: 31328
  },
  ii = 12,
  ai = {
    inclina: .07,
    velocidad: 1.3,
    aparta: .45,
    alcance: 26
  },
  oi = {
    porSegundo: 12,
    roce: 3,
    velocidadMinima: 20
  },
  si = class {
    matas = [];
    bandas = new Map;
    mapa;
    fx;
    antes = new WeakMap;
    petalos = new WeakMap;
    tiempo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r;
      let i = st(ri.semilla);
      e.obstaculos.forEach((r, a) => {
        if (r.tipo !== `cantero`) return;
        let o = Nn(r, e);
        for (let e of fn(r, ri.paso, ri.semilla + a)) {
          let r = Math.floor(i() * Pn[o].length),
            a = new w(k(t, `mata-${pn(o,r,Math.floor(i()*3))}`));
          a.anchor.set(.5, 1), i() < .5 && (a.scale.x = -1), this.banda(e.z, n).addChild(a), this.matas.push({
            en: e,
            sprite: a,
            fase: i() * Math.PI * 2
          })
        }
      })
    }
    banda(e, t) {
      let n = Math.floor(e / ii),
        r = this.bandas.get(n);
      if (r) return r;
      let i = new C;
      return i.zIndex = -(n * ii), t.addChild(i), this.bandas.set(n, i), i
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      let r = n.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      for (let t of this.matas) {
        let n = _(t.en.x, t.en.z, e),
          i = v(t.en.z);
        t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(Math.sign(t.sprite.scale.x) * i, i);
        let a = Math.sin(this.tiempo * ai.velocidad + t.fase + t.en.x * .02) * ai.inclina;
        for (let e of r) {
          let n = t.en.x - e.x,
            r = Math.hypot(n, t.en.z - e.z);
          r < ai.alcance && (a += Math.sign(n || 1) * ai.aparta * (1 - r / ai.alcance))
        }
        t.sprite.skew.x = -a * Math.sign(t.sprite.scale.x)
      }
      for (let e of r) this.saltarPetalos(e, t)
    }
    saltarPetalos(e, t) {
      let n = this.antes.get(e);
      this.antes.set(e, {
        x: e.x,
        z: e.z
      });
      let r = ci(this.mapa, e.pos);
      if (!n || !r || Math.hypot(e.x - n.x, e.z - n.z) / Math.max(t, .001) < oi.velocidadMinima) return;
      let i = (this.petalos.get(e) ?? 0) + t * oi.porSegundo,
        a = Pn[Nn(r, this.mapa)],
        o = e.feetScreenPoint,
        s = e.depthScale,
        c = T();
      for (; i >= 1;) {
        --i;
        let e = a[Math.floor(Math.random() * a.length)] ?? a[0];
        this.fx.particles.burst(1, () => ({
          texture: c.spark,
          x: o.x + (Math.random() - .5) * 18 * s,
          y: o.y - Math.random() * 6 * s,
          vx: (Math.random() - .5) * 40 * s,
          vy: -(35 + Math.random() * 35) * s,
          gravity: 70 * s,
          drag: 1.2,
          life: .6 + Math.random() * .3,
          scaleFrom: .07 * s,
          scaleTo: .05 * s,
          alphaFrom: 1,
          alphaTo: .3,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - .5) * 12,
          stretch: 1.4,
          tint: Math.random() < .7 ? e?.petalo ?? 15764662 : e?.sombra ?? 12344970,
          depthScale: s
        }))
      }
      this.petalos.set(e, i)
    }
    destroy() {
      for (let e of this.bandas.values()) e.destroy({
        children: !0
      })
    }
  };

function ci(e, t) {
  let n = ue(e, t, y.bodyRadius + oi.roce);
  return n?.tipo === `cantero` ? n : null
}
var li = class {
  horario;
  antihorario;
  tiempo = 0;
  cuadro = -1;
  constructor(e, t) {
    let n = ui(e),
      r = e => {
        let r = n.filter(t => t.sentido === e).map(e => di(e.en));
        if (r.length === 0) return null;
        let i = new P(vn(), r);
        return t.addChild(i.mesh), i
      };
    this.horario = r(1), this.antihorario = r(-1)
  }
  update(e, t) {
    let n = Mn;
    this.tiempo = (this.tiempo + t) % 3600;
    let r = (n.punta + n.raiz) / 2,
      i = y.cinta.velocidad / (2 * Math.PI * r) * n.agujeros * n.cuadros,
      a = Math.floor(this.tiempo * i) % n.cuadros,
      o = a !== this.cuadro;
    this.cuadro = a, this.horario?.update(e), this.antihorario?.update(e), o && (this.horario?.correrUv(0, a / n.cuadros), this.antihorario?.correrUv(0, (n.cuadros - a) % n.cuadros / n.cuadros))
  }
};

function ui(e) {
  let t = [];
  for (let n of e.obstaculos) {
    let e = n.direccion,
      r = n.forma;
    if (n.tipo !== `cinta` || !e || r.forma !== `rect`) continue;
    let i = h(r),
      a = e.x + e.z > 0 ? 1 : -1,
      o = e.z === 0 ? [{
        x: r.xMin,
        z: i.z
      }, {
        x: r.xMax,
        z: i.z
      }] : [{
        x: i.x,
        z: r.zMin
      }, {
        x: i.x,
        z: r.zMax
      }];
    for (let e of o) t.push({
      en: e,
      sentido: a
    })
  }
  return t
}

function di(e) {
  let t = Mn.lado / 2,
    n = 1 / Mn.cuadros;
  return {
    mundo: [{
      x: e.x - t,
      z: e.z - t
    }, {
      x: e.x + t,
      z: e.z - t
    }, {
      x: e.x + t,
      z: e.z + t
    }, {
      x: e.x - t,
      z: e.z + t
    }],
    uv: [{
      x: 0,
      z: n
    }, {
      x: 1,
      z: n
    }, {
      x: 1,
      z: 0
    }, {
      x: 0,
      z: 0
    }]
  }
}
var fi = {
    dx: 6,
    dz: -6,
    ancho: 3
  },
  pi = class {
    tramos = [];
    sombra;
    constructor(e, t, n, r) {
      let i = t.map(t => {
          let n = e.obstaculos[t];
          if (!n || n.tipo !== `muro`) throw Error(window.PR_CONSOLA.texto(`pilarNoMuro`, [t, e.id]));
          return Tt(n.forma)
        }),
        a = [];
      i.forEach((e, t) => {
        let n = i[(t + 1) % i.length];
        n && (this.agregarViga(e, n, r), a.push(mi(e, n)))
      }), this.sombra = new P(jn(), a), n.addChild(this.sombra.mesh)
    }
    agregarViga(e, t, n) {
      let r = Math.hypot(t.x - e.x, t.z - e.z),
        i = Math.ceil(r / Fn.periodo - 1e-6);
      for (let a = 0; a < i; a++) {
        let i = a * Fn.periodo / r,
          o = Math.min(1, (a + 1) * Fn.periodo / r),
          s = {
            x: e.x + (t.x - e.x) * i,
            z: e.z + (t.z - e.z) * i
          },
          c = {
            x: e.x + (t.x - e.x) * o,
            z: e.z + (t.z - e.z) * o
          },
          l = (o - i) * r / Fn.periodo,
          u = new Float32Array(8),
          d = new kt({
            positions: u,
            uvs: new Float32Array([0, 0, l, 0, l, 1, 0, 1]),
            indices: new Uint32Array([0, 1, 2, 0, 2, 3])
          }),
          f = new Mt({
            geometry: d,
            texture: yn()
          });
        f.zIndex = -Math.max(s.z, c.z) - .001, n.addChild(f), this.tramos.push({
          a: s,
          b: c,
          u: l,
          mesh: f,
          pos: u
        })
      }
    }
    update(e) {
      this.sombra.update(e);
      let t = 82 - Fn.alto;
      for (let n of this.tramos) {
        let r = _(n.a.x, n.a.z, e),
          i = _(n.b.x, n.b.z, e),
          a = v(n.a.z),
          o = v(n.b.z);
        n.pos.set([r.sx, r.sy - 82 * a, i.sx, i.sy - 82 * o, i.sx, i.sy - t * o, r.sx, r.sy - t * a]), n.mesh.geometry.positions = n.pos
      }
    }
    destroy() {
      for (let e of this.tramos) e.mesh.destroy();
      this.sombra.mesh.destroy()
    }
  };

function mi(e, t) {
  let n = fi,
    r = n.ancho / 2,
    i = Math.min(e.x, t.x) + n.dx - r,
    a = Math.max(e.x, t.x) + n.dx + r,
    o = Math.min(e.z, t.z) + n.dz - r,
    s = Math.max(e.z, t.z) + n.dz + r;
  return {
    mundo: [{
      x: i,
      z: o
    }, {
      x: a,
      z: o
    }, {
      x: a,
      z: s
    }, {
      x: i,
      z: s
    }],
    uv: [{
      x: 0,
      z: 1
    }, {
      x: 1,
      z: 1
    }, {
      x: 1,
      z: 0
    }, {
      x: 0,
      z: 0
    }]
  }
}
var L = {
    puntos: 48,
    semilla: 27280,
    sube: 46,
    vida: 1.6,
    colores: [16756800, 16742938, 16765024]
  },
  hi = {
    escala: .55,
    sube: .5,
    color: 16734744
  },
  gi = class {
    fx;
    lago;
    puntos;
    lejos;
    ritmo;
    pendientes = 0;
    constructor(e, t, n, r, i) {
      this.fx = i, this.ritmo = t.brasas;
      let a = n.piezas.lava,
        o = n.texturas.lava;
      if (a?.x0 !== void 0 && a.zMax !== void 0 && o) {
        let e = mn(o),
          t = new P(o, [F(a.x0, a.x0 + o.width, a.zMax - o.height, a.zMax)], e.shader);
        r.addChildAt(t.mesh, 0), this.lago = {
          malla: t,
          shader: e
        }
      } else this.lago = null;
      this.lejos = e.abismo === !0, this.puntos = _i(e, this.lejos ? t => re(e, t) && re(e, {
        x: t.x,
        z: t.z + 30
      }) : t => ee(e, t))
    }
    update(e, t) {
      if (this.lago && (this.lago.shader.avanzar(t), this.lago.malla.update(e)), this.puntos.length !== 0)
        for (this.pendientes += t * this.ritmo; this.pendientes >= 1; this.pendientes--) this.soltarBrasa(e)
    }
    soltarBrasa(e) {
      let t = this.puntos[Math.floor(Math.random() * this.puntos.length)];
      if (!t) return;
      let n = _(t.x + (Math.random() - .5) * 8, t.z + (Math.random() - .5) * 8, e),
        r = v(t.z) * (this.lejos ? hi.escala : 1),
        i = L.sube * (this.lejos ? hi.sube : 1) * (.7 + Math.random() * .6),
        a = this.lejos ? hi.color : L.colores[Math.floor(Math.random() * L.colores.length)] ?? 16742938;
      this.fx.particles.spawn({
        texture: T().spark,
        x: n.sx,
        y: n.sy,
        vx: (Math.random() - .5) * 14 * r,
        vy: -i * r,
        life: L.vida * (.7 + Math.random() * .6),
        scaleFrom: .07 * r,
        scaleTo: .02 * r,
        alphaFrom: .95,
        alphaTo: 0,
        tint: a,
        blend: `add`,
        depthScale: r
      })
    }
  };

function _i(e, t) {
  let n = st(L.semilla),
    r = [];
  for (let i = 0; r.length < L.puntos && i < L.puntos * 40; i++) {
    let i = {
      x: (n() * 2 - 1) * (e.halfWidth - 10),
      z: 10 + n() * (e.depth - 20)
    };
    t(i) && r.push(i)
  }
  return r
}
var vi = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uRespira;
uniform float uSemilla;
uniform float uRadio;
uniform float uMedio;
uniform float uLadoTex;
uniform vec2 uEstela;
uniform vec2 uVel;
${Pt}

const vec3 PIE = vec3(0.13, 0.05, 0.20);
const vec3 GAS0 = vec3(0.29, 0.11, 0.41);
const vec3 GAS1 = vec3(0.42, 0.17, 0.57);
const vec3 GAS2 = vec3(0.56, 0.27, 0.73);
const vec3 GAS3 = vec3(0.72, 0.45, 0.88);

// umbral de Bayer 4x4 (0..1) para tramar los escalones de alfa
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

// el borde alrededor de la nube (0..1): ruido sobre el círculo, sin costura, que cambia con el tiempo
float borde(vec2 dir, float k) {
  return noise(dir * 1.7 + vec2(uTime * 0.23, -uTime * 0.17) + k) * 0.6
       + noise(dir * 3.6 + vec2(-uTime * 0.41, uTime * 0.31) + k * 2.3) * 0.4;
}

// ruido fractal de tres octavas (0..1): grumos grandes con detalle
float fbm(vec2 x) {
  return noise(x) * 0.5 + noise(x * 2.03 + 1.7) * 0.3 + noise(x * 4.07 + 3.1) * 0.2;
}

// la densidad (0..1) de una capa: radio uRadio·escala, corrida hacia arriba alza texeles y arrastrada contra la deriva.
// La manda el ruido (grumos que pasan a su velocidad); el radio es solo la envolvente que cae hacia el borde. piso: la
// densidad mínima adentro del borde (el pie la lleva: lo que se ve tapa siempre la zona).
float capa(vec2 p, float escala, float alza, float arrastre, float k, float piso, out float grumo) {
  vec2 q = p + vec2(0.0, alza) + uVel * arrastre;
  float r = length(q);
  float radio = uRadio * escala;
  grumo = 0.0;
  // lejos del borde más ancho posible y de sus jirones: nada (sin calcular ruido, la mayor parte de la malla)
  if (r > radio + 12.0 * escala + 10.0) return 0.0;
  float filo = radio + 12.0 * escala * borde(r > 0.0 ? q / r : vec2(1.0, 0.0), k + uSemilla);
  float lento = 0.06 + k * 0.05;
  grumo = fbm(q * (0.045 / escala) + vec2(uTime, -uTime * 0.7) * lento + k * 5.3 + uSemilla);
  if (r < filo) {
    float sobre = clamp((filo - r) / (filo * 0.85), 0.0, 1.0);
    float d = clamp(sqrt(sobre) * 1.15 - 0.62 + grumo * 1.05, 0.0, 1.0);
    return max(piso, d);
  }
  // jirones finos que se desprenden del borde y se apagan en 10 texeles
  float h = noise(q * 0.2 + vec2(uTime * 0.7, -uTime * 0.5) + k * 9.1);
  return step(0.62, h) * 0.22 * clamp(1.0 - (r - filo) / 10.0, 0.0, 1.0);
}

// la estela: de la nube hacia donde estaba (uEstela), más fina y tenue cuanto más vieja
float estela(vec2 p) {
  float l2 = dot(uEstela, uEstela);
  if (l2 < 1.0) return 0.0;
  float s = clamp(dot(p, uEstela) / l2, 0.0, 1.0);
  float d = length(p - uEstela * s);
  float ancho = uRadio * (1.0 - 0.4 * s);
  float g = noise(p * 0.09 + vec2(-uTime * 0.3, uTime * 0.2) + 4.0);
  return step(d, ancho) * step(0.42, g) * 0.22 * (1.0 - s);
}

// alfa en cuatro escalones, tramado entre uno y otro
float escalon(float a, float umbral) {
  return clamp(floor(a * 4.0 + umbral) / 4.0, 0.0, 1.0);
}

vec4 sobre(vec4 arriba, vec4 abajo) {
  return arriba + abajo * (1.0 - arriba.a);
}

void main() {
  float lado = 2.0 * uMedio;
  vec2 t = floor(vUV * lado) + 0.5;
  vec2 p = t - uMedio;
  // las esquinas de la malla: ni nube, ni jirones, ni estela
  if (length(p) > uRadio + 26.0 + length(uEstela)) discard;
  float umbral = bayer(t);
  float densa = 1.0 + 0.35 * uRespira;
  float g0;
  float g1;
  float g2;
  // el pie: ancho, oscuro y un poco hacia la cámara (pesa); con la estela
  float d0 = max(capa(p - vec2(0.0, 3.0), 1.0, 0.0, 0.0, 0.0, 0.45, g0), estela(p));
  // el cuerpo: los grumos de la pieza, más alto y algo arrastrado
  float d1 = capa(p, 0.8, 8.0, 0.35, 1.0, 0.0, g1);
  // el núcleo: chico, claro y lo más alto
  float d2 = capa(p, 0.52, 15.0, 0.7, 2.0, 0.0, g2);
  vec2 q1 = p + vec2(0.0, 8.0) + uVel * 0.35;
  vec4 tx = texture(uTexture, clamp(q1 / uLadoTex + 0.5, 0.0, 1.0));
  // los grumos de la pieza, solo donde es densa (más afuera el color dividido por un alfa chico se dispara)
  vec3 tono = mix(GAS1, clamp(tx.rgb / max(tx.a, 1e-3), 0.0, 1.0), smoothstep(0.6, 0.95, tx.a) * 0.3);
  vec3 c0 = mix(PIE, GAS0, step(0.55, g0) * 0.6);
  vec3 c1 = mix(tono, GAS2, step(0.62, g1) * 0.6);
  vec3 c2 = mix(GAS2, GAS3, step(0.5, g2));
  vec3 brillo = uRespira * vec3(0.10, 0.03, 0.14);
  float a0 = escalon(d0 * 0.72 * densa, umbral);
  float a1 = escalon(d1 * 0.62 * densa, umbral);
  float a2 = escalon(d2 * 0.62 * densa, umbral);
  vec4 col = sobre(vec4((c2 + brillo) * a2, a2), sobre(vec4((c1 + brillo) * a1, a1), vec4(c0 * a0, a0)));
  finalColor = col;
}
`;

function yi(e, t, r, i) {
  let a = n.from({
      gl: {
        vertex: At,
        fragment: vi,
        name: `gas-nube`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        gasUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uRespira: {
            value: 0,
            type: `f32`
          },
          uSemilla: {
            value: i,
            type: `f32`
          },
          uRadio: {
            value: t,
            type: `f32`
          },
          uMedio: {
            value: r,
            type: `f32`
          },
          uLadoTex: {
            value: Math.max(1, e.width),
            type: `f32`
          },
          uEstela: {
            value: new Float32Array(2),
            type: `vec2<f32>`
          },
          uVel: {
            value: new Float32Array(2),
            type: `vec2<f32>`
          }
        }
      }
    }),
    o = a.resources.gasUniforms.uniforms;
  return {
    shader: a,
    avanzar(e, t, n, r) {
      o.uTime = (o.uTime + e) % 3600, o.uRespira = t, o.uVel[0] = n.x, o.uVel[1] = -n.z, o.uEstela[0] = r.x, o.uEstela[1] = -r.z
    }
  }
}
var bi = {
    sube: .25,
    baja: 1.2
  },
  xi = {
    porSegundo: 1.6,
    colores: [13144319, 10115798]
  },
  Si = {
    porSegundo: 1.8,
    colores: [9324218, 6958226, 12088544]
  },
  Ci = 42,
  wi = 1.2,
  Ti = .1;

function Ei(e, t, n) {
  let r = e.obstaculos[t]?.forma;
  return r?.forma === `circulo` ? {
    x: r.x,
    z: r.z
  } : n
}
var Di = class {
    nubes = [];
    mapa;
    fx;
    relojPropio = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r, e.obstaculos.forEach((e, r) => {
        if (e.tipo !== `lava` || e.efecto !== `veneno` || e.forma.forma !== `circulo`) return;
        let {
          x: i,
          z: a,
          radio: o
        } = e.forma, s = k(t, `gas-${o}`), c = o + Ci, l = yi(s, o, c, r * 1.7), u = new P(s, [F(i - c, i + c, a - c, a + c)], l.shader);
        n.addChild(u.mesh), this.nubes.push({
          i: r,
          base: {
            x: i,
            z: a
          },
          radio: o,
          malla: u,
          shader: l,
          centro: {
            x: i,
            z: a
          },
          vel: {
            x: 0,
            z: 0
          },
          respira: 0,
          burbuja: Math.random(),
          voluta: Math.random()
        })
      })
    }
    update(e, t, n, r) {
      this.relojPropio += t;
      let i = r ?? this.relojPropio,
        a = ft(this.mapa, i),
        o = ft(this.mapa, i - Ti),
        s = ft(this.mapa, i + Ti),
        c = ft(this.mapa, i - wi);
      for (let r of this.nubes) {
        let i = Ei(a, r.i, r.base),
          l = Ei(o, r.i, r.base),
          u = Ei(s, r.i, r.base),
          d = Ei(c, r.i, r.base);
        r.centro = i, r.vel = {
          x: (u.x - l.x) / (2 * Ti),
          z: (u.z - l.z) / (2 * Ti)
        }, this.respirar(r, a, n, t), r.shader.avanzar(t, r.respira, r.vel, {
          x: d.x - i.x,
          z: d.z - i.z
        }), r.malla.update(e, i.x - r.base.x, i.z - r.base.z), this.soltarParticulas(r, e, t)
      }
    }
    respirar(e, t, n, r) {
      let {
        x: i,
        z: a
      } = e.centro, o = +!!n.some(n => n.isAlive && n.estado === `suelo` && n.altura <= 0 && f(t, n.pos) && Math.hypot(n.x - i, n.z - a) <= e.radio), s = r / (o > e.respira ? bi.sube : bi.baja);
      e.respira = o > e.respira ? Math.min(o, e.respira + s) : Math.max(o, e.respira - s)
    }
    soltarParticulas(e, t, n) {
      e.burbuja -= n * xi.porSegundo * (1 + e.respira * 2), e.burbuja <= 0 && (e.burbuja += 1, this.burbuja(e, t)), e.voluta -= n * Si.porSegundo * (1 + e.respira * 2), e.voluta <= 0 && (e.voluta += 1, this.voluta(e, t))
    }
    puntoAdentro(e, t, n, r) {
      let i = Math.random() * Math.PI * 2,
        a = (n + Math.sqrt(Math.random()) * (r - n)) * e.radio,
        o = e.centro.z + Math.sin(i) * a,
        s = _(e.centro.x + Math.cos(i) * a, o, t);
      return {
        x: s.sx,
        y: s.sy,
        s: v(o)
      }
    }
    burbuja(e, t) {
      let n = this.puntoAdentro(e, t, 0, .85),
        r = T();
      this.fx.particles.burst(1, () => ({
        texture: r.ring,
        x: n.x,
        y: n.y - 2 * n.s,
        vy: -6 * n.s,
        life: .5,
        scaleFrom: .04 * n.s,
        scaleTo: .12 * n.s,
        alphaFrom: .9,
        alphaTo: 0,
        tint: xi.colores[Math.random() < .5 ? 0 : 1],
        depthScale: n.s
      }))
    }
    voluta(e, t) {
      let n = this.puntoAdentro(e, t, .35, .95),
        r = T(),
        i = (8 + Math.random() * 8) * n.s,
        a = Si.colores[Math.floor(Math.random() * Si.colores.length)] ?? Si.colores[0];
      this.fx.smoke.burst(1, () => ({
        texture: r.puff,
        x: n.x,
        y: n.y - i,
        vx: (e.vel.x * .6 + (Math.random() - .5) * 8) * n.s,
        vy: -(9 + Math.random() * 8) * n.s,
        drag: .6,
        life: 1.6 + Math.random() * .8,
        scaleFrom: .2 * n.s,
        scaleTo: .55 * n.s,
        alphaFrom: .34,
        alphaTo: 0,
        tint: a,
        depthScale: n.s
      }))
    }
  },
  Oi = {
    cerca: 100,
    lejos: 290
  };

function ki(e) {
  return {
    cerca: Oi.cerca + e.nitido - y.niebla.nitido,
    lejos: Oi.lejos + e.silueta - y.niebla.silueta
  }
}
var Ai = 4,
  ji = -99999,
  Mi = se.farScale * oe.depth / (se.nearScale - se.farScale),
  Ni = (e, t) => `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uOjo;
uniform float uCamX;
uniform vec4 uEnt0;
uniform vec4 uEnt1;

const vec2 PANTALLA = vec2(${g.width.toFixed(1)}, ${g.height.toFixed(1)});
const float HORIZONTE = ${g.horizonY.toFixed(1)};
const float PISO_ABAJO = ${g.floorBottomY.toFixed(1)};
const float CERCA_ESC = ${se.nearScale.toFixed(3)};
const float LEJOS_ESC = ${se.farScale.toFixed(3)};
const float Z0 = ${Mi.toFixed(3)};
const float FONDO = ${oe.depth.toFixed(1)};
const float DESDE = ${e.toFixed(1)};
const float HASTA = ${t.toFixed(1)};
const float ALTO_DEL_CUERPO = 44.0;
const float AIRE = 0.55;
const vec3 CLARA = vec3(0.66, 0.64, 0.74);
const vec3 OSCURA = vec3(0.36, 0.34, 0.45);

float escalaEn(float sy) {
  float k = clamp((sy - HORIZONTE) / (PISO_ABAJO - HORIZONTE), 0.0, 1.0);
  return LEJOS_ESC + (CERCA_ESC - LEJOS_ESC) * k;
}

/** Hueco blando alrededor de un entrenador parado en \`pies\` (pantalla): su alto (68 px) crece con la profundidad. */
float hueco(vec2 p, vec2 pies) {
  float k = escalaEn(pies.y);
  vec2 d = (p - pies + vec2(0.0, 34.0 * k)) / (vec2(30.0, 50.0) * k);
  return smoothstep(0.6, 1.0, length(d));
}

void main() {
  vec2 p = vUV * PANTALLA;
  // el suelo detrás del píxel (arriba del fondo, el borde del fondo)
  float s = escalaEn(p.y);
  vec2 suelo = vec2(uCamX + (p.x - PANTALLA.x * 0.5) / s, CERCA_ESC * Z0 / s - Z0);
  float lejos = length(suelo - uOjo);
  // el cuerpo propio queda limpio de los pies a la cabeza (el suelo detrás de la cabeza ya está lejos)
  float sOjo = CERCA_ESC * Z0 / (Z0 + clamp(uOjo.y, 0.0, FONDO));
  vec2 pies = vec2(PANTALLA.x * 0.5 + (uOjo.x - uCamX) * sOjo, HORIZONTE + (PISO_ABAJO - HORIZONTE) * (sOjo - LEJOS_ESC) / (CERCA_ESC - LEJOS_ESC));
  vec2 dc = (p - pies) / sOjo;
  float cuerpo = length(vec2(dc.x, max(0.0, -dc.y - ALTO_DEL_CUERPO) + max(0.0, dc.y)));
  float d = min(lejos, cuerpo);
  // el aire mismo: más espeso hacia el fondo y las gradas aunque el propio esté cerca (la bruma tiene altura)
  float fondo = clamp((PISO_ABAJO - p.y) / (PISO_ABAJO - HORIZONTE + 40.0), 0.0, 1.0);
  float den = max(smoothstep(DESDE, HASTA, d), AIRE * fondo * fondo * smoothstep(DESDE * 0.4, DESDE, d));

  // el gas: el ruido (r) con el dominio torcido por otro (g), derivando de costado y hacia arriba
  vec2 q = p / PANTALLA * vec2(1.6, 0.9);
  vec2 tuerce = texture(uTexture, q * 0.7 + vec2(uTime * 0.012, -uTime * 0.008)).rg - 0.5;
  float gas = texture(uTexture, q + tuerce * 0.5 + vec2(-uTime * 0.01, uTime * 0.006)).r * 0.65
    + texture(uTexture, q * 2.3 - tuerce * 0.4 + vec2(uTime * 0.02, uTime * 0.012)).r * 0.35;

  // sobre las gradas sigue subiendo y se afina, con el tope deshilachado
  float alto = max(0.0, HORIZONTE - p.y);
  float tope = 150.0 + 60.0 * texture(uTexture, vec2(p.x / PANTALLA.x * 0.8 + uTime * 0.01, 0.37)).g;
  float sube = 1.0 - smoothstep(tope * 0.25, tope, alto - (gas - 0.5) * 50.0);

  float a = den * sube * mix(0.4, 1.0, smoothstep(0.3, 0.7, gas));
  a *= hueco(p, uEnt0.xy) * hueco(p, uEnt0.zw) * hueco(p, uEnt1.xy) * hueco(p, uEnt1.zw);
  a = clamp(a, 0.0, 1.0) * 0.82;
  if (a <= 0.003) discard;
  vec3 c = mix(OSCURA, CLARA, smoothstep(0.3, 0.75, gas + (texture(uTexture, q * 3.1 - tuerce).b - 0.5) * 0.35));
  finalColor = vec4(c * a, a);
}
`;

function Pi(e, t = y.niebla) {
  let {
    cerca: r,
    lejos: i
  } = ki(t), a = n.from({
    gl: {
      vertex: At,
      fragment: Ni(r, i),
      name: `bruma-niebla`
    },
    resources: {
      uTexture: e.source,
      uSampler: e.source.style,
      brumaUniforms: {
        uTime: {
          value: 0,
          type: `f32`
        },
        uOjo: {
          value: new Float32Array(2),
          type: `vec2<f32>`
        },
        uCamX: {
          value: 0,
          type: `f32`
        },
        uEnt0: {
          value: new Float32Array(4).fill(ji),
          type: `vec4<f32>`
        },
        uEnt1: {
          value: new Float32Array(4).fill(ji),
          type: `vec4<f32>`
        }
      }
    }
  }), o = a.resources.brumaUniforms.uniforms;
  return {
    shader: a,
    avanzar(e, t, n, r) {
      o.uTime = (o.uTime + e) % 3600, o.uOjo[0] = t.x, o.uOjo[1] = t.z, o.uCamX = n;
      for (let e = 0; e < Ai; e++) {
        let t = r[e],
          n = e < 2 ? o.uEnt0 : o.uEnt1;
        n[e % 2 * 2] = t ? t.x : ji, n[e % 2 * 2 + 1] = t ? t.y : ji
      }
    }
  }
}
var Fi = 1e4,
  Ii = .5,
  Li = {
    tinte: 1841700,
    alpha: .62
  },
  R = {
    cantidad: 4,
    alfaMin: .25,
    alfaMax: .5,
    cuadro: .45,
    desvaneceDesde: 110,
    invisibleA: 45,
    altura: 16
  },
  Ri = class {
    capa = new C;
    malla;
    bruma;
    siluetas = [];
    fantasmas = [];
    cuadros;
    world;
    detras;
    entrenadores = [];
    mapa;
    ojo;
    tiempo = 0;
    constructor(e, t, n) {
      this.world = t, this.detras = n, this.mapa = e, this.ojo = {
        x: 0,
        z: e.depth / 2
      };
      let r = wn();
      this.bruma = Pi(r, it(e) ?? void 0);
      let {
        width: i,
        height: a
      } = g, o = new kt({
        positions: new Float32Array([0, 0, i, 0, i, a, 0, a]),
        uvs: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      });
      this.malla = new Mt({
        geometry: o,
        shader: this.bruma.shader,
        texture: r
      }), this.capa.addChild(this.malla), this.capa.filters = [new Hn({
        alpha: 1,
        resolution: Ii
      })], this.capa.zIndex = Fi, t.addChild(this.capa), this.cuadros = bn(), zi(e).forEach((e, n) => {
        let r = new w(this.cuadros[n % 2]);
        r.anchor.set(.5, 1), r.alpha = 0, t.addChild(r), this.fantasmas.push({
          sprite: r,
          ancla: e,
          fase: n * 1.9,
          radio: {
            x: 18 + n % 2 * 10,
            z: 10 + n % 3 * 4
          },
          alfa: 0
        })
      })
    }
    update(e, t, n, r) {
      this.tiempo = (this.tiempo + t) % 3600, r && Math.abs(r.x) <= this.mapa.halfWidth && r.z >= 0 && r.z <= this.mapa.depth && (this.ojo = r.pos), this.bruma.avanzar(t, this.ojo, e, this.entrenadoresALaVista()), this.dibujarSiluetas(n);
      for (let r of this.fantasmas) this.moverFantasma(r, e, t, n)
    }
    entrenadoresALaVista() {
      let e = 0;
      for (let t of this.detras.children) {
        if (t.label !== `entrenador` || !t.visible) continue;
        let n = this.entrenadores[e] ?? {
          x: 0,
          y: 0
        };
        n.x = t.x, n.y = t.y, this.entrenadores[e++] = n
      }
      return this.entrenadores.length = e, this.entrenadores
    }
    dibujarSiluetas(e) {
      let t = 0;
      for (let n of e) {
        if (n.veloDeNiebla !== `silueta` || !n.isAlive || !n.container.visible) continue;
        let e = this.siluetas[t] ?? this.nuevaSilueta();
        t++;
        let r = n.spriteScreenCenter,
          i = n.renderScale;
        e.texture = n.currentTexture, e.position.set(Math.round(r.x), Math.round(r.y)), e.scale.set(i.x, i.y), e.zIndex = n.container.zIndex, e.visible = !0
      }
      for (let e = t; e < this.siluetas.length; e++) {
        let t = this.siluetas[e];
        t && (t.visible = !1)
      }
    }
    nuevaSilueta() {
      let e = new w(o.EMPTY);
      return e.anchor.set(.5), e.tint = Li.tinte, e.alpha = Li.alpha, this.world.addChild(e), this.siluetas.push(e), e
    }
    moverFantasma(e, t, n, r) {
      let i = this.tiempo,
        a = e.ancla.x + Math.sin(i * .23 + e.fase) * e.radio.x,
        o = e.ancla.z + Math.sin(i * .17 + e.fase * 1.3) * e.radio.z,
        s = 1 / 0;
      for (let e of r) e.isAlive && (s = Math.min(s, Math.hypot(e.x - a, e.z - o)));
      let c = Math.max(0, Math.min(1, (s - R.invisibleA) / (R.desvaneceDesde - R.invisibleA))),
        l = (R.alfaMin + (R.alfaMax - R.alfaMin) * (.5 + .5 * Math.sin(i * 1.1 + e.fase))) * c;
      e.alfa += (l - e.alfa) * Math.min(1, n * 3);
      let u = _(a, o, t),
        d = v(o),
        f = (R.altura + Math.sin(i * 1.6 + e.fase) * 3) * d;
      e.sprite.texture = this.cuadros[Math.floor(i / R.cuadro + e.fase) % 2 == 0 ? 0 : 1], e.sprite.position.set(Math.round(u.sx), Math.round(u.sy - f)), e.sprite.scale.set(d), e.sprite.zIndex = -o, e.sprite.alpha = e.alfa, e.sprite.visible = e.alfa > .01
    }
    destroy() {
      for (let e of this.capa.filters) e.destroy();
      this.capa.destroy({
        children: !0
      }), this.bruma.shader.destroy();
      for (let e of this.siluetas) e.destroy();
      for (let e of this.fantasmas) e.sprite.destroy()
    }
  };

function zi(e) {
  let t = e.obstaculos.filter(e => e.tipo === `muro` && e.forma.forma === `capsula`).map(e => h(e.forma)),
    n = [{
      x: 34,
      z: 18
    }, {
      x: -36,
      z: 22
    }, {
      x: 30,
      z: -26
    }, {
      x: -32,
      z: -20
    }, {
      x: 0,
      z: 34
    }],
    r = [];
  for (let i of [...t.filter((e, t) => t % 2 == 0), ...t.filter((e, t) => t % 2 == 1)]) {
    if (r.length >= R.cantidad) break;
    let t = n.map(e => ({
      x: i.x + e.x,
      z: i.z + e.z
    })).find(t => ie(e, t, 20) && !r.some(e => Math.hypot(e.x - t.x, e.z - t.z) < 60));
    t && r.push(t)
  }
  return r
}
var Bi = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uTam;
uniform float uCorrido;
uniform float uRafaga;
${Pt}

const vec3 BRUMA = vec3(0.26, 0.32, 0.42);
const vec3 BRUMA_CLARA = vec3(0.40, 0.48, 0.60);

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

void main() {
  vec2 t = floor(vUV * uTam) + 0.5;
  float m = texture(uTexture, t / uTam).a;
  if (m < 0.02) discard;
  vec2 q = vec2(t.x - uCorrido, t.y);
  // dos capas que suben: la ancha y lenta, la fina y rápida (más corrida por el viento)
  float a = noise(vec2(q.x * 0.03, q.y * 0.05 + uTime * 0.42));
  float b = noise(vec2((q.x - uCorrido * 0.6) * 0.075 + 3.1, q.y * 0.11 + uTime * 0.95));
  float d = clamp((a * 0.62 + b * 0.38 - 0.52) * (2.6 + uRafaga * 0.8), 0.0, 1.0);
  float nivel = clamp(floor(d * 3.0 + bayer(t)) / 3.0, 0.0, 1.0);
  float alfa = nivel * 0.3 * m;
  if (alfa <= 0.0) discard;
  vec3 c = mix(BRUMA, BRUMA_CLARA, step(0.99, nivel));
  finalColor = vec4(c * alfa, alfa);
}
`;

function Vi(e) {
  let t = n.from({
      gl: {
        vertex: At,
        fragment: Bi,
        name: `bruma-abismo`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        brumaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTam: {
            value: new Float32Array([e.width, e.height]),
            type: `vec2<f32>`
          },
          uCorrido: {
            value: 0,
            type: `f32`
          },
          uRafaga: {
            value: 0,
            type: `f32`
          }
        }
      }
    }),
    r = t.resources.brumaUniforms.uniforms;
  return {
    shader: t,
    avanzar(e, t, n) {
      r.uTime = (r.uTime + e) % 3600, r.uCorrido = (r.uCorrido + (4 + t * .7) * e) % 1e5, r.uRafaga = n
    }
  }
}
var Hi = {
    aviso: {
      hojas: 14,
      polvo: 18
    },
    rafaga: {
      hojas: 34,
      polvo: 60
    }
  },
  Ui = {
    hoja: 230,
    polvo: 330
  },
  Wi = {
    color: 14208950,
    alfa: .6
  },
  Gi = {
    hoja: 4.6,
    polvo: 3.2
  },
  Ki = class {
    fx;
    hoja;
    mapa;
    bruma;
    relojPropio = 0;
    hojas = 0;
    polvo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r, this.hoja = k(t, `hoja`);
      let i = t.piezas.bruma,
        a = t.texturas.bruma;
      if (i?.x0 !== void 0 && i.zMax !== void 0 && a) {
        let e = Vi(a),
          t = new P(a, [F(i.x0, i.x0 + a.width, i.zMax - a.height, i.zMax)], e.shader);
        n.addChild(t.mesh), this.bruma = {
          malla: t,
          shader: e
        }
      } else this.bruma = null
    }
    update(e, t, n, r) {
      this.relojPropio += t;
      let i = this.mapa.viento ? tt(r ?? this.relojPropio, et(this.mapa)) : null,
        a = i ? $e(i).x : 0;
      if (this.bruma && (this.bruma.shader.avanzar(t, a, i?.fuerza ?? 0), this.bruma.malla.update(e)), !i || i.fase === `calma`) return;
      let o = i.fase === `aviso` ? Hi.aviso : Hi.rafaga,
        s = i.fase === `aviso` ? .4 + .6 * i.progreso : Math.max(.35, i.fuerza);
      for (this.hojas += t * o.hojas * s, this.polvo += t * o.polvo * s; this.hojas >= 1; this.hojas--) this.soltarHoja(i.lado, e, Math.random() < .7 ? 0 : Math.random());
      for (; this.polvo >= 1; this.polvo--) this.soltarPolvo(i.lado, e, Math.random() < .7 ? 0 : Math.random())
    }
    nacer(e, t, n) {
      let r = Math.random() * this.mapa.depth,
        i = v(r),
        a = _(0, r, t);
      return {
        x: (e >= 0 ? -16 : g.width + 16) + e * n * g.width,
        y: a.sy,
        s: i
      }
    }
    soltarHoja(e, t, n) {
      let r = this.nacer(e, t, n);
      this.fx.particles.spawn({
        texture: this.hoja,
        x: r.x,
        y: r.y - (6 + Math.random() * 34) * r.s,
        vx: e * Ui.hoja * (.8 + Math.random() * .4) * r.s,
        vy: (Math.random() - .5) * 30 * r.s,
        life: Gi.hoja,
        scaleFrom: r.s,
        scaleTo: r.s,
        alphaFrom: 1,
        alphaTo: 1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - .5) * 12,
        depthScale: r.s
      })
    }
    soltarPolvo(e, t, n) {
      let r = this.nacer(e, t, n);
      this.fx.particles.spawn({
        texture: T().streak,
        x: r.x,
        y: r.y - Math.random() * 10 * r.s,
        vx: e * Ui.polvo * (.85 + Math.random() * .3) * r.s,
        life: Gi.polvo,
        scaleFrom: .22 * r.s,
        scaleTo: .3 * r.s,
        alphaFrom: Wi.alfa,
        alphaTo: 0,
        tint: Wi.color,
        stretch: 2.4,
        faceVelocity: !0,
        depthScale: r.s
      })
    }
  },
  qi = {
    area: 64,
    adentro: 3,
    semilla: 39520
  },
  Ji = 12,
  Yi = {
    inclina: .16,
    velocidad: 1.6,
    abre: .55,
    alcance: 22
  },
  Xi = {
    porSegundo: 14,
    colores: [5673530, 4159277, 9224288]
  },
  Zi = class {
    matas = [];
    bandas = new Map;
    mapa;
    fx;
    antes = new WeakMap;
    hojas = new WeakMap;
    tiempo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r;
      let i = st(qi.semilla);
      for (let r of e.obstaculos) {
        if (r.tipo !== `charco`) continue;
        let e = St(r.forma),
          a = Math.round((e.xMax - e.xMin) * (e.zMax - e.zMin) / qi.area);
        for (let o = 0; o < a; o++) {
          let a = {
            x: e.xMin + i() * (e.xMax - e.xMin),
            z: e.zMin + i() * (e.zMax - e.zMin)
          };
          if (an(r.forma, a) > -qi.adentro) continue;
          let o = new w(t);
          o.anchor.set(.5, 1), i() < .5 && (o.scale.x = -1), this.banda(a.z, n).addChild(o), this.matas.push({
            en: a,
            sprite: o,
            fase: i() * Math.PI * 2
          })
        }
      }
    }
    banda(e, t) {
      let n = Math.floor(e / Ji),
        r = this.bandas.get(n);
      if (r) return r;
      let i = new C;
      return i.zIndex = -(n * Ji), t.addChild(i), this.bandas.set(n, i), i
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      let r = n.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      for (let t of this.matas) {
        let n = _(t.en.x, t.en.z, e),
          i = v(t.en.z);
        t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(Math.sign(t.sprite.scale.x) * i, i);
        let a = Math.sin(this.tiempo * Yi.velocidad + t.fase + t.en.x * .03) * Yi.inclina;
        for (let e of r) {
          let n = t.en.x - e.x,
            r = Math.hypot(n, t.en.z - e.z);
          r < Yi.alcance && (a += Math.sign(n || 1) * Yi.abre * (1 - r / Yi.alcance))
        }
        t.sprite.skew.x = -a * Math.sign(t.sprite.scale.x)
      }
      for (let e of r) this.levantarHojas(e, t)
    }
    levantarHojas(e, t) {
      let n = this.antes.get(e);
      if (this.antes.set(e, {
          x: e.x,
          z: e.z
        }), !n || m(this.mapa, e.pos) >= 1 || Math.hypot(e.x - n.x, e.z - n.z) / Math.max(t, .001) < 20) return;
      let r = (this.hojas.get(e) ?? 0) + t * Xi.porSegundo,
        i = e.feetScreenPoint,
        a = e.depthScale,
        o = T();
      for (; r >= 1;) --r, this.fx.particles.burst(1, () => ({
        texture: o.spark,
        x: i.x + (Math.random() - .5) * 16 * a,
        y: i.y - Math.random() * 4 * a,
        vx: (Math.random() - .5) * 30 * a,
        vy: -(30 + Math.random() * 30) * a,
        gravity: 120 * a,
        drag: .8,
        life: .45 + Math.random() * .2,
        scaleFrom: .07 * a,
        scaleTo: .05 * a,
        alphaFrom: 1,
        alphaTo: .4,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 10,
        stretch: 1.8,
        tint: Xi.colores[Math.floor(Math.random() * Xi.colores.length)] ?? 5673530,
        depthScale: a
      }));
      this.hojas.set(e, r)
    }
    destroy() {
      for (let e of this.bandas.values()) e.destroy({
        children: !0
      })
    }
  },
  Qi = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uRadio;
uniform float uLado;
uniform float uFase;
${Pt}
${Nt}

const vec3 NEGRO = vec3(0.006, 0.007, 0.010);
const vec3 VOLUMEN = vec3(0.12, 0.135, 0.18);
/** Hasta dónde llega el humo (radios): menos que el lado del cuadrado, así nunca se corta en su borde. */
const float LIMITE = 1.85;

vec2 girar(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

/** El humo que sale: el dominio se abre (lo dibujado se va hacia afuera) en dos fases cruzadas, sin salto. */
float humo(vec2 q, float t) {
  float total = 0.0;
  for (int k = 0; k < 2; k++) {
    float f = fract(t * 0.11 + float(k) * 0.5);
    float peso = 1.0 - abs(2.0 * f - 1.0);
    total += peso * fbm(q / exp(f * 0.9) * 2.6 + float(k) * 31.7 + uFase);
  }
  return total;
}

void main() {
  vec2 l = vec2(vUV.x - 0.5, 0.5 - vUV.y) * 2.0 * uLado;
  float rho = length(l) / uRadio;
  if (rho > LIMITE) discard;
  // la espiral: gira despacio y más hacia el centro, como lo que cae a un agujero
  vec2 q = girar(l / uRadio, uTime * 0.22 + 1.6 / (rho + 0.35) + uFase);
  float n = humo(q, uTime);
  // la sombra densa, con el borde comido por el humo (nunca un círculo limpio); a 1 radio sigue espesa
  float rhoN = rho + (n - 0.5) * 0.5;
  float densa = 1.0 - smoothstep(0.88, 1.5, rhoN);
  // los jirones que se desparraman afuera y se deshacen
  float jirones = smoothstep(0.4, 0.7, n) * (1.0 - smoothstep(1.0, LIMITE, rho)) * 0.9;
  float nucleo = 1.0 - smoothstep(0.0, 0.5, rho);
  float alfa = mix(max(densa, jirones) * 0.96, 1.0, nucleo) * texture(uTexture, vUV).a;
  if (alfa <= 0.004) discard;
  // el volumen: lo más claro del humo, apagado en el núcleo (el agujero es negro del todo)
  vec3 c = mix(NEGRO, VOLUMEN, smoothstep(0.5, 0.78, n) * (1.0 - nucleo) * smoothstep(0.35, 1.1, rho));
  finalColor = vec4(c * alfa, alfa);
}
`,
  $i = 1.9;

function ea(e, t, r) {
  let i = o.WHITE,
    a = n.from({
      gl: {
        vertex: At,
        fragment: Qi,
        name: `tiniebla-emboscada`
      },
      resources: {
        uTexture: i.source,
        uSampler: i.source.style,
        tinieblaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uRadio: {
            value: e,
            type: `f32`
          },
          uLado: {
            value: t,
            type: `f32`
          },
          uFase: {
            value: r,
            type: `f32`
          }
        }
      }
    }),
    s = a.resources.tinieblaUniforms.uniforms;
  return {
    shader: a,
    avanzar(e) {
      s.uTime = (s.uTime + e) % 3600
    }
  }
}
var z = {
    porSombra: 16,
    nacen: 1.6,
    nacenHasta: 2.1,
    cae: .22,
    tira: .45,
    giro: .5,
    remolino: 1.1,
    tragada: .14
  },
  ta = {
    mota: 263174,
    estela: 1316381
  },
  B = {
    motas: 12,
    radio: 30,
    traga: .35,
    sale: .6,
    abre: 55,
    sube: 22
  },
  na = class {
    sombras = [];
    motas = [];
    trazo = new E;
    antes = new WeakMap;
    azar = st(32331);
    soplos = [];
    constructor(e, t) {
      for (let n of e.obstaculos) {
        if (n.tipo !== `sombra` || n.forma.forma !== `circulo`) continue;
        let {
          x: e,
          z: r,
          radio: i
        } = n.forma, a = i * $i, s = ea(i, a, this.sombras.length * 1.7), c = new P(o.WHITE, [F(e - a, e + a, r - a, r + a)], s.shader);
        t.addChild(c.mesh), this.sombras.push({
          x: e,
          z: r,
          radio: i,
          malla: c,
          tiniebla: s
        })
      }
      this.sombras.forEach((e, t) => {
        for (let e = 0; e < z.porSombra; e++) this.motas.push({
          sombra: t,
          ang: this.azar() * Math.PI * 2,
          rho: z.tragada + this.azar() * (z.nacenHasta - z.tragada)
        })
      }), t.addChild(this.trazo)
    }
    update(e, t, n) {
      for (let n of this.sombras) n.tiniebla.avanzar(t), n.malla.update(e);
      for (let e of n) {
        let t = e.isAlive && e.hundido;
        t !== (this.antes.get(e) ?? !1) && this.cambio(e.x, e.z, t), this.antes.set(e, t)
      }
      this.trazo.clear();
      for (let n of this.motas) this.caer(n, t, e);
      for (let n of this.soplos) this.soplar(n, t, e);
      this.soplos = this.soplos.filter(e => e.t < e.dura)
    }
    destroy() {
      for (let e of this.sombras) e.malla.mesh.destroy(), e.tiniebla.shader.destroy();
      this.trazo.destroy()
    }
    caer(e, t, n) {
      let r = this.sombras[e.sombra];
      if (!r) return;
      let i = z.giro + z.remolino / (e.rho + .3),
        a = e.ang;
      if (e.rho -= t * (z.cae + z.tira / (e.rho + .2)), e.ang += t * i, e.rho < z.tragada) {
        e.rho = z.nacen + this.azar() * (z.nacenHasta - z.nacen), e.ang = this.azar() * Math.PI * 2;
        return
      }
      let o = Math.min(1, (z.nacenHasta - e.rho) / .4),
        s = e.rho * r.radio,
        c = r.z + Math.sin(e.ang) * s,
        l = Math.max(1, Math.round(2 * v(c))),
        u = a - i * .08,
        d = _(r.x + Math.cos(u) * (s + 3), r.z + Math.sin(u) * (s + 3), n);
      this.trazo.rect(Math.round(d.sx), Math.round(d.sy), l, l).fill({
        color: ta.estela,
        alpha: o * .55
      });
      let f = _(r.x + Math.cos(e.ang) * s, c, n);
      this.trazo.rect(Math.round(f.sx), Math.round(f.sy), l, l).fill({
        color: ta.mota,
        alpha: o * .9
      })
    }
    cambio(e, t, n) {
      for (let r = 0; r < B.motas; r++) {
        let i = r / B.motas * Math.PI * 2 + this.azar() * .4,
          a = Math.cos(i),
          o = Math.sin(i);
        if (n) {
          let n = B.radio / B.traga;
          this.soplos.push({
            x: e + a * B.radio,
            z: t + o * B.radio,
            vx: -a * n,
            vz: -o * n,
            vy: 0,
            dura: B.traga,
            t: 0
          })
        } else {
          let n = B.abre * (.6 + this.azar() * .6);
          this.soplos.push({
            x: e + a * 6,
            z: t + o * 6,
            vx: a * n,
            vz: o * n,
            vy: B.sube * (.5 + this.azar()),
            dura: B.sale,
            t: 0
          })
        }
      }
    }
    soplar(e, t, n) {
      e.t += t, e.x += e.vx * t, e.z += e.vz * t;
      let r = Math.min(1, e.t / e.dura),
        i = v(e.z),
        a = _(e.x, e.z, n),
        o = Math.max(1, Math.round((e.vy > 0 ? 2 + 2 * r : 3 - 2 * r) * i)),
        s = e.vy > 0 && r > .5 ? ta.estela : ta.mota;
      this.trazo.rect(Math.round(a.sx - o / 2), Math.round(a.sy - e.vy * e.t * i - o / 2), o, o).fill({
        color: s,
        alpha: (1 - r) * .9
      })
    }
  },
  V = {
    color: 13162206,
    espiral: .2,
    nudo: .3,
    suelto: .16,
    radio: .28,
    ancla: .34,
    marco: .42,
    zigzag: .5
  },
  ra = [.55, 1, 1.5];

function ia(e, t) {
  return Math.abs(Math.imul(e + 1, 2654435761) ^ Math.imul(Math.round(t * 10) + 7, 40503)) % ra.length
}
var H = {
    color: 16777215,
    ancho: .55,
    velocidad: .7,
    pisada: 2.6,
    niveles: [.14, .3, .56]
  },
  aa = {
    hz: .45,
    filo: 10,
    cruz: .7
  },
  oa = {
    pegados: 3,
    corta: 46,
    margen: 4
  },
  sa = [8018476, 9202228, 6965798, 10123836],
  ca = {
    seda: 15001308,
    sombra: 10132628,
    luz: 16777215
  },
  la = {
    brisa: .03,
    sacude: .12,
    velocidad: 1.1
  },
  ua = [`L.........L`, `.L..ggg..L.`, `L.LgGGGgL.L`, `..gGkGkGg..`, `L.gGGWGGg.L`, `.LLgGGGgLL.`, `...LgHgL...`, `..L.MHM.L..`, `.L.......L.`],
  da = {
    L: 9083450,
    G: 9227340,
    g: 5147182,
    W: 15788192,
    k: 1710612,
    H: 16053484,
    M: 14183050
  },
  fa = class {
    hilos = new E;
    adornos = new E;
    brillo = new E;
    telas = [];
    parados = [];
    pegados = new Map;
    adentro = new Map;
    fx;
    tiempo = 0;
    constructor(e, t, n, r, i) {
      this.fx = i;
      let a = Sn(e),
        o = e.obstaculos.filter(e => e.tipo === `charco`),
        s = e => e.forma.forma === `circulo` ? e.forma.radio : 0,
        c = [...o].sort((e, t) => s(t) - s(e))[0];
      o.forEach((e, t) => {
        let n = hn(e.forma);
        if (!n) return;
        let r = [...n.espiral.filter((e, t) => t % 2 == 0), ...n.marco.filter((e, t) => t % 2 == 0)];
        this.telas.push({
          forma: e.forma,
          hilos: n,
          anclas: a.anclas[t] ?? [],
          fase: t * 1.7,
          cruces: r,
          arana: e === c,
          temblor: 0
        })
      });
      let l = (e, n, i) => {
        let a = new w(k(t, n));
        a.anchor.set(.5, 1), i % 2 == 1 && (a.scale.x = -1), a.zIndex = -e.z, r.addChild(a);
        let o = this.telas.find(t => t.anclas.some(t => t.hasta === e) || an(t.forma, e) < oa.margen * 2);
        this.parados.push({
          en: e,
          sprite: a,
          tela: o,
          fase: i * 2.1
        })
      };
      a.arbustos.forEach((e, t) => l(e.en, `arbusto-${e.tamano}`, t)), a.matas.forEach((e, t) => l(e, `pasto-${t%2}`, t)), this.brillo.blendMode = `add`, n.addChild(this.hilos), n.addChild(this.adornos), n.addChild(this.brillo)
    }
    update(e, t, n) {
      this.tiempo = (this.tiempo + t) % 3600;
      let r = n.filter(e => e.isAlive && e.altura < 6 && e.estado !== `subsuelo`);
      this.hilos.clear(), this.adornos.clear(), this.brillo.clear();
      for (let n of this.telas) {
        let i = r.filter(e => an(n.forma, e.pos) < oa.margen).map(e => e.pos);
        n.temblor = i.length > 0 ? Math.min(1, n.temblor + t * 4) : Math.max(0, n.temblor - t * 1.5);
        let a = e => xn(e, i);
        this.dibujarHilos(n, a, e), this.dibujarAdornos(n, a, e), this.dibujarBrillo(n, a, e);
        for (let t of i) this.pegarPies(n, t, a, e)
      }
      this.seguirPegados(r, e), this.mecerParados(e)
    }
    dibujarHilos(e, t, n) {
      let r = this.hilos,
        i = e.hilos;
      for (let e of i.nudo) _a(r, e.map(t), n);
      r.stroke({
        width: 1,
        color: V.color,
        alpha: V.nudo
      });
      let a = i.espiral.map(t);
      ra.forEach((t, o) => {
        for (let t = 0; t + 2 < a.length; t += 2) i.rotos.includes(t / 2) || ia(t, e.fase) !== o || U(r, [a[t], a[t + 1], a[t + 2]], n);
        r.stroke({
          width: 1,
          color: V.color,
          alpha: V.espiral * t
        })
      });
      for (let e of i.sueltos) U(r, e.map(t), n);
      r.stroke({
        width: 1,
        color: V.color,
        alpha: V.suelto
      }), ra.forEach((a, o) => {
        i.radios.forEach((i, a) => ia(a * 2, e.fase + 1) === o && U(r, i.map(t), n)), r.stroke({
          width: 1,
          color: V.color,
          alpha: V.radio * a
        })
      });
      for (let i of e.anclas) {
        let e = ha(i.hasta, i.altura, n);
        for (let a of i.desde) ga(r, t(a), e, n)
      }
      r.stroke({
        width: 1,
        color: V.color,
        alpha: V.ancla
      }), _a(r, i.marco.map(t), n), r.stroke({
        width: 1,
        color: V.color,
        alpha: V.marco
      });
      for (let e of i.zigzag) U(r, e.map(t), n);
      r.stroke({
        width: 1,
        color: 15659760,
        alpha: V.zigzag
      })
    }
    dibujarAdornos(e, t, n) {
      let r = this.adornos;
      for (let i of e.hilos.hojas) {
        let [e, a] = ma(t(i.en), n), o = sa[i.color] ?? sa[0], s = i.giro > Math.PI / 2 ? -1 : 1;
        r.rect(e, a, 2, 1).fill(o), r.rect(e + s, a - 1, 2, 1).fill(o), r.rect(e + (s > 0 ? 2 : -1), a - 1, 1, 1).fill(13148240)
      }
      if (e.hilos.presa) {
        let [i, a] = ma(t(e.hilos.presa), n);
        r.rect(i - 1, a - 2, 3, 5).fill(ca.seda), r.rect(i + 1, a - 1, 1, 4).fill(ca.sombra), r.rect(i - 1, a - 2, 1, 1).fill(ca.luz), r.rect(i, a + 3, 1, 1).fill(ca.sombra)
      }
      if (e.arana) {
        let [i, a] = ma(t(e.hilos.centro), n), o = Math.round(Math.sin(this.tiempo * 22) * e.temblor);
        ua.forEach((e, t) => {
          for (let n = 0; n < e.length; n++) {
            let s = da[e[n] ?? `.`];
            s !== void 0 && r.rect(i - 5 + n + o, a - 4 + t, 1, 1).fill(s)
          }
        })
      }
    }
    dibujarBrillo(e, t, n) {
      let r = e.hilos.centro,
        i = this.tiempo * (H.velocidad + e.temblor * H.pisada) + e.fase,
        a = (t, n) => {
          let a = Math.atan2((t.z + n.z) / 2 - r.z, (t.x + n.x) / 2 - r.x),
            o = Math.abs(Math.atan2(Math.sin(a - i), Math.cos(a - i))) / H.ancho;
          if (o >= 1) return -1;
          let s = (1 - o) * (.55 + .45 * e.temblor);
          return Math.min(H.niveles.length - 1, Math.floor(s * H.niveles.length))
        },
        o = H.niveles.map(() => []),
        s = (e, t) => {
          let n = a(e, t);
          n >= 0 && o[n]?.push([e, t])
        };
      for (let [t, n, r] of e.hilos.radios) s(t, n), s(n, r);
      e.hilos.espiral.forEach((t, n) => n > 0 && s(e.hilos.espiral[n - 1] ?? t, t)), e.hilos.marco.forEach((t, n) => s(t, e.hilos.marco[(n + 1) % e.hilos.marco.length] ?? t)), o.forEach((e, r) => {
        if (e.length !== 0) {
          for (let [r, i] of e) U(this.brillo, [t(r), t(i)], n);
          this.brillo.stroke({
            width: 1,
            color: H.color,
            alpha: H.niveles[r] ?? .3
          })
        }
      }), e.hilos.gotas.forEach((r, i) => {
        let a = Math.min(1, Math.max(0, Math.sin(Math.PI * 2 * aa.hz * this.tiempo + i * 2.39 + e.fase)) ** aa.filo);
        if (a < .05) return;
        let [o, s] = ma(t(r), n);
        this.brillo.rect(o, s, 1, 1).fill({
          color: H.color,
          alpha: a
        }), a > aa.cruz && this.brillo.rect(o - 1, s, 3, 1).rect(o, s - 1, 1, 3).fill({
          color: H.color,
          alpha: (a - aa.cruz) * 1.5
        })
      })
    }
    pegarPies(e, t, n, r) {
      let i = [...e.cruces].sort((e, n) => pa(e, t) - pa(n, t)).slice(1, 1 + oa.pegados);
      for (let e of i) U(this.brillo, [t, n(e)], r);
      this.brillo.stroke({
        width: 1,
        color: H.color,
        alpha: .42
      })
    }
    seguirPegados(e, t) {
      for (let t of e) {
        let e = this.telas.find(e => an(e.forma, t.pos) < 0),
          n = this.adentro.get(t);
        if (e) this.adentro.set(t, e), this.pegados.delete(t);
        else if (n) {
          this.adentro.delete(t);
          let e = n.hilos.marco,
            r = e.reduce((e, n) => pa(n, t.pos) < pa(e, t.pos) ? n : e, e[0] ?? t.pos);
          this.pegados.set(t, {
            desde: r
          })
        }
      }
      for (let [e, n] of this.pegados) {
        let r = pa(n.desde, e.pos);
        !e.isAlive || e.altura >= 6 || r > oa.corta ? (this.pegados.delete(e), this.cortar(n.desde, t)) : (U(this.brillo, [n.desde, e.pos], t), this.brillo.stroke({
          width: 1,
          color: H.color,
          alpha: .5 * (1 - r / oa.corta) + .1
        }))
      }
    }
    mecerParados(e) {
      for (let t of this.parados) {
        let n = _(t.en.x, t.en.z, e),
          r = v(t.en.z);
        t.sprite.position.set(Math.round(n.sx), Math.round(n.sy)), t.sprite.scale.set(Math.sign(t.sprite.scale.x) * r, r);
        let i = t.tela?.temblor ?? 0,
          a = Math.sin(this.tiempo * la.velocidad + t.fase) * la.brisa + Math.sin(this.tiempo * 24 + t.fase) * la.sacude * i;
        t.sprite.skew.x = -a * Math.sign(t.sprite.scale.x)
      }
    }
    cortar(e, t) {
      let n = _(e.x, e.z, t),
        r = T();
      this.fx.particles.burst(3, () => ({
        texture: r.spark,
        x: n.sx,
        y: n.sy - 2,
        vx: (Math.random() - .5) * 40,
        vy: -(10 + Math.random() * 20),
        gravity: 60,
        drag: 1.2,
        life: .35 + Math.random() * .15,
        scaleFrom: .06,
        scaleTo: .02,
        alphaFrom: .9,
        alphaTo: 0,
        rotation: 0,
        rotationSpeed: 0,
        stretch: 1,
        tint: V.color,
        depthScale: n.scale
      }))
    }
    destroy() {
      this.hilos.destroy(), this.adornos.destroy(), this.brillo.destroy();
      for (let e of this.parados) e.sprite.destroy()
    }
  };

function pa(e, t) {
  return Math.hypot(e.x - t.x, e.z - t.z)
}

function ma(e, t) {
  let n = _(e.x, e.z, t);
  return [Math.round(n.sx), Math.round(n.sy)]
}

function ha(e, t, n) {
  let r = _(e.x, e.z, n);
  return {
    x: Math.round(r.sx) + .5,
    y: Math.round(r.sy - t * r.scale) + .5
  }
}

function U(e, t, n) {
  t.forEach((t, r) => {
    let i = _(t.x, t.z, n),
      a = Math.round(i.sx) + .5,
      o = Math.round(i.sy) + .5;
    r === 0 ? e.moveTo(a, o) : e.lineTo(a, o)
  })
}

function ga(e, t, n, r) {
  U(e, [t], r), e.lineTo(n.x, n.y)
}

function _a(e, t, n) {
  t.length > 0 && U(e, [...t, t[0]], n)
}
var va = class {
    partes = [];
    constructor(e, t, n, r, i, a) {
      let o = t => e.obstaculos.some(e => e.tipo === t);
      if (e.superficie === `agua` && this.partes.push(new Hr(e, r, i)), e.obstaculos.some(e => e.tipo === `lava` && e.efecto === `veneno`) && this.partes.push(new Di(e, n, r, a)), o(`charco`) && t.telas) {
        let t = new fa(e, n, r, i, a);
        this.partes.push({
          update: (e, n, r) => t.update(e, n, r),
          destroy: () => t.destroy()
        })
      } else o(`charco`) && !t.sinnoh?.mina && this.partes.push(new Zi(e, k(n, `brizna`), i, a));
      if (o(`baldosa`) && this.partes.push(new Gr(e, r, a)), o(`cantero`) && !t.repisas && this.partes.push(new si(e, n, i, a)), e.niebla) {
        let t = new Ri(e, i, a.behind),
          PRa = 0,
          PRt = 0;
        t.capa.visible = !1;
        this.partes.push({
          update: (e, n, r, i, a) => {
            if (PRa < 1) {
              let PRh = performance.now(),
                PRp = PRt ? Math.min(.1, (PRh - PRt) / 1e3) / 1.5 : 0;
              PRt = PRh;
              PRa = Math.min(1, PRa + PRp);
              let PRv = PRa > .001;
              t.capa.visible = PRv;
              for (let PRx of t.capa.filters || []) "alpha" in PRx && (PRx.alpha = PRa);
              if (!PRv) {
                for (let PRg of t.fantasmas) PRg.sprite.visible = !1;
                return
              }
            }
            t.update(e, n, r, a)
          },
          destroy: () => t.destroy()
        })
      }
      if ((e.viento || t.abismo) && !t.rafaga && this.partes.push(new Ki(e, n, r, a)), t.guarida) {
        let i = new gi(e, t.guarida, n, r, a);
        this.partes.push({
          update: (e, t) => i.update(e, t)
        })
      }
      if (o(`sombra`) && this.partes.push(new na(e, r)), o(`cinta`)) {
        let t = new ti(e, r);
        this.partes.push({
          update: (e, n) => t.update(e, n)
        })
      }
      if (t.faro) {
        let n = new li(e, r),
          a = new pi(e, t.faro.pilares, r, i);
        this.partes.push({
          update: (e, t) => {
            n.update(e, t), a.update(e)
          },
          destroy: () => a.destroy()
        })
      }
      if (e.obstaculos.some(e => e.tipo === `cerco` && e.dana === !1)) {
        let t = new mt(e, r, i, a, e => k(n, `esquinero-${e}`));
        this.partes.push({
          update: (e, n) => t.update(e, n),
          destroy: () => t.destroy()
        })
      } else if (o(`cerco`)) {
        let t = new Yr(e, k(n, `poste`), i);
        this.partes.push({
          update: (e, n) => t.update(e, n),
          destroy: () => t.destroy()
        })
      }
      let s = t.muros.filter(e => t.porCodigo?.muros[e.sprite] === `bobina`).flatMap(t => {
        let r = e.obstaculos[t.obstaculo];
        return r ? [{
          obstaculo: r,
          alto: n.piezas[t.sprite]?.alto ?? 40
        }] : []
      });
      if (s.length > 0) {
        let e = new Zr(s, i);
        this.partes.push({
          update: (t, n) => e.update(t, n),
          destroy: () => e.destroy()
        })
      }
      this.partes.push(...PRpartesArenasNuevas(e, t, n, r, i, a))
    }
    get vacio() {
      return this.partes.length === 0
    }
    update(e, t, n, r, i) {
      for (let a of this.partes) a.update(e, t, n, r, i)
    }
    destroy() {
      for (let e of this.partes) e.destroy?.()
    }
  },
  W = {
    vida: .7,
    esperaMax: 2.6,
    escala: .13,
    colores: [16777215, 14217983],
    radio: 6,
    semilla: 24081
  },
  ya = {
    velMin: 30,
    diferencia: 25,
    porSegundo: 40,
    vida: .4,
    color: 15136511
  },
  G = {
    vida: 3.2,
    separacion: 5,
    ancho: 2,
    color: 4157336,
    alpha: .85,
    paso: 5,
    maximo: 480
  },
  ba = {
    porSegundo: 55,
    vida: .55,
    colores: [16777215, 9225450]
  },
  xa = class {
    destellos;
    mapa;
    fx;
    acumulado = new WeakMap;
    ultimaMarca = new WeakMap;
    marcas = [];
    trazo = new E;
    sorteo = 0;
    constructor(e, t, n, r) {
      this.mapa = e, this.fx = r, n.addChild(this.trazo);
      let i = T().spark;
      this.destellos = Dt(e, W.semilla, t, W.radio, !1).map((e, t) => {
        let r = new w(i);
        return r.anchor.set(.5), r.blendMode = `add`, r.tint = W.colores[t % 2 == 0 ? 0 : 1], r.visible = !1, n.addChild(r), {
          en: e,
          sprite: r,
          t: 0,
          espera: Math.random() * W.esperaMax
        }
      })
    }
    update(e, t, n) {
      for (let n of this.destellos) this.destellar(n, e, t);
      for (let r of n) this.estela(r, e, t);
      this.dibujarMarcas(e, t)
    }
    destellar(e, t, n) {
      if (e.espera > 0) {
        e.espera -= t, e.sprite.visible = !1;
        return
      }
      if (e.t += t, e.t >= W.vida) {
        e.t = 0, e.espera = Math.random() * W.esperaMax, e.en = Dt(this.mapa, W.semilla + 1 + ++this.sorteo, 1, W.radio, !1)[0] ?? e.en;
        return
      }
      let r = Math.sin(e.t / W.vida * Math.PI),
        i = _(e.en.x, e.en.z, n),
        a = v(e.en.z);
      e.sprite.position.set(i.sx, i.sy), e.sprite.scale.set(W.escala * a * (.6 + .4 * r)), e.sprite.alpha = r, e.sprite.visible = !0
    }
    estela(e, t, n) {
      if (!e.isAlive || e.estado !== `suelo` || !e.container.visible) return;
      let {
        vel: r,
        pedido: i
      } = e.patinada;
      if (Math.hypot(r.x, r.z) < ya.velMin || Math.hypot(r.x - i.x, r.z - i.z) < ya.diferencia) {
        this.acumulado.set(e, 0), this.ultimaMarca.delete(e);
        return
      }
      this.marcar(e), this.esquirlas(e, r, t, n);
      let a = (this.acumulado.get(e) ?? 0) + t * ya.porSegundo,
        o = _(e.x, e.z, n),
        s = _(e.x + r.x * .1, e.z + r.z * .1, n),
        c = Math.atan2(s.sy - o.sy, s.sx - o.sx),
        l = e.depthScale,
        u = T().streak;
      for (; a >= 1;) {
        --a;
        let e = (Math.random() - .5) * 12 * l;
        this.fx.smoke.spawn({
          texture: u,
          x: o.sx + Math.sin(c) * e,
          y: o.sy - Math.cos(c) * e * .4,
          life: ya.vida,
          scaleFrom: .16 * l,
          scaleTo: .05 * l,
          alphaFrom: .55,
          alphaTo: 0,
          tint: ya.color,
          blend: `add`,
          rotation: c,
          stretch: .3,
          depthScale: l
        })
      }
      this.acumulado.set(e, a)
    }
    marcar(e) {
      let t = {
          x: e.x,
          z: e.z
        },
        n = this.ultimaMarca.get(e);
      n ? Math.hypot(t.x - n.x, t.z - n.z) < G.paso || (this.marcas.push({
        a: n,
        b: t,
        t: 0
      }), this.marcas.length > G.maximo && this.marcas.shift(), this.ultimaMarca.set(e, t)) : this.ultimaMarca.set(e, t)
    }
    esquirlas(e, t, n, r) {
      let i = _(e.x, e.z, r),
        a = e.depthScale,
        o = Math.floor(n * ba.porSegundo + Math.random()),
        s = Math.hypot(t.x, t.z) || 1;
      for (let e = 0; e < o; e++) {
        let n = Math.random() < .5 ? -1 : 1,
          r = -t.z / s * n * (40 + Math.random() * 50) - t.x / s * 30;
        this.fx.particles.spawn({
          texture: T().spark,
          x: i.sx,
          y: i.sy - 2 * a,
          vx: r * a,
          vy: -(50 + Math.random() * 50) * a,
          gravity: 420 * a,
          life: ba.vida,
          scaleFrom: .1 * a,
          scaleTo: .05 * a,
          alphaFrom: 1,
          alphaTo: 0,
          tint: ba.colores[e % 2],
          depthScale: a
        })
      }
    }
    dibujarMarcas(e, t) {
      let n = this.trazo;
      n.clear();
      for (let t = this.marcas.length - 1; t >= 0; t--) {
        let n = this.marcas[t];
        n.t += e, n.t >= G.vida && this.marcas.splice(t, 1)
      }
      for (let e of this.marcas) {
        let r = e.b.x - e.a.x,
          i = e.b.z - e.a.z,
          a = Math.hypot(r, i) || 1,
          o = -i / a * G.separacion,
          s = r / a * G.separacion,
          c = G.alpha * (1 - e.t / G.vida);
        for (let r of [-1, 1]) {
          let i = _(e.a.x + o * r, e.a.z + s * r, t),
            a = _(e.b.x + o * r, e.b.z + s * r, t);
          n.moveTo(i.sx, i.sy).lineTo(a.sx, a.sy).stroke({
            width: G.ancho,
            color: G.color,
            alpha: c
          })
        }
      }
    }
    destroy() {
      for (let e of this.destellos) e.sprite.destroy();
      this.trazo.destroy()
    }
  },
  K = {
    cuadro: .11,
    esperaMin: .8,
    esperaMax: 3.6,
    revienta: 2,
    radio: 10,
    semilla: 45232
  },
  Sa = {
    n: 3,
    colores: [16757575, 16742938]
  },
  Ca = class {
    burbujas;
    cuadros;
    fx;
    constructor(e, t, n, r, i) {
      this.cuadros = n, this.fx = i, this.burbujas = Dt(e, K.semilla, t, K.radio, !0).map(e => {
        let t = new w(n[0]);
        return t.anchor.set(.5, 1), t.visible = !1, r.addChild(t), {
          en: e,
          sprite: t,
          espera: Math.random() * K.esperaMax,
          t: 0
        }
      })
    }
    update(e, t) {
      let n = this.cuadros.length * K.cuadro;
      for (let r of this.burbujas) {
        if (r.espera > 0) {
          r.espera -= e, r.sprite.visible = !1;
          continue
        }
        let i = Math.floor(r.t / K.cuadro);
        r.t += e;
        let a = Math.floor(r.t / K.cuadro);
        if (r.t >= n) {
          r.t = 0, r.espera = K.esperaMin + Math.random() * (K.esperaMax - K.esperaMin), r.sprite.visible = !1;
          continue
        }
        let o = _(r.en.x, r.en.z, t),
          s = v(r.en.z);
        r.sprite.texture = this.cuadros[a] ?? r.sprite.texture, r.sprite.position.set(o.sx, o.sy), r.sprite.scale.set(s), r.sprite.visible = !0, i < K.revienta && a >= K.revienta && this.gotas(o.sx, o.sy, s)
      }
    }
    gotas(e, t, n) {
      let r = T();
      this.fx.particles.burst(Sa.n, () => ({
        texture: r.spark,
        x: e + (Math.random() - .5) * 6 * n,
        y: t - 6 * n,
        vx: (Math.random() - .5) * 40 * n,
        vy: -(50 + Math.random() * 40) * n,
        gravity: 220 * n,
        life: .35 + Math.random() * .15,
        scaleFrom: .1 * n,
        scaleTo: .04 * n,
        alphaFrom: .95,
        alphaTo: .2,
        tint: Sa.colores[Math.random() < .5 ? 0 : 1],
        blend: `add`,
        depthScale: n
      }))
    }
    destroy() {
      for (let e of this.burbujas) e.sprite.destroy()
    }
  },
  wa = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uFase;
uniform float uModo;
uniform vec2 uTam;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec4 s = texture(uTexture, vUV);
  if (s.a < 0.5) { finalColor = vec4(0.0); return; }
  vec3 c = s.rgb / s.a;
  float lum = dot(c, vec3(0.3, 0.55, 0.15));
  vec3 col;
  float k;
  if (uModo < 0.5) {
    float banda = (vUV.x + (1.0 - vUV.y)) * 0.5;
    float t = fract(uTime / 3.6 + uFase);
    float g = 1.0 - smoothstep(0.0, 0.06, abs(banda - (t * 1.6 - 0.3)));
    vec2 texel = floor(vUV * uTam);
    float chispa = step(0.985, hash(texel)) * pow(max(0.0, sin(uTime * 2.3 + hash(texel + 7.0) * 6.2831)), 8.0);
    k = (g * 0.55 + chispa * 0.7) * smoothstep(0.5, 0.85, lum);
    col = vec3(0.86, 0.96, 1.0);
  } else {
    float hot = clamp((c.r - c.b) * 2.4 - 0.5, 0.0, 1.0) * step(0.3, c.r);
    float pulso = 0.5 + 0.5 * sin(uTime * 2.0 + uFase * 6.2831);
    k = hot * (0.2 + 0.5 * pulso);
    col = vec3(1.0, 0.42, 0.08);
  }
  finalColor = vec4(col * k, k);
}
`,
  Ta = class {
    mesh;
    geometry;
    shader;
    u;
    pos = new Float32Array(8);
    constructor(e, t, r) {
      this.geometry = new kt({
        positions: this.pos,
        uvs: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = n.from({
        gl: {
          vertex: At,
          fragment: wa,
          name: `muro-brillo`
        },
        resources: {
          uTexture: e.source,
          uSampler: e.source.style,
          brilloUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uFase: {
              value: r,
              type: `f32`
            },
            uModo: {
              value: t === `destello` ? 0 : 1,
              type: `f32`
            },
            uTam: {
              value: new Float32Array([e.width, e.height]),
              type: `vec2<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.brilloUniforms.uniforms, this.mesh = new Mt({
        geometry: this.geometry,
        shader: this.shader
      }), this.mesh.blendMode = `add`
    }
    draw(e, t, n, r, i) {
      this.pos.set([e, t, n, t, n, r, e, r]), this.geometry.positions = this.pos, this.u.uTime = i
    }
    destroy() {
      this.mesh.destroyed || this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  q = {
    color: 0,
    alpha: .3,
    achatado: .3,
    margen: 1,
    corrimientoX: .3,
    corrimientoY: -.75
  },
  Ea = {
    largo: .42,
    corrimientoX: .18,
    lados: 16
  };

function Da(e, t, n) {
  let r = n / 2,
    i = n * Ea.largo,
    a = t + r,
    o = [];
  for (let e = 0; e <= Ea.lados; e++) {
    let t = e / Ea.lados * Math.PI,
      s = Math.sin(t);
    o.push(a + r * Math.cos(t) + s * n * Ea.corrimientoX, i * s)
  }
  e.poly(o).fill({
    color: q.color,
    alpha: q.alpha
  })
}
var Oa = .32,
  ka = class {
    muros = [];
    silueta = new Ln;
    constructor(e, t, n, r, i) {
      t.forEach((t, a) => {
        let o = e.obstaculos[t.obstaculo];
        if (!o || o.tipo !== `muro` && o.tipo !== `cerco`) throw Error(window.PR_CONSOLA.texto(`muroNoApunta`, [t.sprite, e.id]));
        let s = k(n, t.sprite),
          c = n.piezas[t.sprite]?.pieX ?? s.width / 2,
          l = new w(s);
        l.anchor.set(c / s.width, 1), l.zIndex = Et(o.forma);
        let u = new E,
          d = s.width / 2 + q.margen,
          f = d * q.achatado;
        t.sombraPlana ? Da(u, -c + q.margen, s.width - 2 * q.margen) : u.ellipse(s.width / 2 - c + d * q.corrimientoX, f * q.corrimientoY, d, f).fill({
          color: q.color,
          alpha: q.alpha
        });
        let p = t.brillo ? new Ta(s, t.brillo, a * .37) : null;
        p && (p.mesh.zIndex = l.zIndex + 5e-4), r.addChild(u), i.addChild(l), p && i.addChild(p.mesh), this.muros.push({
          obstaculo: o,
          sprite: l,
          sombra: u,
          brillo: p,
          pieX: c
        })
      }), this.silueta.mesh.zIndex = 0, i.addChild(this.silueta.mesh)
    }
    update(e, t, n) {
      let r = null;
      for (let i of this.muros) {
        let a = i.obstaculo.forma,
          o = Tt(a),
          s = _(o.x, o.z, e),
          c = v(o.z);
        i.sprite.position.set(s.sx, s.sy), i.sprite.scale.set(c);
        let l = h(a);
        i.sombra.position.set(s.sx, s.sy), i.sombra.scale.set(c);
        let u = i.sprite.texture,
          d = Ct(o, u.width, u.height, i.pieX, e);
        i.brillo?.draw(d.x0, d.y0, d.x1, d.y1, t), n && this.tapaA(i, d, n) && (!r || i.sprite.zIndex > r.orden) && (r = {
          z: l.z,
          orden: i.sprite.zIndex
        })
      }
      this.dibujarSilueta(n, r, t)
    }
    tapaA(e, t, n) {
      let r = n.feetScreenPoint,
        i = Math.max(8, (r.y - n.bodyScreenPoint.y) * 2);
      return Ot(h(e.obstaculo.forma).z, t, n.z, r, i)
    }
    dibujarSilueta(e, t, n) {
      if (!e || !t || !e.isAlive || !e.container.visible || e.container.alpha < .99 || e.estado === `subsuelo`) {
        this.silueta.hide();
        return
      }
      this.silueta.mesh.zIndex = t.orden + .001;
      let r = e.spriteScreenCenter,
        i = e.renderScale;
      this.silueta.draw({
        cx: r.x,
        cy: r.y,
        scaleX: i.x,
        scaleY: i.y,
        texture: e.currentTexture,
        time: n,
        alpha: Oa,
        hit: 0,
        dissolve: 0
      })
    }
    destroy() {
      for (let e of this.muros) e.sprite.destroy(), e.sombra.destroy(), e.brillo?.destroy();
      this.silueta.destroy()
    }
  };

function Aa(e) {
  let t = e.source;
  e.destroy(!1), typeof requestAnimationFrame == `function` ? requestAnimationFrame(() => requestAnimationFrame(() => t.destroy())) : t.destroy()
}
var ja = 14,
  Ma = class {
    piso = new C;
    mallas = [];
    calcos = [];
    texturaDeFisuras = null;
    muros;
    burbujas = null;
    hielo = null;
    gimnasio = null;
    tiempo = 0;
    constructor(e, t, n, r, i) {
      if (t.hielo && this.agregarMalla(k(n, t.hielo.escarcha), Na(e, n.piezas[t.hielo.escarcha]?.ancho ?? 1, n.piezas[t.hielo.escarcha]?.alto ?? 1)), t.suelo && this.agregarCapa(n, t.suelo), t.pasarelas && this.armarPasarelas(t, n), t.marcas && this.agregarCapa(n, t.marcas), t.lineaDelMedio) {
        let r = k(n, t.lineaDelMedio);
        this.agregarMalla(r, I({
          a: `z`,
          eje: 0,
          altoTex: r.width,
          filaEje: Math.floor(r.width / 2)
        }, 0, e.depth, r.height))
      }
      t.zonas && this.agregarCapa(n, t.zonas), this.texturaDeFisuras = this.agregarFisuras(e, t, n);
      for (let e of t.calcos) this.agregarCalco(k(n, e.textura), e.centro);
      let a = [];
      for (let r of t.sueltas) {
        let i = k(n, r.textura),
          o = Dt(e, r.semilla, r.cantidad, ja, !!t.lava, r.separacion, a);
        for (let e of o) this.agregarCalco(i, e);
        a.push(...o)
      }
      this.muros = new ka(e, t.muros, n, this.piso, r), t.lava && (this.burbujas = new Ca(e, t.lava.burbujas, zr(n, `burbuja`), this.piso, i)), t.hielo && (this.hielo = new xa(e, t.hielo.destellos, this.piso, i));
      let o = new va(e, t, n, this.piso, r, i);
      o.vacio || (this.gimnasio = o)
    }
    update(e, t, n, r, i) {
      this.tiempo = (this.tiempo + t) % 3600;
      for (let t of this.mallas) t.update(e);
      for (let t of this.calcos) t.update(e);
      this.muros.update(e, this.tiempo, r), this.burbujas?.update(t, e), this.hielo?.update(t, e, n), this.gimnasio?.update(e, t, n, i, r)
    }
    destroy() {
      this.muros.destroy(), this.burbujas?.destroy(), this.hielo?.destroy(), this.gimnasio?.destroy(), this.piso.destroy({
        children: !0
      }), this.texturaDeFisuras && Aa(this.texturaDeFisuras)
    }
    agregarFisuras(e, t, n) {
      let r = Fa(n.piezas[t.suelo ?? `piso`]?.oscuro),
        {
          brasa: i,
          finas: a
        } = t.fisuras,
        s = {
          oscuro: r,
          claro: En(r),
          ...i === void 0 ? {} : {
            brasa: Fa(i)
          },
          ...a ? {
            finas: a
          } : {}
        },
        c = kn(Ir(e, t), t.fisuras.semilla, s);
      if (!c) return null;
      let l = o.from(Xt(c.lienzo));
      return l.source.scaleMode = `nearest`, this.agregarMalla(l, [F(c.x0, c.x0 + c.lienzo.ancho, c.zMax - c.lienzo.alto, c.zMax)]), l
    }
    agregarCapa(e, t) {
      let n = k(e, t),
        r = e.piezas[t];
      if (r?.x0 === void 0 || r.zMax === void 0) throw Error(window.PR_CONSOLA.texto(`capaSinLugar`, [t]));
      this.agregarMalla(n, [F(r.x0, r.x0 + n.width, r.zMax - n.height, r.zMax)])
    }
    agregarMalla(e, t) {
      let n = new P(e, t);
      this.mallas.push(n), this.piso.addChild(n.mesh)
    }
    agregarCalco(e, t) {
      let n = new on(e, t, e.width);
      this.calcos.push(n), this.piso.addChild(n.sprite)
    }
    armarPasarelas(e, t) {
      let n = k(t, `pasarela`),
        r = t.piezas.pasarela,
        i = Math.round(((r?.firmeDesde ?? 0) + (r?.firmeHasta ?? n.height)) / 2),
        a = k(t, `pasarela-extremo`),
        o = a.width,
        s = [],
        c = [];
      for (let t of e.pasarelas ?? []) {
        let e = {
          a: t.a,
          eje: t.eje,
          altoTex: n.height,
          filaEje: i
        };
        c.push(ei(e, t.desde, t.desde + o, 0, 1), ei(e, t.hasta - o, t.hasta, 1, 0)), s.push(...I(e, t.desde + o, t.hasta - o, n.width))
      }
      this.agregarMalla(n, s), this.agregarMalla(a, c)
    }
  };

function Na(e, t, n) {
  let r = e.halfWidth,
    i = e.depth,
    a = (e, t) => ({
      a: e,
      eje: t,
      altoTex: n,
      filaEje: 0
    }),
    o = I(a(`x`, i), -r, r, t).map(Pa),
    s = I(a(`x`, n), -r, r, t),
    c = I(a(`z`, -r), 0, i, t).map(Pa),
    l = I(a(`z`, r - n), 0, i, t);
  return [...o, ...s, ...c, ...l]
}

function Pa(e) {
  let [t, n, r, i] = e.uv;
  return {
    mundo: e.mundo,
    uv: [{
      x: t.x,
      z: 1 - t.z
    }, {
      x: n.x,
      z: 1 - n.z
    }, {
      x: r.x,
      z: 1 - r.z
    }, {
      x: i.x,
      z: 1 - i.z
    }]
  }
}

function Fa(e) {
  return e && /^#[0-9a-f]{6}$/i.test(e) ? Number.parseInt(e.slice(1), 16) : 3158064
}
async function Ia(e, t, n = ne) {
  let r = new C;
  r.sortableChildren = !0;
  let i = new zt(t, r, new Ar(e.renderer)),
    a = [],
    o = await La(n);
  T();
  let s = new vt,
    {
      arena: c,
      escenario: l
    } = Ra(n, o, r, s),
    u = new C;
  u.addChild(c.back, c.floor, s.floor, s.behind, r, s.world, c.front);
  let d = [O, `bot`, `aliado2`, `bot2`, `aliado3`, `bot3`, `aliado4`, `bot4`].map(e => ({
    id: e,
    inset: new ur
  }));
  e.stage.addChild(u, s.overlay, ...d.map(e => e.inset.container));
  let f = new dt;
  s.floor.addChild(f.container);
  let p = new en;
  s.world.addChild(p.container), e.stage.filterArea = e.screen;
  let m = new Yn,
    m2 = new Yn;
  return s.floor.addChild(m.piso, m2.piso), s.world.addChild(m.tira, m2.tira), {
    world: r,
    roster: i,
    actors: a,
    arena: c,
    mapa: n,
    escenario: l,
    fx: s,
    diorama: u,
    retratos: d,
    aimIndicator: f,
    aimAura: p,
    picker: m,
    pickerP2: m2,
    gesto: new br
  }
}
var PRtex = [];

function La(e) {
  let t = wt(e);
  return Promise.all([gn(e), t ? Lr(t, e) : null]).then(r => (PRtex = [...Object.values(r[0] ?? {}), ...Object.values(r[1]?.texturas ?? {})], r))
}

function PRsoltarTexturas() {
  let u = [...new Set(PRtex.map(e => e?.source?._sourceOrigin).filter(Boolean))];
  PRtex = [], window.__PR_ARENA_CACHE?.limpiar();
  for (let e of u) try {
    let t = new URL(e, location.href);
    for (let n of new Set([e, t.href, t.pathname + t.search])) delete xt.loader.promiseCache[n], xt.cache.has(n) && xt.cache.remove(n)
  } catch (t) {
    window.PR_CONSOLA.warn(`noCache`, null, e, t)
  }
  return Promise.resolve()
}

function Ra(e, [t, n], r, i) {
  let a = wt(e),
    o = new Cn(t, e),
    s = a && n ? new Ma(e, a, n, r, i) : null;
  s && o.floor.addChild(s.piso);
  if (!e.niebla) {
    let PRn = null,
      PRa = 0,
      PRt = 0,
      PRf = {
        update: (c1, c2, c3, c4) => {
          let PRon = !!window.__PR_NIEBLA_CLIMA;
          if (PRon && !PRn) PRn = new Ri(e, r, i.behind);
          if (!PRn) return;
          let PRh = performance.now(),
            PRp = PRt ? Math.min(.1, (PRh - PRt) / 1e3) / 1.5 : 0;
          PRt = PRh;
          PRa = PRon ? Math.min(1, PRa + PRp) : Math.max(0, PRa - PRp);
          let PRv = PRa > 0.001;
          PRn.capa.visible = PRv;
          for (let PRx of PRn.capa.filters || []) "alpha" in PRx && (PRx.alpha = PRa);
          for (let PRg of PRn.fantasmas) PRg.sprite.visible = PRv;
          if (PRv) PRn.update(c1, c2, c3, c4);
          else
            for (let PRs of PRn.siluetas) PRs && (PRs.visible = !1)
        },
        destroy: () => {
          PRn && PRn.destroy(), PRn = null
        }
      };
    if (s) {
      let PRu = s.update.bind(s),
        PRd = s.destroy ? s.destroy.bind(s) : () => {};
      s.update = (...PRa) => {
        PRu(...PRa), PRf.update(...PRa)
      }, s.destroy = () => {
        PRd(), PRf.destroy()
      }
    } else s = PRf
  }
  return {
    arena: o,
    escenario: s
  }
}
async function za(e, t, n = async e => e()) {
  let o = e.diorama,
    s = e.arena;
  if (s) {
    e.prLugares = [s.back, s.floor, s.front].map(e => o.getChildIndex(e));
    for (let e of [s.back, s.floor, s.front]) o.removeChild(e);
    e.escenario?.destroy(), s.destroy(), e.arena = null, e.escenario = null
  }
  await PRsoltarTexturas();
  let r = await La(t),
    {
      arena: i,
      escenario: a
    } = await n(() => Ra(t, r, e.world, e.fx)),
    l = e.prLugares ?? [0, 1, 2];
  [
    [i.back, l[0]],
    [i.floor, l[1]],
    [i.front, l[2]]
  ].sort((e, t) => e[1] - t[1]).forEach(([e, t]) => o.addChildAt(e, Math.min(t, o.children.length)));
  e.arena = i, e.escenario = a, e.mapa = t
}
var Ba = 4e3;
async function Va(e, t) {
  let n = _t(e),
    r;
  try {
    r = await t()
  } finally {
    n?.soltar()
  }
  return {
    valor: r,
    async calentar(t) {
      let r = performance.now() + Ba;
      for (; n && n.pendientes > 0 && performance.now() < r;) n.recoger(), n.pendientes > 0 && await ht();
      let i = ut.create({
        width: g.width,
        height: g.height
      });
      try {
        e.render({
          container: t,
          target: i,
          clear: !0
        })
      } finally {
        i.destroy(!0)
      }
    }
  }
}

function Ha(e, t) {
  e.hidden = t === null, e.replaceChildren(...t ? [x(`span`, {
    class: `apodo contorno-txt`
  }, t.apodo), t.bot ? x(`span`, {
    class: `chip-bot`
  }, t.bot) : ``] : [])
}
var Ua = 1.4,
  Wa = 2;

function Ga(e, t) {
  let n = b().hud;
  return t ? e.cambiando ? {
    texto: n.cambiando,
    listo: !1
  } : e.espera > 0 ? {
    texto: `${e.enCombate?n.enCombate:n.cambioEn}${S(e.espera)}`,
    listo: !1
  } : {
    texto: n.listo,
    listo: !0
  } : {
    texto: n.sinCambios,
    listo: !1
  }
}

function Ka(e) {
  return e.map(e => `${e.key}:${Math.round(40*Ye(e.hp,e.maxHp))}:${+!!e.ko}:${+!!e.activo}:${+!!e.elegido}`).join(`,`)
}
var qa = e => e.map(e => `${e.key}:${+!!e.shiny}:${+!!e.ko}:${+!!e.activo}:${+!!e.elegido}`).join(`,`),
  Ja = e => e ? `${e.key}|${+!!e.shiny}|${e.nombre}|${e.estados.join(`.`)}|${e.objeto??``}|${e.maxHp??``}|${e.tipoTera??``}|${(e.tipos||[]).join(`.`)}` : ``;

function Ya(e) {
  let t = Ht[e];
  return t ? Ut(t) : String(e + 1)
}
var Xa = class {
  el;
  propio = null;
  rival = null;
  aliado = null;
  rivalAliado = null;
  equipoEl = x(`div`, {
    class: `equipo`
  });
  equipoAliadoEl = x(`div`, {
    class: `equipo aliado`
  });
  bancoEl = x(`div`, {
    class: `equipo`
  });
  bancoAliadoEl = x(`div`, {
    class: `equipo aliado`
  });
  bancoIzqEl = x(`div`, {
    class: `equipo`
  });
  movsEl = x(`div`, {
    class: `movs`
  });
  movsP2El = x(`div`, {
    class: `movs movs-p2`,
    hidden: ``
  });
  cambioEl = x(`div`, {
    class: `zona-cambio`
  });
  avisoEl = x(`div`, {
    class: `aviso-hud`,
    hidden: ``
  });
  objetoEl = x(`div`, {
    class: `objeto-activado`,
    hidden: ``
  });
  objetoHasta = 0;
  chipsCampoEl = x(`div`, {
    class: `chips-campo`
  });
  arenaEl = x(`div`, {
    class: `chip-arena`,
    hidden: ``
  });
  climaEl = x(`div`, {
    class: `chip-clima`,
    hidden: ``
  });
  terrenoEl = x(`div`, {
    class: `chip-terreno`,
    hidden: ``
  });
  salaEl = x(`div`, {
    class: `chip-sala`,
    hidden: ``
  });
  duenoIzqEl = x(`div`, {
    class: `dueno-lado propio`,
    hidden: ``
  });
  duenoDerEl = x(`div`, {
    class: `dueno-lado rival`,
    hidden: ``
  });
  tarjetas = [];
  tarjetasP2 = [];
  esquiva = null;
  esquivaP2 = null;
  claves = {
    equipo: ``,
    estructura: ``,
    banco: ``,
    bancoEstructura: ``,
    bancoIzq: ``,
    equipoAliado: ``,
    estructuraAliado: ``,
    bancoAliado: ``,
    movs: ``,
    movsP2: ``,
    cambio: ``,
    cambioEstructura: ``
  };
  minis = [];
  minisAliado = [];
  minisRival = [];
  cambioVivo = null;
  avisoHasta = 0;
  sucio = !1;
  constructor() {
    this.el = x(`div`, {
      class: `escenario hud-a`,
      "aria-hidden": `true`
    }, this.movsEl, this.movsP2El, this.cambioEl, this.avisoEl, this.objetoEl, this.chipsCampoEl, this.duenoIzqEl, this.duenoDerEl)
  }
  ponerDuenos(e, t) {
    Ha(this.duenoIzqEl, e), Ha(this.duenoDerEl, t)
  }
  anunciarObjeto(e) {
    let t = fe(e);
    t && (this.objetoHasta = performance.now() + Wa * 1e3, this.objetoEl.replaceChildren(Kt(e, 2) ?? ``, x(`span`, {}, b().hud.objetoActivado(he(t).toUpperCase()))), this.objetoEl.hidden = !1)
  }
  ponerArena(e) {
    this._ensureChips(), this.arenaEl.hidden = e === null, this.arenaEl.textContent = e === null ? `` : b().hud.arena(e)
  }
  ponerClima(e, s) {
    this.ponerCampo({
      clima: {
        id: e || null,
        queda: s || 0
      },
      terreno: {
        id: null,
        queda: 0
      },
      sala: {
        id: null,
        queda: 0
      }
    })
  }
  ponerCampo(m) {
    this._ensureChips();
    let h = b().hud;
    let chip = (el, fn, fila) => {
      if (!fila || !fila.id || !fn) {
        el.hidden = !0, el.textContent = ``;
        return
      }
      // The field's name: section "fields"
      let n = fn(window.PR_IDIOMA.t(`fields.${fila.id}.nombre`) ?? fila.id) + (fila.queda > 0 ? ` · ${Math.ceil(fila.queda)}` : ``);
      el.hidden = !1, el.textContent !== n && (el.textContent = n)
    };
    chip(this.climaEl, h.clima, m && m.clima);
    chip(this.terrenoEl, h.terreno, m && m.terreno);
    chip(this.salaEl, h.sala, m && m.sala)
  }
  _ensureChips() {
    if (this._chipsOk) return;
    this._chipsOk = !0;
    this.chipsCampoEl.append(this.arenaEl, this.climaEl, this.terrenoEl, this.salaEl)
  }
  avisar(e, t = Ua, n = `normal`) {
    this.avisoHasta = performance.now() + t * 1e3, this.avisoEl.textContent = e, this.avisoEl.classList.toggle(`fuerte`, n === `fuerte`), this.avisoEl.hidden = !1
  }
  limpiar() {
    this.propio?.raiz.remove(), this.rival?.raiz.remove(), this.aliado?.raiz.remove(), this.rivalAliado?.raiz.remove(), this.propio = null, this.rival = null, this.aliado = null, this.rivalAliado = null, this.tarjetas = [], this.esquiva = null, this.movsEl.replaceChildren(), this.cambioEl.replaceChildren(), this.claves = {
      equipo: ``,
      estructura: ``,
      banco: ``,
      bancoIzq: ``,
      equipoAliado: ``,
      estructuraAliado: ``,
      bancoAliado: ``,
      movs: ``,
      cambio: ``,
      cambioEstructura: ``
    }, this.minis = [], this.minisAliado = [], this.cambioVivo = null, this.avisoEl.hidden = !0, this.objetoEl.hidden = !0, this.climaEl.hidden = !0
  }
  render(e, t) {
    if (e.espejo) return this.renderEspejo(e, t);
    e = {
      ...e,
      propio: e.propioVista ?? e.propio,
      aliado: e.aliadoVista ?? e.aliado,
      equipo: e.equipoVista ?? e.equipo
    };
    this.renderPropio(e, t), this.renderRival(e, t), this.renderAliados(e, t), this.renderMovimientos(e), this.renderCambio(e), this.cerrarCuadro()
  }
  renderEspejo(e, t) {
    e = {
      ...e,
      equipo: e.equipoVista ?? e.equipo
    };
    this.propio = this.fichaEnPorcentaje(this.propio, e.rival, e.bancoRival, !1, this.bancoIzqEl, `bancoIzq`, t);
    this.bancoEl.classList.add(`con-minis`);
    this.rival = this.fichaConMinisRival(this.rival, e.propio, e.equipo, this.bancoEl, `banco`, t);
    this.renderAliadosEspejo(e, t), this.renderMovimientos(e), this.renderCambio(e), this.cerrarCuadro()
  }
  renderAliadosEspejo(e, t) {
    let hay = !!(e.aliado && e.aliado.propio),
      hayR = !!(e.rivalAliado && e.rivalAliado.rival);
    this.rival?.raiz.classList.toggle(`con-aliado`, hay), this.propio?.raiz.classList.toggle(`con-aliado`, hayR);
    if (hay) {
      let f = e.aliado.propio,
        n = Ja(f);
      (!this.aliado || this.aliado.clave !== n || !this.aliado.raiz.classList.contains(`rival`)) ? (this.aliado?.raiz.remove(), this.aliado = this.lado(f, !0, n, !1, !0), this.rival?.raiz.append(this.aliado.raiz)) : this.aliado.raiz.parentElement !== this.rival?.raiz && this.rival?.raiz.append(this.aliado.raiz);
      let r = this.aliado;
      r.barra.pintar(Ye(f.hp, f.maxHp), t);
      let i = String(Je(f.hp));
      r.numero.firstChild?.textContent !== i && (r.numero.firstChild.textContent = i);
      let m = `/${Je(f.maxHp)}`;
      r.numero.lastChild && r.numero.lastChild.textContent !== m && (r.numero.lastChild.textContent = m)
    } else {
      this.aliado?.raiz.remove(), this.aliado = null
    }
    if (hayR) {
      let f = e.rivalAliado.rival,
        n = Ja(f);
      (!this.rivalAliado || this.rivalAliado.clave !== n || !this.rivalAliado.raiz.classList.contains(`propio`)) ? (this.rivalAliado?.raiz.remove(), this.rivalAliado = this.lado(f, !1, n, !0, !0), this.propio?.raiz.append(this.rivalAliado.raiz)) : this.rivalAliado.raiz.parentElement !== this.propio?.raiz && this.propio?.raiz.append(this.rivalAliado.raiz);
      let r = this.rivalAliado;
      r.barra.pintar(f.vida, t);
      let i = Xe(f.vida);
      r.numero.textContent !== i && (r.numero.textContent = i)
    } else {
      this.rivalAliado?.raiz.remove(), this.rivalAliado = null
    }
  }
  renderEspectador(e, t) {
    this.propio = this.fichaEnPorcentaje(this.propio, e.izquierda, e.bancoIzquierda, !1, this.bancoIzqEl, `bancoIzq`, t), this.rival = this.fichaEnPorcentaje(this.rival, e.derecha, e.bancoDerecha, !0, this.bancoEl, `banco`, t);
    let hay = !!e.izquierdaAliado,
      hayR = !!e.derechaAliado;
    this.propio?.raiz.classList.toggle(`con-aliado`, hay), this.rival?.raiz.classList.toggle(`con-aliado`, hayR);
    if (hay) {
      let n = Ja(e.izquierdaAliado);
      (!this.aliado || this.aliado.clave !== n) ? (this.aliado?.raiz.remove(), this.aliado = this.lado(e.izquierdaAliado, !1, n, !0, !0), this.propio?.raiz.append(this.aliado.raiz)) : this.aliado.raiz.parentElement !== this.propio?.raiz && this.propio?.raiz.append(this.aliado.raiz);
      this.aliado.barra.pintar(e.izquierdaAliado.vida, t);
      let i = Xe(e.izquierdaAliado.vida);
      this.aliado.numero.textContent !== i && (this.aliado.numero.textContent = i)
    } else {
      this.aliado?.raiz.remove(), this.aliado = null
    }
    if (hayR) {
      let n = Ja(e.derechaAliado);
      (!this.rivalAliado || this.rivalAliado.clave !== n) ? (this.rivalAliado?.raiz.remove(), this.rivalAliado = this.lado(e.derechaAliado, !0, n, !0, !0), this.rival?.raiz.append(this.rivalAliado.raiz)) : this.rivalAliado.raiz.parentElement !== this.rival?.raiz && this.rival?.raiz.append(this.rivalAliado.raiz);
      this.rivalAliado.barra.pintar(e.derechaAliado.vida, t);
      let i = Xe(e.derechaAliado.vida);
      this.rivalAliado.numero.textContent !== i && (this.rivalAliado.numero.textContent = i)
    } else {
      this.rivalAliado?.raiz.remove(), this.rivalAliado = null
    }
    this.cerrarCuadro()
  }
  cerrarCuadro() {
    !this.avisoEl.hidden && performance.now() >= this.avisoHasta && (this.avisoEl.hidden = !0), !this.objetoEl.hidden && performance.now() >= this.objetoHasta && (this.objetoEl.hidden = !0), this.sucio && (this.sucio = !1, je(this.el))
  }
  renderPropio(e, t) {
    e = {
      ...e,
      equipo: e.equipoVista ?? e.equipo
    };
    let n = Ja(e.propio);
    (!this.propio || this.propio.clave !== n) && (this.propio?.raiz.remove(), this.propio = this.lado(e.propio, !1, n), this.propio.raiz.append(this.equipoEl), this.el.prepend(this.propio.raiz), this.claves.equipo = ``, this.claves.estructura = ``);
    let r = this.propio;
    r.barra.pintar(Ye(e.propio.hp, e.propio.maxHp), t);
    let i = String(Je(e.propio.hp));
    r.numero.firstChild?.textContent !== i && (r.numero.firstChild.textContent = i);
    let maxTxt = `/${Je(e.propio.maxHp)}`;
    r.numero.lastChild && r.numero.lastChild.textContent !== maxTxt && (r.numero.lastChild.textContent = maxTxt);
    let a = e.propio.etapas.map(e => `${e.txt}${e.n}`).join(`,`);
    a !== r.etapasClave && r.etapasEl && (r.etapasClave = a, r.etapasEl.replaceChildren(...We(e.propio.etapas)));
    let o = Ka(e.equipo);
    if (o !== this.claves.equipo) {
      this.claves.equipo = o;
      let t = qa(e.equipo);
      t === this.claves.estructura ? e.equipo.forEach((e, t) => {
        let n = this.minis[t];
        n && Pe(n, e.hp, e.maxHp)
      }) : (this.claves.estructura = t, this.minis = e.equipo.map(e => e.ko ? null : qe(e.hp, e.maxHp)), this.equipoEl.replaceChildren(...e.equipo.map((e, t) => x(`div`, {
        class: `hueco-miembro`
      }, x(`div`, {
        class: `miembro${e.activo?` activo`:``}${e.elegido?` elegido`:``}${e.ko?` ko`:``}`,
        "data-forma": `/ /`
      }, qt(e.key, `propio`, 1, e.shiny === !0), this.minis[t] ?? x(`span`, {
        class: `x`
      }, `×`)), e.elegido && !e.activo ? x(`span`, {
        class: `sobre`
      }, Ne(Oe, `#19e6ff`, 1)) : null))), this.sucio = !0)
    }
  }
  renderRival(e, t) {
    e.bancoRivalMinis ? (this.bancoEl.classList.add(`con-minis`), this.rival = this.fichaConMinisRival(this.rival, e.rival, e.bancoRival, this.bancoEl, `banco`, t)) : (this.bancoEl.classList.remove(`con-minis`), this.claves.bancoEstructura = ``, this.rival = this.fichaEnPorcentaje(this.rival, e.rival, e.bancoRival, !0, this.bancoEl, `banco`, t))
  }
  fichaConMinisRival(e, t, n, i, a, o) {
    let num = t != null && t.hp != null && t.maxHp != null,
      s = Ja(t),
      c = e;
    if ((!c || c.clave !== s) && (c?.raiz.remove(), c = t ? this.lado(t, !0, s, !num) : null, c && (c.raiz.append(i), this.el.prepend(c.raiz)), this.claves[a] = ``, this.claves.bancoEstructura = ``), !c || !t) return c;
    if (num) {
      c.barra.pintar(Ye(t.hp, t.maxHp), o);
      let hpTxt = String(Je(t.hp));
      c.numero.firstChild?.textContent !== hpTxt && (c.numero.firstChild.textContent = hpTxt);
      let maxTxt = `/${Je(t.maxHp)}`;
      c.numero.lastChild && c.numero.lastChild.textContent !== maxTxt && (c.numero.lastChild.textContent = maxTxt)
    } else {
      c.barra.pintar(t.vida, o);
      let l = Xe(t.vida);
      c.numero.textContent !== l && (c.numero.textContent = l)
    }
    let u = Ka(n);
    if (u !== this.claves[a]) {
      this.claves[a] = u;
      let est = qa(n);
      est === this.claves.bancoEstructura ? n.forEach((mon, idx) => {
        let m = this.minisRival[idx];
        m && Pe(m, mon.hp, mon.maxHp)
      }) : (this.claves.bancoEstructura = est, this.minisRival = n.map(mon => mon.ko ? null : qe(mon.hp, mon.maxHp)), i.replaceChildren(...n.map((mon, idx) => x(`div`, {
        class: `hueco-miembro`
      }, x(`div`, {
        class: `miembro${mon.activo?` activo`:``}${mon.elegido?` elegido`:``}${mon.ko?` ko`:``}`,
        "data-forma": `\\ \\`
      }, qt(mon.key, `rival`, 1, mon.shiny === !0), this.minisRival[idx] ?? x(`span`, {
        class: `x`
      }, `×`)), mon.elegido && !mon.activo ? x(`span`, {
        class: `sobre`
      }, Ne(Oe, `#19e6ff`, 1)) : null))), this.sucio = !0)
    }
    return c
  }
  fichaEnPorcentaje(e, t, n, r, i, a, o, al = !1) {
    let s = Ja(t),
      c = e;
    if ((!c || c.clave !== s) && (c?.raiz.remove(), c = t ? this.lado(t, r, s, !0, al) : null, c && (c.raiz.append(i), al || this.el.prepend(c.raiz)), this.claves[a] = ``), !c || !t) return c;
    c.raiz.classList.toggle(`en-niebla`, t.enNiebla === !0), c.barra.pintar(t.vida, o);
    let l = Xe(t.vida);
    c.numero.textContent !== l && (c.numero.textContent = l);
    let u = n.map(e => `${+!!e.ko}${+!!e.activo}`).join(`,`);
    return u !== this.claves[a] && (this.claves[a] = u, i.replaceChildren(...n.map(e => Ve(e, 1)))), c
  }
  lado(e, t, n, r = t, al = !1) {
    let i = al ? t ? `/ |` : `| \\` : t ? `\\ |` : `| /`,
      a = _e(t, 12, 10, 10),
      o = r ? x(`span`, {
        class: `ps dato10`
      }, ``) : x(`span`, {
        class: `ps dato10`
      }, ``, x(`small`, {}, ``)),
      s = t ? null : x(`span`, {
        class: `etapas`
      }),
      c = x(`div`, {
        class: al ? `panel-aliado ${t?`rival`:`propio`}` : `lado ${t?`rival`:`propio`}`
      }, x(`div`, {
        class: `ficha${al?` aliado`:``}`,
        "data-forma": i
      }, x(`div`, {
        class: `placa`
      }, x(`span`, {
        class: `nombre`
      }, e.nombre), x(`span`, {
        class: `nivel`
      }, x(`small`, {}, b().hud.nivel), x(`b`, {
        class: `dato10`
      }, String(e.nivel))), e.objeto ? x(`span`, {
        class: `objeto-hud`
      }, Kt(e.objeto, 2)) : null), x(`div`, {
        class: `fila-vida`
      }, a.el, o), x(`div`, {
        class: `abajo`
      }, ...e.tipos.map(t => {
        let n = Ue(t);
        return e.tipoTera && t !== e.tipoTera && n.classList.add(`tera-tenue`), n
      }), ...e.estados.map(Be), s)), x(`span`, {
        class: `sprite-lado`
      }, qt(e.key, t ? `rival` : `propio`, 2, e.shiny === !0)));
    return !r && `maxHp` in e && (o.lastChild.textContent = `/${Je(e.maxHp)}`), this.sucio = !0, {
      raiz: c,
      barra: a,
      numero: o,
      clave: n,
      etapasEl: s,
      etapasClave: ``
    }
  }
  renderAliados(e, t) {
    let hay = !!(e.aliado && e.aliado.propio),
      hayR = !!(e.rivalAliado && e.rivalAliado.rival);
    this.propio?.raiz.classList.toggle(`con-aliado`, hay), this.rival?.raiz.classList.toggle(`con-aliado`, hayR);
    if (hay) {
      let n = Ja(e.aliado.propio);
      (!this.aliado || this.aliado.clave !== n) ? (this.aliado?.raiz.remove(), this.aliado = this.lado(e.aliado.propio, !1, n, !1, !0), this.propio?.raiz.append(this.aliado.raiz)) : this.aliado.raiz.parentElement !== this.propio?.raiz && this.propio?.raiz.append(this.aliado.raiz);
      let r = this.aliado;
      r.barra.pintar(Ye(e.aliado.propio.hp, e.aliado.propio.maxHp), t);
      let i = String(Je(e.aliado.propio.hp));
      r.numero.firstChild?.textContent !== i && (r.numero.firstChild.textContent = i);
      let a = e.aliado.propio.etapas.map(e => `${e.txt}${e.n}`).join(`,`);
      a !== r.etapasClave && r.etapasEl && (r.etapasClave = a, r.etapasEl.replaceChildren(...We(e.aliado.propio.etapas)))
    } else {
      this.aliado?.raiz.remove(), this.aliado = null
    }
    if (hayR) {
      let riv = e.rivalAliado.rival,
        num = riv.hp != null && riv.maxHp != null,
        n = Ja(riv);
      (!this.rivalAliado || this.rivalAliado.clave !== n) ? (this.rivalAliado?.raiz.remove(), this.rivalAliado = this.lado(riv, !0, n, !num, !0), this.rival?.raiz.append(this.rivalAliado.raiz)) : this.rivalAliado.raiz.parentElement !== this.rival?.raiz && this.rival?.raiz.append(this.rivalAliado.raiz);
      let r = this.rivalAliado;
      if (num) {
        r.barra.pintar(Ye(riv.hp, riv.maxHp), t);
        let hpTxt = String(Je(riv.hp));
        r.numero.firstChild?.textContent !== hpTxt && (r.numero.firstChild.textContent = hpTxt);
        let maxTxt = `/${Je(riv.maxHp)}`;
        r.numero.lastChild && r.numero.lastChild.textContent !== maxTxt && (r.numero.lastChild.textContent = maxTxt)
      } else {
        r.barra.pintar(riv.vida, t);
        let i = Xe(riv.vida);
        r.numero.textContent !== i && (r.numero.textContent = i)
      }
    } else {
      this.rivalAliado?.raiz.remove(), this.rivalAliado = null
    }
  }
  renderMovimientos(e) {
    this.el.classList.toggle(`multi`, !!e.multi);
    this.fijarDisp(this.movsEl, e.multi ? e.dispP1 : null);
    let t = `${e.movimientos.map(e=>`${e.id}:${e.cargasMax??1}`).join(`,`)}|${e.seleccionado}|${e.esquiva?e.esquiva.cooldownTotal+`:`+(e.esquiva.cargasMax??1):``}`;
    t !== this.claves.movs && (this.claves.movs = t, this.tarjetas = e.movimientos.map((t, n) => Fe({
      tecla: Ya(n),
      accion: Ee[n],
      nombre: t.nombre,
      tipo: t.tipo,
      cargas: t.cargasMax ?? 1
    }, n === e.seleccionado)), this.esquiva = e.esquiva ? Ie(Ut(`esquivar`).toUpperCase(), e.esquiva.cargasMax ?? 1) : null, this.movsEl.replaceChildren(...this.tarjetas.map(e => e.el), ...this.esquiva ? [this.esquiva.el] : []), this.sucio = !0), e.movimientos.forEach((e, t) => {
      let n = this.tarjetas[t];
      n?.enfriar(e.cooldownTotal > 0 ? e.cooldown / e.cooldownTotal : 0, e.cooldown) && (this.sucio = !0), n?.cargar(e.cargas ?? 0)
    });
    let n = e.esquiva;
    n && this.esquiva?.enfriar(n.cooldownTotal > 0 ? n.cooldown / n.cooldownTotal : 0, n.cooldown) && (this.sucio = !0), n && this.esquiva?.cargar(n.cargas ?? 0) && (this.sucio = !0), this.renderMovimientosP2(e)
  }
  fijarDisp(el, d) {
    let v = d === `teclado` || d === `mando` ? d : ``;
    if ((el.dataset.disp || ``) === v) return;
    v ? el.dataset.disp = v : delete el.dataset.disp;
    this.sucio = !0
  }
  renderMovimientosP2(e) {
    let p = e.p2;
    if (!p) {
      this.movsP2El.hidden = !0, (this.movsP2El.childNodes.length || this.claves.movsP2) && (this.movsP2El.replaceChildren(), this.claves.movsP2 = ``, this.tarjetasP2 = [], this.esquivaP2 = null, this.sucio = !0);
      return
    }
    this.movsP2El.hidden = !1, this.fijarDisp(this.movsP2El, p.disp);
    let t = `${p.movimientos.map(mv=>`${mv.id}:${mv.cargasMax??1}`).join(`,`)}|${p.seleccionado}|${p.esquiva?p.esquiva.cooldownTotal+`:`+(p.esquiva.cargasMax??1):``}`;
    t !== this.claves.movsP2 && (this.claves.movsP2 = t, this.tarjetasP2 = p.movimientos.map((mv, n) => Fe({
      tecla: Ya(n),
      accion: Ee[n],
      nombre: mv.nombre,
      tipo: mv.tipo,
      cargas: mv.cargasMax ?? 1
    }, n === p.seleccionado)), this.esquivaP2 = p.esquiva ? Ie(Ut(`esquivar`).toUpperCase(), p.esquiva.cargasMax ?? 1) : null, this.movsP2El.replaceChildren(...this.tarjetasP2.map(tr => tr.el), ...this.esquivaP2 ? [this.esquivaP2.el] : []), this.sucio = !0), p.movimientos.forEach((mv, idx) => {
      let n = this.tarjetasP2[idx];
      n?.enfriar(mv.cooldownTotal > 0 ? mv.cooldown / mv.cooldownTotal : 0, mv.cooldown) && (this.sucio = !0), n?.cargar(mv.cargas ?? 0)
    });
    let esq = p.esquiva;
    esq && this.esquivaP2?.enfriar(esq.cooldownTotal > 0 ? esq.cooldown / esq.cooldownTotal : 0, esq.cooldown) && (this.sucio = !0), esq && this.esquivaP2?.cargar(esq.cargas ?? 0) && (this.sucio = !0)
  }
  renderCambio(e) {
    if (e.multi) {
      (this.cambioEl.childNodes.length || this.claves.cambio) && (this.cambioEl.replaceChildren(), this.claves.cambio = ``, this.claves.cambioEstructura = ``, this.cambioVivo = null, this.sucio = !0);
      return
    }
    let t = e.equipo.find(e => e.elegido && !e.activo && !e.ko) ?? null,
      n = Ga(e.cambio, t !== null),
      r = t ? `${t.key}:${Math.round(40*Ye(t.hp,t.maxHp))}|${n.texto}` : n.texto;
    if (r === this.claves.cambio) return;
    this.claves.cambio = r;
    let i = t?.key ?? ``,
      a = this.cambioVivo;
    if (a && i === this.claves.cambioEstructura) {
      t && a.mini && Pe(a.mini, t.hp, t.maxHp), a.pie.className = n.listo ? `listo` : `espera`, a.pie.textContent = n.texto, this.sucio = !0;
      return
    }
    this.claves.cambioEstructura = i;
    let o = t ? qe(t.hp, t.maxHp) : null,
      s = x(`span`, {
        class: n.listo ? `listo` : `espera`
      }, n.texto);
    this.cambioVivo = {
      mini: o,
      pie: s
    };
    let c = [x(`div`, {
      class: `cambio propio`,
      "data-forma": `/ |`
    }, x(`span`, {
      class: `titulo`
    }, t ? b().hud.cambioA : b().hud.cambio), x(`span`, {
      class: `teclas`
    }, ke(Ut(`bancoIzq`).toUpperCase(), ``, `bancoIzq`), ke(Ut(`bancoDer`).toUpperCase(), ``, `bancoDer`)), x(`span`, {
      class: `nom contorno-txt`
    }, t?.nombre ?? `—`), o, x(`span`, {
      class: `pie`
    }, ke(Ut(`sacar`).toUpperCase(), `cian`, `sacar`), s))];
    t && c.push(x(`span`, {
      class: `cambio-sprite`
    }, qt(t.key, `propio`, 1, t.shiny === !0))), this.cambioEl.replaceChildren(...c), this.sucio = !0
  }
};

function Za(e, t, n) {
  if (n <= 0) return e;
  let r = n - 1,
    i = Math.min(Math.max(e, 0), r);
  return t === 0 ? i : Math.min(Math.max(i - Math.sign(t), 0), r)
}

function Qa(e) {
  let t = t => ({
    addEventListener: (n, r, i) => {
      t.addEventListener(n, t => {
        e() && r(t)
      }, i)
    }
  });
  return {
    ...t(window),
    document: t(document)
  }
}

function $a(e, t) {
  e.recienElegido !== null && s(t.equipo[e.recienElegido]?.key)
}

function eo(e, t, n, r, i) {
  let {
    gesto: a,
    picker: o,
    hud: s
  } = e, c = r.cursor, l = {
    ahora: t.reloj,
    ...r.tira,
    rueda: 0,
    tiraForzada: t.debeElegir(O)
  }, u = a.abierta(l), d = a.paso({
    ...l,
    rueda: u ? r.rueda : 0
  }, n);
  $a(a, n), d.tipo === `lanzar` && !t.pedirCambio(`local`, d.slot, c) && s.avisar(Or(t, n, d.slot)), d.tipo === `rapido` && (d.slot === null || !t.pedirCambio(`local`, d.slot, t.salidaDe(`local`))) && s.avisar(Or(t, n, d.slot)), r.cambio && !t.pedirCambio(`local`, r.cambio.slot, r.cambio.caida ?? t.salidaDe(`local`)) && s.avisar(Or(t, n, r.cambio.slot)), l.tabApretado && t.apuntarCaida(O, c);
  let f = t.entrenadorDe(O),
    p = t.jugador(`local`) ?? n;
  return u && f ? o.draw({
    jugador: p,
    actores: t.actoresDe(O),
    entrenador: f.pos,
    marcado: a.marcado,
    espera: t.esperaDeCambio(O),
    eligeEn: l.tiraForzada ? t.esperaTrasKo(O) : null,
    caida: c,
    camX: e.camX()
  }, i) : o.hide(), u
}

function to(e, t, n) {
  if (!n) {
    for (let n of e.elegir) n < t.moves.length && (t.selected = n);
    e.rueda !== 0 && (t.selected = Za(t.selected, e.rueda, t.moves.length))
  }
}

function no(e, t) {
  return t.slot === null ? e.selectedMove : e.moves[t.slot]
}

function ro(e, t, n, r) {
  let i = n ? no(t, n) : void 0;
  n && i && t.isAlive && !t.isLocked ? (e.aimIndicator.draw(e.ctx, t, i, n.punto, r), p(i, y.auraDeCarga) ? e.aimAura.draw(t, i, r) : e.aimAura.hide()) : (e.aimIndicator.hide(), e.aimAura.hide())
}

function io(e, t, n) {
  if (!n.lanzar) return n.reactivar && t.isLocked && t.pedirSalida(), null;
  let r = no(t, n.lanzar);
  if (t.isLocked) t.pedirSalida();
  else if (r && bt(e.ctx, t, r, n.lanzar.punto)) return r;
  else r && pe() && t.isAlive && t.ppOf(r.id) <= 0 && e.hud.avisar(un().sinPp(me(r.id)));
  return null
}

function ao(e, t, n, r, i) {
  to(n, t, r);
  let {
    x: a,
    z: o
  } = n.mover, s = a !== 0 || o !== 0;
  s && t.canMove ? (t.move(a, o, i), t.isLocked || t.play(t.walkAnim, !0)) : !s && t.isWalking && !t.isLocked && !t.caminoEsteCuadro && t.play(`Idle`, !0), n.esquivar && pt(e.ctx, t, {
    x: a,
    z: o
  }), n.saltar && yt(e.ctx, t);
  let c = io(e, t, n);
  return ro(e, t, n.apuntando, i), pe() && n.descansar && t.rest(), c
}

function oo(e) {
  return e.apuntaEnVivo === !0 || y.apuntaDuranteCarga
}

function so(e) {
  return e instanceof HTMLSelectElement || e instanceof HTMLInputElement
}
var co = class {
    down = new Set;
    pressed = new Set;
    released = new Set;
    leftClicks = 0;
    wheelSteps = 0;
    mouseScene = {
      x: 0,
      y: 0
    };
    mouseHeld = !1;
    aimHeld = !1;
    aimReleases = 0;
    aimCancels = 0;
    corte = new AbortController;
    constructor(e = window) {
      let t = {
        signal: this.corte.signal
      };
      e.addEventListener(`keydown`, e => {
        e.altKey || e.ctrlKey || e.metaKey || so(e.target) || ((e.code === `Tab` || e.code === `Space` || e.code.startsWith(`Arrow`) || Wt(e.code)) && e.preventDefault(), e.shiftKey || Qt(e.code, e.key), e.repeat || this.pressed.add(e.code), this.down.add(e.code))
      }, t), e.addEventListener(`keyup`, e => {
        this.down.delete(e.code) && this.released.add(e.code)
      }, t), e.addEventListener(`blur`, () => {
        for (let e of this.down) this.released.add(e);
        this.down.clear(), this.mouseHeld = !1, this.aimHeld = !1
      }, t), e.document.addEventListener(`visibilitychange`, () => {
        e.document.hidden && this.down.clear()
      }, t), e.addEventListener(`wheel`, e => {
        e.preventDefault(), this.wheelSteps += e.deltaY < 0 ? 1 : e.deltaY > 0 ? -1 : 0
      }, {
        passive: !1,
        ...t
      })
    }
    destruir() {
      this.corte.abort()
    }
    attachPointer(e) {
      let t = t => {
          let n = e.getBoundingClientRect();
          this.mouseScene = {
            x: t.clientX - n.left,
            y: t.clientY - n.top
          }
        },
        // Aim/cancel buttons come from settings (default: right aims, left cancels).
        n = () => window.__PR_MOUSE_APUNTAR === 0 ? 0 : 2,
        r = () => n() === 0 ? 2 : 0;
      e.addEventListener(`pointermove`, t), e.addEventListener(`pointerdown`, e => {
        t(e);
        let i = n(),
          a = r();
        e.button === a && (this.mouseHeld = !0, this.leftClicks += 1, this.aimHeld && (this.aimCancels += 1, this.aimHeld = !1)), e.button === i && (this.aimHeld = !0)
      }), e.addEventListener(`pointerup`, e => {
        e.button === r() && (this.mouseHeld = !1)
      }), window.addEventListener(`pointerup`, e => {
        e.button === n() && this.aimHeld && (t(e), this.aimHeld = !1, this.aimReleases += 1)
      }, {
        signal: this.corte.signal
      }), e.addEventListener(`contextmenu`, e => e.preventDefault())
    }
    get mouse() {
      return this.mouseScene
    }
    get isMouseDown() {
      return this.mouseHeld
    }
    get isAiming() {
      return this.aimHeld
    }
    justReleasedAim() {
      return this.aimReleases > 0
    }
    justCancelledAim() {
      return this.aimCancels > 0
    }
    takeWheelSteps() {
      let e = this.wheelSteps;
      return this.wheelSteps = 0, e
    }
    isDown(e) {
      return (typeof e == `string` ? [e] : e).some(e => this.down.has(e))
    }
    justPressed(e) {
      return (typeof e == `string` ? [e] : e).some(e => this.pressed.has(e))
    }
    justReleased(e) {
      return (typeof e == `string` ? [e] : e).some(e => this.released.has(e))
    }
    justClicked() {
      return this.leftClicks > 0
    }
    axis(e) {
      return {
        dx: +!!this.isDown(e.right) - !!this.isDown(e.left),
        dz: +!!this.isDown(e.up) - !!this.isDown(e.down)
      }
    }
    endFrame() {
      this.pressed.clear(), this.released.clear(), this.aimReleases = 0, this.aimCancels = 0, this.leftClicks = 0
    }
  },
  lo = {
    tabApretado: !1,
    tabRecienApretado: !1,
    tabSoltado: !1,
    digito: null,
    click: !1,
    elegir: 0
  };

function uo(e) {
  return {
    mover: {
      x: 0,
      z: 0
    },
    elegir: [],
    rueda: 0,
    apuntando: null,
    lanzar: null,
    cancelar: !1,
    reactivar: !1,
    esquivar: !1,
    saltar: !1,
    descansar: !1,
    tira: lo,
    cambio: null,
    cursor: e
  }
}

function fo(e, t) {
  return t.flatMap((t, n) => e.justPressed(t) ? [n] : [])
}

function po(e, t) {
  let n = Rt(),
    {
      dx: r,
      dz: i
    } = e.axis({
      up: n.arriba,
      down: n.abajo,
      left: n.izquierda,
      right: n.derecha
    }),
    a = Jt(n).findIndex(t => e.justPressed(t));
  return {
    mover: {
      x: r,
      z: i
    },
    elegir: fo(e, Ht.map(e => n[e])),
    rueda: e.takeWheelSteps() * (window.__PR_INVERTIR_ELECCION ? -1 : 1),
    apuntando: e.isAiming ? {
      slot: null,
      punto: t
    } : null,
    lanzar: e.justReleasedAim() ? {
      slot: null,
      punto: t
    } : null,
    cancelar: e.justCancelledAim(),
    reactivar: !1,
    esquivar: e.justPressed(n.esquivar),
    saltar: e.justPressed(n.saltar),
    descansar: e.justPressed(n.descansar),
    tira: {
      tabApretado: e.isDown(n.sacar),
      tabRecienApretado: e.justPressed(n.sacar),
      tabSoltado: e.justReleased(n.sacar),
      digito: a >= 0 ? a : null,
      click: e.justClicked(),
      elegir: +!!e.justPressed(n.bancoDer) - !!e.justPressed(n.bancoIzq)
    },
    cambio: null,
    cursor: t
  }
}
var mo = class {
  input;
  alMundo;
  constructor(e, t) {
    this.input = e, this.alMundo = t
  }
  leer() {
    return po(this.input, this.alMundo())
  }
  cursor() {
    return this.alMundo()
  }
};

function ho(e, t) {
  for (let t of e.actors) t.velarEnNiebla(`nitido`);
  if (t)
    for (let n of Qe(e, t)) n.hundido && n.velarEnNiebla(`oculto`);
  let n = e.mapa;
  if (!(n?.niebla || window.__PR_NIEBLA_CLIMA) || !t) return;
  let r = rt(e, t);
  for (let i of Qe(e, t)) {
    let t = e.actors.find(e => e === i || at(e) === i) ?? i;
    i.velarEnNiebla(ot(n, r, {
      pos: i.pos,
      reveladoEnNiebla: t.reveladoEnNiebla
    }))
  }
}
var go = class {
    vista = null;
    ajustar(e, t, n) {
      if (!t) return this.vista = e.rival, e;
      let r = this.vista && (n === void 0 || this.vista.key === n) ? this.vista : null;
      return {
        ...e,
        rival: r ? {
          ...r,
          enNiebla: !0
        } : null
      }
    }
  },
  J = {
    zonaJoystick: {
      x: 0,
      y: 130,
      w: 480,
      h: 410
    },
    radioJoystick: 56,
    zonaMuerta: .18,
    movimientos: [{
      x: 858,
      y: 464,
      r: 40
    }, {
      x: 748,
      y: 484,
      r: 35
    }, {
      x: 774,
      y: 376,
      r: 35
    }, {
      x: 874,
      y: 344,
      r: 35
    }],
    esquivar: {
      x: 654,
      y: 484,
      r: 34
    },
    saltar: {
      x: 670,
      y: 398,
      r: 30
    },
    cancelar: {
      x: 500,
      y: 92,
      w: 240,
      h: 44
    },
    radioDePunteria: 120,
    umbralDeArrastre: 14,
    retratos: {
      x: 884,
      y: 120,
      lado: 64,
      paso: 72
    },
    retratosConEquipos: 150
  };

function _o(e, t = !1) {
  let {
    x: n,
    y: r,
    lado: i,
    paso: a
  } = J.retratos;
  return {
    x: n - e * a,
    y: t ? J.retratosConEquipos : r,
    w: i,
    h: i
  }
}

function vo(e, t) {
  return e.x >= t.x && e.x <= t.x + t.w && e.y >= t.y && e.y <= t.y + t.h
}

function yo(e, t, n = 6) {
  return Math.hypot(e.x - t.x, e.y - t.y) <= t.r + n
}

function bo(e) {
  return Math.hypot(e.x, e.y)
}

function xo(e, t) {
  let {
    radioJoystick: n,
    zonaMuerta: r
  } = J, i = {
    x: (t.x - e.x) / n,
    y: (t.y - e.y) / n
  }, a = bo(i);
  return a < r ? {
    x: 0,
    y: 0
  } : a > 1 ? {
    x: i.x / a,
    y: i.y / a
  } : i
}

function So(e, t) {
  let n = t.x - e.x,
    r = t.y - e.y,
    i = Math.hypot(n, r);
  return i <= J.umbralDeArrastre ? null : {
    dx: n / i,
    dy: r / i,
    fraccion: Math.min(1, i / J.radioDePunteria)
  }
}
var Co = class {
    oyenteDeGestos = null;
    dedos = new Map;
    elegidos = [];
    lanzado = null;
    cancelo = !1;
    reactivo = !1;
    esquivo = !1;
    salto = !1;
    cambioPedido = null;
    ultimoLanzado = null;
    estado = {
      movimientos: 4,
      tomado: !1,
      banco: []
    };
    ponerEstado(e) {
      this.estado = e
    }
    abajo(e, t) {
      this.dedos.set(e, this.queToca(t));
      let n = this.dedos.get(e);
      n?.tipo === `movimiento` && !n.enVivo && this.elegidos.push(n.slot)
    }
    mover(e, t) {
      let n = this.dedos.get(e);
      n && n.tipo !== `nada` && (n.actual = t, (n.tipo === `movimiento` || n.tipo === `retrato`) && So(n.origen, t) && (n.arrastro = !0))
    }
    arriba(e, t) {
      this.mover(e, t);
      let n = this.dedos.get(e);
      this.dedos.delete(e), n?.tipo === `movimiento` ? this.soltarMovimiento(n) : n?.tipo === `retrato` && this.soltarRetrato(n)
    }
    perdido(e) {
      let t = this.dedos.get(e);
      this.dedos.delete(e), t?.tipo === `movimiento` && !t.enVivo && (this.cancelo = !0, this.oyenteDeGestos?.(`cancelacion`))
    }
    reiniciar() {
      this.dedos.clear(), this.vaciar(), this.ultimoLanzado = null
    }
    tomar() {
      let e = {
        mover: this.joystick(),
        elegir: this.elegidos,
        apuntando: this.apunte(),
        lanzar: this.lanzado,
        cancelar: this.cancelo,
        reactivar: this.reactivo,
        esquivar: this.esquivo,
        saltar: this.salto,
        cambio: this.cambioPedido
      };
      return this.vaciar(), e
    }
    vista() {
      let e = this.dedoDe(`joystick`),
        t = this.dedoDe(`retrato`),
        {
          radioJoystick: n
        } = J,
        r = e ? xo(e.origen, e.actual) : null,
        i = e ? {
          x: e.actual.x - e.origen.x,
          y: e.actual.y - e.origen.y
        } : null,
        a = i ? Math.max(1, bo(i)) : 1,
        o = i ? Math.min(1, n / a) : 1;
      return {
        joystick: e && r && i ? {
          origen: e.origen,
          perilla: {
            x: e.origen.x + i.x * o,
            y: e.origen.y + i.y * o
          }
        } : null,
        apuntando: this.apunte(),
        retrato: t?.arrastro ? {
          slot: t.slot,
          en: t.actual
        } : null
      }
    }
    vaciar() {
      this.elegidos = [], this.lanzado = null, this.cancelo = !1, this.reactivo = !1, this.esquivo = !1, this.salto = !1, this.cambioPedido = null
    }
    queToca(e) {
      let {
        movimientos: t,
        esquivar: n,
        saltar: r,
        zonaJoystick: i
      } = J, a = t.findIndex((t, n) => n < this.estado.movimientos && yo(e, t));
      if (a >= 0) return this.tocaMovimiento(a, e);
      if (yo(e, n)) return this.esquivo = !0, {
        tipo: `nada`
      };
      if (yo(e, r)) return this.salto = !0, {
        tipo: `nada`
      };
      let o = this.estado.banco.findIndex((t, n) => vo(e, _o(n, this.estado.bancoBajo))),
        s = this.estado.banco[o];
      return s === void 0 ? vo(e, i) && !this.dedoDe(`joystick`) ? {
        tipo: `joystick`,
        origen: e,
        actual: e
      } : {
        tipo: `nada`
      } : {
        tipo: `retrato`,
        slot: s,
        origen: e,
        actual: e,
        arrastro: !1
      }
    }
    tocaMovimiento(e, t) {
      if (this.dedoDe(`movimiento`)) return {
        tipo: `nada`
      };
      let n = this.estado.tomado && e === this.ultimoLanzado;
      return this.estado.tomado && !n ? {
        tipo: `nada`
      } : {
        tipo: `movimiento`,
        slot: e,
        origen: t,
        actual: t,
        arrastro: !1,
        enVivo: n
      }
    }
    soltarMovimiento(e) {
      let t = So(e.origen, e.actual);
      e.enVivo ? e.arrastro || (this.reactivo = !0) : vo(e.actual, J.cancelar) || e.arrastro && !t ? (this.cancelo = !0, this.oyenteDeGestos?.(`cancelacion`)) : (this.lanzado = {
        slot: e.slot,
        arrastre: e.arrastro ? t : null
      }, this.ultimoLanzado = e.slot, this.oyenteDeGestos?.(e.arrastro ? `arrastre` : `toque`))
    }
    soltarRetrato(e) {
      e.arrastro ? this.estado.banco.some((t, n) => vo(e.actual, _o(n, this.estado.bancoBajo))) || J.movimientos.some(t => yo(e.actual, t)) || (this.cambioPedido = {
        slot: e.slot,
        caida: e.actual
      }) : this.cambioPedido = {
        slot: e.slot,
        caida: null
      }
    }
    joystick() {
      let e = this.dedoDe(`joystick`);
      return e ? xo(e.origen, e.actual) : {
        x: 0,
        y: 0
      }
    }
    apunte() {
      let e = this.dedoDe(`movimiento`);
      if (!e) return null;
      let t = e.arrastro ? So(e.origen, e.actual) : null;
      return {
        slot: e.slot,
        arrastre: t,
        cancela: vo(e.actual, J.cancelar) || e.arrastro && !t,
        enVivo: e.enVivo
      }
    }
    dedoDe(e) {
      for (let t of this.dedos.values())
        if (t.tipo === e) return t
    }
  },
  wo = {
    w: 60,
    h: 60,
    piso: 0,
    escala: Zt.mini.escala,
    centrar: !0
  };

function To(e) {
  let t = x(`b`, {}),
    n = x(`span`, {
      class: `velo-t`
    }),
    r = x(`span`, {
      class: `seg-t`
    });
  return {
    raiz: x(`div`, {
      class: `boton-t mov-t mov-${e}`
    }, t, n, r),
    nombre: t,
    velo: n,
    seg: r,
    clave: `-`,
    enfriado: ``
  }
}

function Eo(e) {
  let t = Math.max(0, ...e.split(/\s+/).map(e => e.length));
  return t <= 6 ? `corto` : t <= 8 ? `medio` : `largo`
}

function Do(e, t, n, r, i, a) {
  let o = i > 0 && r > 0 ? Math.min(1, r / i) : 0,
    s = o > 0 ? `${Math.round(o*100)}|${S(r)}` : `0`;
  return s === a ? a : (n.classList.toggle(`cd`, o > 0), e.style.setProperty(`--falta`, String(o)), t.textContent = o > 0 ? S(r) : ``, s)
}
var Oo = class {
  el;
  cartel;
  fuente;
  joyBase = x(`span`, {
    class: `joy-base`
  });
  joyPerilla = x(`span`, {
    class: `joy-perilla`
  });
  botones = [0, 1, 2, 3].map(To);
  rotulos = {
    esquiva: x(`b`, {}),
    cancelar: x(`b`, {}),
    salto: x(`b`, {}),
    girar: x(`b`, {}),
    horizontal: x(`span`, {})
  };
  esquiva = {
    raiz: x(`div`, {
      class: `boton-t esq-t`
    }),
    velo: x(`span`, {
      class: `velo-t`
    }),
    seg: x(`span`, {
      class: `seg-t`
    }),
    clave: ``
  };
  cancelar = x(`div`, {
    class: `cancelar-t`
  });
  pantallaCompleta = De((e, t) => {
    let n = x(`button`, {
      type: `button`,
      class: `pantalla-girar`
    }, e);
    return n.addEventListener(`click`, t), n
  }, Se);
  banco = x(`div`, {
    class: `banco-t`
  });
  elige = x(`div`, {
    class: `elige-t`
  });
  textoDeElige = ``;
  fantasma = x(`div`, {
    class: `fantasma-t`
  });
  claveDeBanco = ``;
  esperaDeBanco = ``;
  enRed;
  dejarElIdioma;
  constructor(e, t = {}) {
    this.fuente = e, this.enRed = t.enRed === !0, this.esquiva.raiz.append(this.rotulos.esquiva, this.esquiva.velo, this.esquiva.seg), this.cancelar.append(this.rotulos.cancelar), this.el = x(`div`, {
      class: `escenario capa-tactil`,
      "aria-hidden": `true`
    }, this.joyBase, this.joyPerilla, this.cancelar, this.banco, this.elige, this.fantasma, ...this.botones.map(e => e.raiz), this.esquiva.raiz, x(`div`, {
      class: `boton-t salto-t`
    }, this.rotulos.salto)), this.el.hidden = !0, this.cartel = x(`div`, {
      class: `cartel-girar`
    }, this.rotulos.girar, this.rotulos.horizontal, this.pantallaCompleta), this.cartel.hidden = !0, this.elige.hidden = !0, this.ponerTextos(), this.dejarElIdioma = l(() => this.ponerTextos()), this.escuchar()
  }
  soltar() {
    this.dejarElIdioma(), this.el.remove(), this.cartel.remove()
  }
  ponerTextos() {
    let e = b();
    this.rotulos.esquiva.textContent = e.esquiva.nombre, this.rotulos.cancelar.textContent = e.tactil.cancelar, this.rotulos.salto.textContent = e.tactil.salto, this.rotulos.girar.textContent = e.tactil.girar, this.rotulos.horizontal.textContent = this.enRed ? e.tactil.horizontalEnRed : e.tactil.horizontal, this.pantallaCompleta.textContent = be() ? Se.salir : Se.entrar
  }
  mostrar(e) {
    this.el.hidden = !e, e || (this.cartel.hidden = !0)
  }
  bajarBanco(e) {
    this.el.classList.toggle(`banco-bajo`, e)
  }
  girar(e) {
    this.cartel.hidden = !e
  }
  pintar(e, t, n) {
    let r = this.fuente.gestos.vista();
    this.botones.forEach((t, n) => this.pintarBoton(t, e.movimientos[n], r.apuntando?.slot === n && !r.apuntando.enVivo));
    let i = e.esquiva;
    this.esquiva.clave = Do(this.esquiva.velo, this.esquiva.seg, this.esquiva.raiz, i?.cooldown ?? 0, i?.cooldownTotal ?? 0, this.esquiva.clave), this.pintarBanco(t.map(t => e.equipo[t]).filter(e => e !== void 0), e.cambio.espera), this.pintarEleccion(n);
    let a = r.apuntando !== null && !r.apuntando.enVivo;
    this.cancelar.classList.toggle(`visible`, a), this.cancelar.classList.toggle(`activa`, a && r.apuntando?.cancela === !0), this.el.classList.toggle(`apuntando`, a), this.pintarJoystick(r.joystick), this.pintarFantasma(r.retrato, t, e)
  }
  pintarBoton(e, t, n) {
    let r = t ? `${t.id}|${t.tipo}` : ``;
    r !== e.clave && (e.clave = r, e.raiz.hidden = !t, t && (e.raiz.dataset.tipo = t.tipo, e.raiz.dataset.largo = Eo(t.nombre), e.nombre.textContent = t.nombre)), e.raiz.classList.toggle(`apuntado`, n), t && (e.enfriado = Do(e.velo, e.seg, e.raiz, t.cooldown, t.cooldownTotal, e.enfriado))
  }
  pintarBanco(e, t) {
    let n = e.map(e => `${e.key}${e.ko?`x`:``}${e.shiny?`*`:``}`).join(`,`);
    n !== this.claveDeBanco && (this.claveDeBanco = n, this.banco.replaceChildren(...e.map(e => x(`div`, {
      class: `ret-t${e.ko?` ko`:``}`
    }, Yt(e.key, `propio`, wo, e.shiny === !0), x(`span`, {
      class: `seg-t`
    })))));
    let r = t > 0 ? S(t) : ``;
    if (r !== this.esperaDeBanco) {
      this.esperaDeBanco = r, this.banco.classList.toggle(`espera`, t > 0);
      for (let e of this.banco.querySelectorAll(`.seg-t`)) e.textContent = r
    }
  }
  pintarEleccion(e) {
    let t = e === void 0 ? `` : e === null || e <= 0 ? b().tactil.eligeOtro : `${b().tactil.eligeOtro} · ${S(e)}`;
    t !== this.textoDeElige && (this.textoDeElige = t, this.elige.textContent = t, this.elige.hidden = t === ``, this.banco.classList.toggle(`elige`, t !== ``))
  }
  pintarJoystick(e) {
    this.el.classList.toggle(`joy-activo`, e !== null);
    let t = e?.origen ?? {
        x: 120,
        y: 430
      },
      n = e?.perilla ?? t,
      r = J.radioJoystick;
    this.joyBase.style.transform = `translate(${Math.round(t.x-r)}px, ${Math.round(t.y-r)}px)`, this.joyPerilla.style.transform = `translate(${Math.round(n.x-26)}px, ${Math.round(n.y-26)}px)`
  }
  pintarFantasma(e, t, n) {
    if (this.fantasma.hidden = !e, !e) return;
    let r = n.equipo[e.slot]?.key ?? ``;
    this.fantasma.dataset.key !== r && (this.fantasma.dataset.key = r, this.fantasma.replaceChildren(Yt(r, `propio`, wo, n.equipo[e.slot]?.shiny === !0))), this.fantasma.style.transform = `translate(${Math.round(e.en.x-32)}px, ${Math.round(e.en.y-32)}px)`, t.includes(e.slot) || (this.fantasma.hidden = !0)
  }
  escuchar() {
    let {
      gestos: e
    } = this.fuente, t = e => {
      let t = this.el.getBoundingClientRect(),
        n = t.width > 0 ? g.width / t.width : 1;
      return {
        x: (e.clientX - t.left) * n,
        y: (e.clientY - t.top) * n
      }
    };
    this.el.addEventListener(`pointerdown`, n => {
      n.preventDefault(), n.target instanceof Element && n.target.setPointerCapture(n.pointerId), e.abajo(n.pointerId, t(n))
    }), this.el.addEventListener(`pointermove`, n => e.mover(n.pointerId, t(n))), this.el.addEventListener(`pointerup`, n => e.arriba(n.pointerId, t(n))), this.el.addEventListener(`pointercancel`, t => e.perdido(t.pointerId)), this.el.addEventListener(`contextmenu`, e => e.preventDefault())
  }
};

function ko(e, t) {
  let n = Math.min(oe.depth - 1, Math.max(0, t)),
    r = v(n),
    i = d(n + 1) - d(n),
    a = e.x / r,
    o = i === 0 ? -e.y : e.y / i,
    s = Math.hypot(a, o);
  return s > 0 ? {
    x: a / s,
    z: o / s
  } : null
}

function Ao(e) {
  return e.objetivo === `propio` ? `propio` : `mirando`
}

function jo(e) {
  return jt(e) || 120
}

function Mo(e, t, n, r) {
  let i = jo(e);
  if (!r) return Ao(e) === `propio` ? {
    x: t.x,
    z: t.z
  } : {
    x: t.x + n.x * i,
    z: t.z + n.z * i
  };
  let a = ko({
      x: r.dx,
      y: r.dy
    }, t.z) ?? n,
    o = r.fraccion * i;
  return {
    x: t.x + a.x * o,
    z: t.z + a.z * o
  }
}
var No = 60;

function Y(e, t, n) {
  let r = e.moves[t];
  return r ? {
    slot: t,
    punto: Mo(r, e.pos, e.mirando, n)
  } : null
}

function Po(e) {
  return {
    x: e.pos.x + e.mirando.x * No,
    z: e.pos.z + e.mirando.z * No
  }
}

function Fo(e) {
  return e.equipo.flatMap((t, n) => n === e.activo ? [] : [n])
}
var Io = class {
  gestos = new Co;
  enVivo = {
    x: 0,
    z: 0
  };
  ultimo = null;
  leer(e) {
    let {
      actor: t
    } = e;
    this.gestos.ponerEstado({
      movimientos: t?.moves.length ?? 0,
      tomado: t?.tomado ?? !1,
      banco: e.banco,
      bancoBajo: e.bancoBajo === !0
    });
    let n = this.gestos.tomar(),
      {
        apuntando: r,
        lanzar: i
      } = this.alMundo(t, n);
    return {
      mover: (t ? ko(n.mover, t.pos.z) : null) ?? {
        x: 0,
        z: 0
      },
      elegir: n.elegir,
      rueda: 0,
      apuntando: r && !n.apuntando?.enVivo ? r : null,
      lanzar: i,
      cancelar: n.cancelar,
      reactivar: n.reactivar,
      esquivar: n.esquivar,
      saltar: n.saltar,
      descansar: !1,
      tira: lo,
      cambio: n.cambio ? {
        slot: n.cambio.slot,
        caida: n.cambio.caida ? e.alMundo(n.cambio.caida) : null
      } : null,
      cursor: this.enVivo
    }
  }
  cursor() {
    return this.enVivo
  }
  reiniciar() {
    this.gestos.reiniciar(), this.ultimo = null
  }
  alMundo(e, t) {
    let n = e && t.apuntando ? this.apunteDe(e, t.apuntando) : null,
      r = e && t.lanzar ? Y(e, t.lanzar.slot, t.lanzar.arrastre) : null;
    return t.lanzar && (this.ultimo = {
      slot: t.lanzar.slot,
      arrastre: t.lanzar.arrastre
    }), t.apuntando?.enVivo && (this.ultimo = {
      slot: t.apuntando.slot,
      arrastre: t.apuntando.arrastre ?? this.ultimo?.arrastre ?? null
    }), this.enVivo = this.cursorDe(e, t.apuntando, n, r), {
      apuntando: n,
      lanzar: r
    }
  }
  apunteDe(e, t) {
    return t.cancela ? null : Y(e, t.slot, t.arrastre)
  }
  cursorDe(e, t, n, r) {
    if (!e) return this.enVivo;
    if (n) return n.punto;
    if (r) return r.punto;
    if (t?.cancela) return this.enVivo;
    let i = this.ultimo ? Y(e, this.ultimo.slot, this.ultimo.arrastre) : null;
    return i ? i.punto : Po(e)
  }
};

function Lo(e) {
  return e.juega ? e.mando ? `mando` : e.tactil ? e.vertical ? `quieto` : `tactil` : `teclado` : null
}

function Ro(e = window) {
  return e.innerHeight > e.innerWidth
}
var zo = class {
    fuente = new Io;
    capa;
    detector = new Vt;
    p;
    vertical = !1;
    apagada = !1;
    alOcultar = () => this.fuente.reiniciar();
    constructor(e) {
      this.p = e, this.capa = new Oo(this.fuente, {
        enRed: !0
      }), this.capa.bajarBanco(e.bancoBajo), e.capaHud.append(this.capa.el, this.capa.cartel), this.detector.alCambiar(() => this.ponerModo()), document.addEventListener(`visibilitychange`, this.alOcultar), this.ponerModo()
    }
    get activo() {
      return this.detector.modo === `tactil`
    }
    get modo() {
      return this.detector.modo
    }
    girar() {
      let e = this.activo && Ro();
      return e !== this.vertical && this.fuente.reiniciar(), this.vertical = e, this.capa.girar(e), e
    }
    leer(e) {
      return this.vertical ? uo(this.fuente.cursor()) : this.fuente.leer({
        ...e,
        bancoBajo: this.p.bancoBajo
      })
    }
    pintar(e, t, n) {
      this.activo && this.p.conControles && !this.apagada && this.capa.pintar(e, t, n ? null : void 0)
    }
    apagar() {
      this.apagada = !0, this.fuente.reiniciar(), this.capa.mostrar(!1)
    }
    soltar() {
      this.detector.soltar(), document.removeEventListener(`visibilitychange`, this.alOcultar), this.capa.soltar();
      for (let e of this.p.marcados) e.classList.remove(`tactil`);
      this.p.picker.tactil = !1
    }
    ponerModo() {
      let e = this.activo;
      this.fuente.reiniciar(), this.capa.mostrar(e && this.p.conControles && !this.apagada);
      for (let t of this.p.marcados) t.classList.toggle(`tactil`, e);
      this.p.picker.tactil = e, this.p.alCambiar(e, this.capa.el)
    }
  },
  Bo = {
    mover: {
      x: 0,
      y: 0
    },
    apuntar: {
      x: 0,
      y: 0
    },
    elegir: [],
    apuntando: null,
    lanzar: null,
    cancelar: !1,
    reactivar: !1,
    esquivar: !1,
    saltar: !1,
    tira: lo,
    pausa: !1
  },
  Vo = {
    ...lo,
    tabRecienApretado: !0,
    tabSoltado: !0
  },
  Ho = .85;

function Uo(e) {
  let t = Re(e);
  return t > 0 ? {
    dx: e.x,
    dy: e.y,
    fraccion: Math.min(1, t / Ho)
  } : null
}
var Wo = class {
    botones = new Bt(Te);
    apuntado = null;
    historial = [];
    fijo = null;
    reiniciar() {
      this.botones.soltarTodo(), this.apuntado = null, this.historial = [], this.fijo = null
    }
    tomar(e, t, n) {
      if (!e) return this.reiniciar(), Bo;
      this.botones.leer(e, t);
      let {
        mover: r,
        apuntar: i
      } = ve(e, t), a = this.apretar(n), o = this.soltar(n, this.seguirElStick(Uo(i))), s = this.botones, c = s.recien(`sacar`) || !n.conActor && s.recien(`esquivar`);
      return {
        mover: n.conActor ? r : {
          x: 0,
          y: 0
        },
        apuntar: i,
        ...a,
        ...o,
        esquivar: n.conActor && s.recien(`esquivar`),
        saltar: n.conActor && s.recien(`saltar`),
        tira: c ? {
          ...Vo,
          elegir: this.elegirDelBanco()
        } : {
          ...lo,
          elegir: this.elegirDelBanco()
        },
        pausa: s.recien(`pausa`)
      }
    }
    elegirDelBanco() {
      return +!!this.botones.recien(`bancoDer`) - !!this.botones.recien(`bancoIzq`)
    }
    seguirElStick(e) {
      return e ? (this.historial = [...this.historial, e].slice(-4), this.fijo = null, e) : (this.historial.length > 0 && (this.fijo = this.historial[0] ?? null, this.historial = []), this.fijo)
    }
    apretar(e) {
      let t = [],
        n = !1;
      return Ee.forEach((r, i) => {
        !this.botones.recien(r) || i >= e.movimientos || (e.tomado ? n = !0 : (this.apuntado !== i && (this.fijo = null), this.apuntado = i, t.push(i)))
      }), {
        elegir: t,
        reactivar: n
      }
    }
    soltar(e, t) {
      let n = this.botones;
      this.apuntado !== null && (e.tomado || !e.conActor || this.apuntado >= e.movimientos) && (this.apuntado = null);
      let r = this.apuntado !== null && n.recien(`cancelar`);
      r && (this.apuntado = null);
      let i = this.apuntado === null ? void 0 : Ee[this.apuntado];
      if (this.apuntado !== null && i && n.soltado(i)) {
        let e = {
          slot: this.apuntado,
          arrastre: t
        };
        return this.apuntado = null, {
          apuntando: null,
          lanzar: e,
          cancelar: r
        }
      }
      return {
        apuntando: this.apuntado === null ? null : {
          slot: this.apuntado,
          arrastre: t
        },
        lanzar: null,
        cancelar: r
      }
    }
  },
  Go = {
    ms: 420,
    fuerte: 1,
    debil: .8
  };

function Ko(e, t) {
  if (!(t > 0) || e / t < .12) return null;
  let n = Math.min(1, e / t / .35);
  return {
    ms: Math.round(90 + 110 * n),
    fuerte: .35 + .55 * n,
    debil: .5 + .4 * n
  }
}

function qo(e, t = Ke()) {
  t && t.config().vibracion && t.combateTieneElMando() && (t.padActivo()?.vibrationActuator)?.playEffect?.(`dual-rumble`, {
    duration: e.ms,
    strongMagnitude: e.fuerte,
    weakMagnitude: e.debil
  })?.catch(() => void 0)
}
var Jo = new WeakSet;

function Yo(e, t) {
  Jo.has(e) || (Jo.add(e), ct(e).escuchar(e => {
    if (e.tipo !== `impacto` || e.a !== t()) return;
    let n = Ko(e.dano, e.a.maxHp);
    n && qo(n)
  }))
}
var Xo = class {
  gestos = new Wo;
  lector;
  enVivo = {
    x: 0,
    z: 0
  };
  ultimo = null;
  conActor = !1;
  alCaer;
  constructor(e, t = () => void 0) {
    this.lector = e, this.alCaer = t
  }
  leer(e) {
    let {
      actor: t
    } = e;
    this.lector.combateTieneElMando() || this.reiniciar(), this.conActor && !t && this.alCaer(), this.conActor = t !== null;
    let n = this.gestos.tomar(this.lector.leerParaCombate(), this.lector.config(), {
        movimientos: t?.moves.length ?? 0,
        tomado: t?.tomado ?? !1,
        conActor: t !== null
      }),
      r = t && n.apuntando ? Y(t, n.apuntando.slot, n.apuntando.arrastre) : null,
      i = t && n.lanzar ? Y(t, n.lanzar.slot, n.lanzar.arrastre) : null;
    return n.lanzar && (this.ultimo = n.lanzar), this.enVivo = this.cursorDe(t, r ?? i, Uo(n.apuntar)), {
      mover: (t && ko(n.mover, t.pos.z)) ?? {
        x: 0,
        z: 0
      },
      elegir: n.elegir,
      rueda: 0,
      apuntando: r,
      lanzar: i,
      cancelar: n.cancelar,
      reactivar: n.reactivar,
      esquivar: n.esquivar,
      saltar: n.saltar,
      descansar: !1,
      tira: n.tira,
      cambio: null,
      cursor: this.enVivo
    }
  }
  cursor() {
    return this.enVivo
  }
  reiniciar() {
    this.gestos.reiniciar(), this.ultimo = null, this.conActor = !1
  }
  cursorDe(e, t, n) {
    if (!e) return this.enVivo;
    if (t) return t.punto;
    let r = Y(e, this.ultimo?.slot ?? 0, n ?? this.ultimo?.arrastre ?? null);
    return r ? r.punto : Po(e)
  }
};

function Zo() {
  let e = Ke();
  return e ? new Xo(e, () => qo(Go, e)) : null
}
var Qo = new WeakMap;

function $o(e, t) {
  if (typeof e != `object` || !e) return null;
  let n = Qo.get(e);
  if (n) return n;
  let r = e,
    i = r[t];
  if (typeof i != `function`) return null;
  let a = {
    n: 0
  };
  return r[t] = function(...e) {
    return a.n++, i.apply(this, e)
  }, Qo.set(e, a), a
}

function es(e) {
  try {
    let t = e.name === `webgl`,
      n = t ? $o(e.shader, `_createProgramData`) : null,
      r = t ? $o(e.texture, `_initSource`) : null;
    return {
      shaders: n ? () => n.n : () => -1,
      texturas: r ? () => r.n : () => -1
    }
  } catch {
    return {
      shaders: () => -1,
      texturas: () => -1
    }
  }
}

function ts(e) {
  let t = t => Math.min(999, Number(t.exec(e)?.[1] ?? 0) || 0),
    n = `otro`,
    r = 0;
  /Edg(?:e|A|iOS)?\//.test(e) ? [n, r] = [`edge`, t(/Edg(?:e|A|iOS)?\/(\d+)/)] : /OPR\/|Opera/.test(e) ? [n, r] = [`opera`, t(/(?:OPR|Opera)\/(\d+)/)] : /Firefox\/|FxiOS\//.test(e) ? [n, r] = [`firefox`, t(/(?:Firefox|FxiOS)\/(\d+)/)] : /Chrome\/|CriOS\//.test(e) ? [n, r] = [`chrome`, t(/(?:Chrome|CriOS)\/(\d+)/)] : /Safari\//.test(e) && /Version\//.test(e) && ([n, r] = [`safari`, t(/Version\/(\d+)/)]);
  let i = /Windows/.test(e) ? `windows` : /Android/.test(e) ? `android` : /iPhone|iPad|iPod/.test(e) ? `ios` : /CrOS/.test(e) ? `chromeos` : /Mac OS X|Macintosh/.test(e) ? `mac` : /Linux/.test(e) ? `linux` : `otro`;
  return {
    navegador: n,
    version: r,
    so: i
  }
}

function ns(e) {
  if (!e) return null;
  let t = e.replace(/\(0x[0-9a-f]+\)/gi, ``).replace(/-\d+(?:\.\d+){2,}/g, ``).replace(/[^A-Za-z0-9 ,.()_/+:@-]/g, ``).replace(/\s+/g, ` `).replace(/\s+([,)])/g, `$1`).trim().slice(0, 96);
  return t.length > 0 ? t : null
}

function rs(e) {
  let t = e.gl;
  if (!t) return null;
  try {
    let e = t.getParameter(t.RENDERER);
    if (typeof e == `string` && !/^(WebKit WebGL|Mozilla)$/.test(e)) return ns(e);
    let n = t.getExtension(`WEBGL_debug_renderer_info`),
      r = n ? t.getParameter(n.UNMASKED_RENDERER_WEBGL) : null;
    return ns(typeof r == `string` ? r : null)
  } catch {
    return null
  }
}

function is() {
  let e = He();
  return e ? {
    modo: e.modo,
    fisica: Math.min(8, e.escala.fisica),
    css: Math.min(16, Math.round(e.escala.css * 100) / 100)
  } : null
}

function as(e) {
  let t = ts(navigator.userAgent),
    n = navigator.deviceMemory,
    r = e => Math.min(1e4, Math.max(0, Math.round(e / 100) * 100));
  return {
    ancho: r(window.innerWidth),
    alto: r(window.innerHeight),
    dpr: Math.min(8, Math.max(0, Math.round((window.devicePixelRatio || 1) * 100) / 100)),
    renderer: e.name === `webgl` ? `webgl` : e.name === `webgpu` ? `webgpu` : `otro`,
    gpu: rs(e),
    navegador: t.navegador,
    version: t.version,
    so: t.so,
    nucleos: typeof navigator.hardwareConcurrency == `number` ? Math.min(256, Math.max(0, Math.round(navigator.hardwareConcurrency))) : null,
    memoriaGb: typeof n == `number` && Number.isFinite(n) ? Math.min(8, Math.max(0, n)) : null,
    escala: is(),
    orientacion: os(),
    pantallaCompleta: ss()
  }
}

function os(e = typeof window > `u` ? void 0 : window) {
  try {
    return typeof e?.matchMedia == `function` ? e.matchMedia(`(orientation: landscape)`).matches ? `horizontal` : e.matchMedia(`(orientation: portrait)`).matches ? `vertical` : null : null
  } catch {
    return null
  }
}

function ss(e = typeof document > `u` ? void 0 : document) {
  try {
    return !e || !(`fullscreenElement` in e) ? null : e.fullscreenElement !== null && e.fullscreenElement !== void 0
  } catch {
    return null
  }
}
var cs = e => e === `fisico` ? 0 : e === `especial` ? 1 : 2,
  ls = 1e6,
  X = 1e5,
  Z = (e, t) => Math.min(t, Math.max(0, Number.isFinite(e) ? Math.round(e) : 0)),
  us = class {
    aciertos = new Uint32Array(3);
    abiertos = new Map;
    hecho = 0;
    recibido = 0;
    esquivas = 0;
    toques = 0;
    arrastres = 0;
    cancelaciones = 0;
    lanzo(e, t) {
      t !== null && this.abiertos.set(t, {
        clase: cs(e),
        pego: !1
      })
    }
    golpe(e, t, n, r) {
      if (n) {
        this.hecho += Math.max(0, t);
        let n = e === null ? void 0 : this.abiertos.get(e);
        n && !n.pego && (n.pego = !0, this.aciertos[n.clase]++)
      } else r && (this.recibido += Math.max(0, t))
    }
    esquiva() {
      this.esquivas++
    }
    gesto(e) {
      e === `toque` ? this.toques++ : e === `arrastre` ? this.arrastres++ : this.cancelaciones++
    }
    resumen() {
      let [e = 0, t = 0, n = 0] = this.aciertos;
      return {
        aciertos: {
          fisico: Z(e, X),
          especial: Z(t, X),
          estado: Z(n, X)
        },
        danoHecho: Z(this.hecho, ls),
        danoRecibido: Z(this.recibido, ls),
        esquivas: Z(this.esquivas, X),
        toques: Z(this.toques, X),
        arrastres: Z(this.arrastres, X),
        cancelaciones: Z(this.cancelaciones, X)
      }
    }
  },
  ds = 1 << Ge.indexOf(`tarea`),
  fs = 1 << Ge.indexOf(`hoja`),
  ps = 1 << Ge.indexOf(`codigo`),
  ms = 1 << Ge.indexOf(`oculta`),
  hs = 1 << Ge.indexOf(`pausa`);

function gs(e) {
  let t = e.split(/[?#]/, 1)[0] ?? ``;
  return /\.(png|webp|json)$/i.test(t) ? `hoja` : /\.m?js$/i.test(t) ? `codigo` : null
}
var _s = class {
    ms = new Float64Array(5);
    fin = new Float64Array(5);
    efectos = new Uint16Array(5);
    shaders = new Int16Array(5);
    texturas = new Int16Array(5);
    marcas = new Uint8Array(5);
    mov = [, , , , , ].fill(null);
    n = 0;
    menor = 0;
    inicio = null;
    tareaDesde = -1 / 0;
    tareaHasta = -1 / 0;
    hojaEn = -1 / 0;
    codigoEn = -1 / 0;
    visibilidadEn = -1 / 0;
    cuadro(e, t, n) {
      if (this.inicio === null && (this.inicio = t - e), e < 20) return;
      let r;
      if (this.n < 5) r = this.n++;
      else if (e > this.ms[this.menor]) r = this.menor;
      else return;
      this.ms[r] = e, this.fin[r] = t, this.efectos[r] = Math.min(65535, Math.max(0, n.efectos)), this.shaders[r] = Math.min(1e3, Math.max(-1, n.shaders)), this.texturas[r] = Math.min(1e3, Math.max(-1, n.texturas)), this.mov[r] = n.mov, this.marcas[r] = this.marcasDe(r) | (n.pausa ? hs : 0) | (t - this.visibilidadEn <= 1e3 ? ms : 0), this.n === 5 && this.buscarMenor()
    }
    tareaLarga(e, t) {
      this.tareaDesde = e, this.tareaHasta = e + t;
      for (let e = 0; e < this.n; e++) this.pisaTarea(e) && (this.marcas[e] |= ds)
    }
    recurso(e, t) {
      e === `hoja` ? this.hojaEn = t : this.codigoEn = t;
      let n = e === `hoja` ? fs : ps;
      for (let e = 0; e < this.n; e++) this.cerca(e, t) && (this.marcas[e] |= n)
    }
    visibilidad(e) {
      this.visibilidadEn = e
    }
    lista() {
      let e = Array.from({
          length: this.n
        }, (e, t) => t).sort((e, t) => this.ms[t] - this.ms[e]),
        t = this.inicio ?? 0;
      return e.map(e => ({
        ms: Math.min(6e4, Math.round(this.ms[e])),
        s: Math.min(3600, Math.max(0, Math.floor((this.fin[e] - t) / 1e3))),
        efectos: Math.min(1e5, this.efectos[e]),
        mov: this.mov[e] ?? null,
        shaders: this.shaders[e] < 0 ? null : this.shaders[e],
        texturas: this.texturas[e] < 0 ? null : this.texturas[e],
        marcas: Ge.filter((t, n) => !!(this.marcas[e] & 1 << n))
      }))
    }
    marcasDe(e) {
      return (this.pisaTarea(e) ? ds : 0) | (this.cerca(e, this.hojaEn) ? fs : 0) | (this.cerca(e, this.codigoEn) ? ps : 0)
    }
    pisaTarea(e) {
      return this.tareaDesde < this.fin[e] && this.tareaHasta > this.fin[e] - this.ms[e]
    }
    cerca(e, t) {
      return t <= this.fin[e] && t >= this.fin[e] - this.ms[e] - 250
    }
    buscarMenor() {
      let e = 0;
      for (let t = 1; t < 5; t++) this.ms[t] < this.ms[e] && (e = t);
      this.menor = e
    }
  },
  vs = 1200,
  ys = 3,
  bs = [`buena`, `regular`, `mala`],
  xs = (e, t) => {
    let n = 0;
    for (; n < t.length && e >= t[n];) n++;
    return n
  },
  Ss = e => e === `fisico` ? 0 : e === `especial` ? 1 : 2;

function Cs(e, t) {
  return e.length === 0 ? null : e[Math.min(e.length - 1, Math.ceil(t / 100 * e.length) - 1)] ?? null
}
var ws = class {
  hist = new Uint32Array(Me.length + 1);
  lentosPorEfectos = new Uint32Array(ze.length + 1);
  lentosTrasLanzar = new Uint32Array(4);
  porZoom = new Uint32Array(8);
  lanzados = new Uint32Array(3);
  pausas = 0;
  peorMs = 0;
  ultimoLanzoMs = -1 / 0;
  ultimaClase = ys;
  ultimoMov = null;
  peores = new _s;
  shadersVistos = -1;
  texturasVistas = -1;
  detalle = {
    efectos: 0,
    mov: null,
    shaders: -1,
    texturas: -1,
    pausa: !1
  };
  cambios = 0;
  ocultaVeces = 0;
  saltarProximo = !1;
  hayRed = !1;
  pings = new Uint16Array(vs);
  nPings = 0;
  pongsVistos = 0;
  jitterSuma = 0;
  jitterN = 0;
  pingAnterior = null;
  snapVisto = null;
  snapVistoMs = 0;
  tarde = 0;
  retardo = new Uint32Array(3);
  retardo1 = 0;
  calidad = new Uint32Array(3);
  reconexionDesde = null;
  reconexiones = 0;
  reconexionMs = [];
  perdida = !1;
  ultimaRed = null;
  primerSnapshot = null;
  snapshotsAlEmpezar = null;
  redSaltarLlegada = !1;
  medidaCalidad = {
    rttMs: null,
    retardoTicks: 2,
    msSinSnapshot: 0
  };
  cuadro(e, t, n, r, i = -1, a = -1) {
    let o = i < 0 || this.shadersVistos < 0 ? -1 : i - this.shadersVistos,
      s = a < 0 || this.texturasVistas < 0 ? -1 : a - this.texturasVistas;
    if (this.shadersVistos = i, this.texturasVistas = a, this.saltarProximo) {
      this.saltarProximo = !1;
      return
    }
    let c = r - this.ultimoLanzoMs <= 250;
    if (e >= 1e3) {
      this.pausas++, this.peor(e, r, t, c, o, s, !0);
      return
    }
    let l = xs(e, Me);
    this.hist[l]++, this.porZoom[n & 7]++, e > this.peorMs && (this.peorMs = e), e < 20 ? this.peores.cuadro(e, r, this.detalle) : (this.lentosPorEfectos[xs(t, ze)]++, this.lentosTrasLanzar[c ? this.ultimaClase : ys]++, this.peor(e, r, t, c, o, s, !1))
  }
  peor(e, t, n, r, i, a, o) {
    let s = this.detalle;
    s.efectos = n, s.mov = r ? this.ultimoMov : null, s.shaders = i, s.texturas = a, s.pausa = o, this.peores.cuadro(e, t, s)
  }
  tareaLarga(e, t) {
    this.peores.tareaLarga(e, t)
  }
  recurso(e, t) {
    this.peores.recurso(e, t)
  }
  visibilidad(e, t = -1 / 0) {
    e && this.ocultaVeces++, this.peores.visibilidad(t), this.saltarProximo = !0, this.redSaltarLlegada = !0
  }
  lanzo(e, t, n, r = null) {
    let i = Ss(e);
    this.ultimoLanzoMs = n, this.ultimaClase = i, this.ultimoMov = r, t && this.lanzados[i]++
  }
  cambio() {
    this.cambios++
  }
  red(e, t, n) {
    this.hayRed = !0, this.ultimaRed = e, e.pongs !== this.pongsVistos && (this.pongsVistos = e.pongs, e.rttUltimo !== null && this.ping(e.rttUltimo)), e.ultimoSnapshot !== this.snapVisto && (this.snapVisto !== null && !this.redSaltarLlegada && n - this.snapVistoMs > 100 && this.tarde++, this.redSaltarLlegada = !1, this.primerSnapshot === null && e.ultimoSnapshot !== null && (this.primerSnapshot = e.ultimoSnapshot, this.snapshotsAlEmpezar = e.snapshots - 1), this.snapVisto = e.ultimoSnapshot, this.snapVistoMs = n), e.retardo <= 1 ? this.retardo1++ : this.retardo[Math.min(2, e.retardo - 2)]++;
    let r = this.medidaCalidad;
    r.rttMs = e.rttMediano, r.retardoTicks = e.retardo, r.msSinSnapshot = this.snapVisto === null ? 0 : n - this.snapVistoMs, this.calidad[bs.indexOf(Rn(r))]++, this.reconexion(t, n)
  }
  ping(e) {
    let t = Math.min(65535, Math.max(0, Math.round(e)));
    this.pingAnterior !== null && (this.jitterSuma += Math.abs(t - this.pingAnterior), this.jitterN++), this.pingAnterior = t, this.nPings < vs && (this.pings[this.nPings++] = t)
  }
  reconexion(e, t) {
    e.fase === `reconectando` ? this.reconexionDesde === null && (this.reconexionDesde = e.desde) : e.fase === `perdida` ? (this.perdida = !0, this.reconexionDesde = null) : this.reconexionDesde !== null && (this.reconexiones++, this.reconexionMs.length < 8 && this.reconexionMs.push(Math.max(0, Math.round(t - this.reconexionDesde))), this.reconexionDesde = null)
  }
  resumen(e) {
    let [t = 0, n = 0, r = 0] = this.lanzados, i = this.lentosTrasLanzar;
    return {
      partida: {
        duracionS: Q(Math.round(e.duracionS), 3600),
        resultado: e.resultado,
        motivo: e.motivo,
        lanzados: {
          fisico: t,
          especial: n,
          estado: r
        },
        cambios: Q(this.cambios, 1e3),
        koPropios: Q(e.koPropios, 12),
        koRivales: Q(e.koRivales, 12)
      },
      cuadros: {
        h: Es(this.hist),
        pausas: Q(this.pausas, 1e5),
        peorMs: Q(Math.round(this.peorMs), 6e4),
        lentosPorEfectos: Es(this.lentosPorEfectos),
        lentosTrasLanzar: {
          fisico: i[0],
          especial: i[1],
          estado: i[2],
          ninguno: i[3]
        },
        texturas: null,
        programas: null,
        peores: this.peores.lista()
      },
      red: this.hayRed ? this.resumenDeRed() : null,
      zoom: this.zoomMasUsado(),
      oculta: Q(this.ocultaVeces, 1e3)
    }
  }
  zoomMasUsado() {
    let e = 0;
    for (let t = 1; t < this.porZoom.length; t++) this.porZoom[t] > this.porZoom[e] && (e = t);
    return e + 1
  }
  resumenDeRed() {
    let e = this.ultimaRed,
      t = this.pings.slice(0, this.nPings).sort(),
      n = e => e === null ? null : Q(Math.round(e), 6e4),
      r = e ? e.snapshots - (this.snapshotsAlEmpezar ?? e.snapshots) : 0,
      i = e?.ultimoSnapshot != null && this.primerSnapshot !== null ? Math.floor((e.ultimoSnapshot - this.primerSnapshot) / 2) + 1 : 0,
      a = e?.correcciones ?? {
        directas: 0,
        suaves: 0,
        saltos: 0,
        errorMaximo: 0
      };
    return {
      pongs: Q(this.pongsVistos, 1e5),
      pingMediana: n(Cs(t, 50)),
      pingP95: n(Cs(t, 95)),
      jitter: this.jitterN === 0 ? null : n(this.jitterSuma / this.jitterN),
      snapshots: Q(r, 1e5),
      perdidos: Q(Math.max(0, i - r), 1e5),
      tarde: Q(this.tarde, 1e5),
      correcciones: {
        directas: Q(a.directas, 1e5),
        suaves: Q(a.suaves, 1e5),
        saltos: Q(a.saltos, 1e5),
        errorMaximo: Q(Math.round(a.errorMaximo), 1e4)
      },
      retardo: [this.retardo[0], this.retardo[1], this.retardo[2]],
      calidad: [this.calidad[0], this.calidad[1], this.calidad[2]],
      reconexiones: Q(this.reconexiones, 1e3),
      reconexionMs: this.reconexionMs.map(e => Q(e, 6e4)),
      perdida: this.perdida,
      latencia: {
        golpeRecibido: Ts(e?.golpes?.recibido),
        golpeDado: Ts(e?.golpes?.dado),
        retardo1: Q(this.retardo1, 1e6)
      }
    }
  }
};

function Ts(e) {
  let t = t => Q(e?.[t] ?? 0, 1e5);
  return [t(0), t(1), t(2), t(3), t(4), t(5)]
}

function Q(e, t) {
  return Number.isFinite(e) ? Math.min(t, Math.max(0, e)) : 0
}

function Es(e) {
  return [Q(e[0], 1e6), Q(e[1], 1e6), Q(e[2], 1e6), Q(e[3], 1e6), Q(e[4], 1e6)]
}

function Ds(e, t) {
  return n => ct(e).escuchar(e => {
    e.tipo === `lanzo` && n(e.move.clase, t(e.quien), e.move.id)
  })
}

function Os(e, t) {
  return n => ct(e).escuchar(e => {
    e.tipo === `impacto` ? n({
      tipo: `golpe`,
      propio: t(e.quien),
      recibido: t(e.a),
      movimiento: e.movimiento ?? null,
      dano: e.dano
    }) : e.tipo === `esquiva` && n({
      tipo: `esquiva`,
      propio: t(e.quien)
    })
  })
}

function ks(e) {
  try {
    let t = e.shader?._programDataHash;
    return t ? Object.keys(t).length : null
  } catch {
    return null
  }
}
var As = () => e(`textureSource`),
  js = class {
    recolector = new ws;
    op;
    ahora;
    inicioMs;
    texturasAlEmpezar = null;
    programasAlEmpezar = null;
    gpu;
    equipo;
    id = Ae();
    jugada = new us;
    cargaMs = null;
    soltar = [];
    parcialEnviado = !1;
    terminado = !1;
    constructor(e) {
      this.op = e, this.ahora = e.ahora ?? (() => performance.now()), this.inicioMs = this.ahora(), this.gpu = es(e.renderer), this.equipo = as(e.renderer), this.soltar.push(e.lanzamientos((e, t, n) => $(() => {
        let r = Gt(n) === void 0 ? null : n;
        this.recolector.lanzo(e, t, this.ahora(), r), t && this.jugada.lanzo(e, r)
      }))), e.eventos && this.soltar.push(e.eventos(e => $(() => this.evento(e))));
      let t = () => $(() => {
          this.recolector.visibilidad(document.hidden, this.ahora()), document.hidden && this.mandarParcial(`oculta`)
        }),
        n = () => this.mandarParcial(`cierre`);
      document.addEventListener(`visibilitychange`, t), window.addEventListener(`pagehide`, n), this.soltar.push(() => document.removeEventListener(`visibilitychange`, t), () => window.removeEventListener(`pagehide`, n)), this.observar()
    }
    evento(e) {
      e.tipo === `esquiva` ? e.propio && this.jugada.esquiva() : this.jugada.golpe(e.movimiento, e.dano, e.propio, e.recibido)
    }
    observar() {
      if (typeof PerformanceObserver > `u`) return;
      let e = PerformanceObserver.supportedEntryTypes ?? [],
        t = this.recolector,
        n = [];
      try {
        if (e.includes(`longtask`)) {
          let e = new PerformanceObserver(e => $(() => {
            for (let n of e.getEntries()) t.tareaLarga(n.startTime, n.duration)
          }));
          e.observe({
            type: `longtask`,
            buffered: !1
          }), n.push(e)
        }
        if (e.includes(`resource`)) {
          let e = new PerformanceObserver(e => $(() => {
            for (let n of e.getEntries()) {
              let e = gs(n.name);
              e && t.recurso(e, n.responseEnd)
            }
          }));
          e.observe({
            type: `resource`,
            buffered: !1
          }), n.push(e)
        }
      } catch {}
      this.soltar.push(() => {
        for (let e of n) e.disconnect()
      })
    }
    cuadro(e, t, n, r) {
      try {
        this.texturasAlEmpezar === null && (this.texturasAlEmpezar = As(), this.programasAlEmpezar = ks(this.op.renderer), this.op.inicioCargaMs !== void 0 && (this.cargaMs = Math.min(6e4, Math.max(0, Math.round(this.ahora() - this.op.inicioCargaMs))))), this.recolector.cuadro(e, n, r, t + e, this.gpu.shaders(), this.gpu.texturas())
      } catch {}
    }
    red(e, t) {
      try {
        this.recolector.red(e, t, this.ahora())
      } catch {}
    }
    cambio() {
      this.recolector.cambio()
    }
    gesto(e) {
      $(() => this.jugada.gesto(e))
    }
    terminar(e) {
      if (this.terminado) return null;
      this.terminado = !0;
      for (let e of this.soltar.splice(0)) $(e);
      try {
        let t = this.armar(!1, {
          ...e,
          motivo: e.motivo ?? null
        });
        return (this.op.enviar ?? Le)(t), t
      } catch {
        return null
      }
    }
    mandarParcial(e) {
      if (!(this.terminado || this.parcialEnviado)) {
        this.parcialEnviado = !0;
        try {
          (this.op.enviar ?? Le)(this.armar(!0, {
            ...this.op.estado(),
            resultado: `enCurso`,
            motivo: null,
            salida: e
          }))
        } catch {}
      }
    }
    armar(e, t) {
      let n = t.duracionS ?? (this.ahora() - this.inicioMs) / 1e3,
        r = this.recolector.resumen({
          ...t,
          duracionS: n
        }),
        i = ks(this.op.renderer),
        a = (e, t) => e === null || t === null ? null : Math.min(1e5, Math.max(0, e - t));
      return {
        v: 1,
        sesion: this.id.sesion,
        n: this.id.n,
        parcial: e,
        version: Ms(),
        partida: {
          modo: this.op.modo,
          nivel: this.op.nivel,
          formato: Math.min(6, Math.max(1, Math.round(this.op.formato))),
          ...r.partida,
          ...this.op.mapa ? {
            mapa: this.op.mapa
          } : {},
          salida: t.salida ?? null,
          etapaGuia: this.op.etapaGuia?.() ?? null,
          cargaMs: this.cargaMs,
          ...this.jugada.resumen()
        },
        cuadros: {
          ...r.cuadros,
          texturas: this.texturasAlEmpezar === null ? 0 : a(As() - 1, this.texturasAlEmpezar),
          programas: this.texturasAlEmpezar === null ? i === null ? null : 0 : a(i, this.programasAlEmpezar)
        },
        equipo: {
          ...this.equipo,
          zoom: r.zoom,
          oculta: r.oculta,
          entrada: this.op.entrada?.() ?? null
        },
        red: r.red
      }
    }
  };

function $(e) {
  try {
    e()
  } catch {}
}

function Ms() {
  let e = `0.0.0`;
  return /^[0-9A-Za-z.+-]{1,16}$/.test(e) ? e : `0`
}
export {
  La as A, xr as B, Qa as C, Ia as D, Va as E, wr as F, nr as G, tr as H, Or as I, Yn as K, Tr as L, O as M, Cr as N, za as O, Dr as P, br as R, eo as S, Xa as T, Qn as U, ur as V, Zn as W, oo as _, Yo as a, to as b, Io as c, go as d, ho as f, co as g, uo as h, Zo as i, Ar as j, Ra as k, Fo as l, po as m, Os as n, zo as o, mo as p, Ds as r, Lo as s, js as t, Oo as u, ao as v, Za as w, $a as x, ro as y, Sr as z
};
/* >>> ARENAS-NUEVAS-CODIGO (generado por generar-render-arenas-nuevas.py) */
var PRal_d = d;
var PRal_n = n;
var PRal_o = o;
var PRal_v = v;
/* textura-DMd0HBgn.js::Hi */
function PR_tex_Hi(t) {

  let n = o.from(Xt(t));

  return n.source.scaleMode = `nearest`, n

}

/* mapas-CEOr_8bG.js::Mt */
var PR_map_Mt = [415, 65];

/* ensayo-6CURmsRL.js::Sl */
function PR_ens_Sl(e, t, n, r, i) {

  if (e.a === `x`) {

    let a = e.eje + e.filaEje,

      o = a - e.altoTex;

    return {

      mundo: [{

        x: t,

        z: o

      }, {

        x: n,

        z: o

      }, {

        x: n,

        z: a

      }, {

        x: t,

        z: a

      }],

      uv: [{

        x: r,

        z: 1

      }, {

        x: i,

        z: 1

      }, {

        x: i,

        z: 0

      }, {

        x: r,

        z: 0

      }]

    }

  }

  let a = e.eje - e.filaEje,

    o = a + e.altoTex;

  return {

    mundo: [{

      x: a,

      z: t

    }, {

      x: o,

      z: t

    }, {

      x: o,

      z: n

    }, {

      x: a,

      z: n

    }],

    uv: [{

      x: r,

      z: 0

    }, {

      x: r,

      z: 1

    }, {

      x: i,

      z: 1

    }, {

      x: i,

      z: 0

    }]

  }

}

/* ensayo-6CURmsRL.js::xl */
function PR_ens_xl(e, t, n, r) {

  let i = [];

  for (let a = t; a < n - 1e-6; a += r) {

    let t = Math.min(n, a + r);

    i.push(PR_ens_Sl(e, a, t, 0, (t - a) / r))

  }

  return i

}

/* ensayo-6CURmsRL.js::gl */
var PR_ens_gl = 12;

/* ensayo-6CURmsRL.js::_l */
function PR_ens__l(e, t, n) {

  let [r, i, a, o] = e, s = r.x + (i.x - r.x) * t, c = r.z + (i.z - r.z) * t, l = o.x + (a.x - o.x) * t, u = o.z + (a.z - o.z) * t;

  return {

    x: s + (l - s) * n,

    z: c + (u - c) * n

  }

}

/* ensayo-6CURmsRL.js::vl */
var PR_ens_vl = class {

  mesh;

  puntos = [];

  posiciones;

  uvBase;

  constructor(e, t, n) {

    let r = [],

      i = [];

    for (let e of t) {

      let [t, n, , a] = e.mundo, o = Math.max(1, Math.ceil(Math.hypot(n.x - t.x, n.z - t.z) / PR_ens_gl)), s = Math.max(1, Math.ceil(Math.hypot(a.x - t.x, a.z - t.z) / PR_ens_gl)), c = this.puntos.length;

      for (let t = 0; t <= s; t++)

        for (let n = 0; n <= o; n++) {

          this.puntos.push(PR_ens__l(e.mundo, n / o, t / s));

          let i = PR_ens__l(e.uv, n / o, t / s);

          r.push(i.x, i.z)

        }

      for (let e = 0; e < s; e++)

        for (let t = 0; t < o; t++) {

          let n = c + e * (o + 1) + t,

            r = n + 1,

            a = n + o + 2,

            s = n + o + 1;

          i.push(n, r, a, n, a, s)

        }

    }

    this.posiciones = new Float32Array(this.puntos.length * 2), this.uvBase = new Float32Array(r);

    let a = new kt({

      positions: this.posiciones,

      uvs: new Float32Array(r),

      indices: new Uint32Array(i)

    });

    this.mesh = n ? new Mt({

      geometry: a,

      shader: n,

      texture: e

    }) : new Mt({

      geometry: a,

      texture: e

    })

  }

  update(e, t = 0, n = 0) {

    let r = this.posiciones;

    this.puntos.forEach((i, a) => {

      let o = _(i.x + t, i.z + n, e);

      r[a * 2] = o.sx, r[a * 2 + 1] = o.sy

    }), this.mesh.geometry.positions = r

  }

  correrUv(e, t) {

    let n = this.mesh.geometry.uvs;

    for (let r = 0; r < this.uvBase.length; r += 2) n[r] = (this.uvBase[r] ?? 0) + e, n[r + 1] = (this.uvBase[r + 1] ?? 0) + t;

    this.mesh.geometry.uvs = n

  }

};

/* seguimiento-con-pegamento.js::Ef */
var PR_seg_Ef = class {
  malla;
  constructor(e, t) {
    let n = PR_tex_Hi(PRrec_mina.durmientes()),
      r = PR_map_Mt.flatMap(t => PR_ens_xl({
        a: `x`,
        eje: t,
        altoTex: PRrec_mina.vias.alto,
        filaEje: PRrec_mina.vias.alto / 2
      }, -e.halfWidth, e.halfWidth, PRrec_mina.vias.periodo));
    this.malla = new PR_ens_vl(n, r), t.addChild(this.malla.mesh)
  }
  update(e) {
    this.malla.update(e)
  }
  destroy() {
    this.malla.mesh.destroy()
  }
};

/* ensayo-6CURmsRL.js::yl */
function PR_ens_yl(e, t, n, r) {

  return {

    mundo: [{

      x: e,

      z: n

    }, {

      x: t,

      z: n

    }, {

      x: t,

      z: r

    }, {

      x: e,

      z: r

    }],

    uv: [{

      x: 0,

      z: 1

    }, {

      x: 1,

      z: 1

    }, {

      x: 1,

      z: 0

    }, {

      x: 0,

      z: 0

    }]

  }

}

/* ensayo-6CURmsRL.js::bl */
function PR_ens_bl(e, t, n) {

  let r = e.width / 2,

    i = e.height / 2;

  return new PR_ens_vl(e, [PR_ens_yl(t.x - r, t.x + r, t.z - i, t.z + i)], n)

}

/* seguimiento-con-pegamento.js::Tf */
var PR_seg_Tf = {
  porSegundo: 9,
  minVelocidad: 20,
  tint: 10129544,
  alpha: .32
};

/* seguimiento-con-pegamento.js::Df */
var PR_seg_Df = class {
  mallas = [];
  mapa;
  fx;
  antes = new WeakMap;
  polvo = new WeakMap;
  constructor(e, t, n) {
    this.mapa = e, this.fx = n, e.obstaculos.forEach((e, n) => {
      if (e.tipo !== `charco` || e.forma.forma !== `circulo`) return;
      let r = PR_ens_bl(PR_tex_Hi(PRrec_mina.charco(e.forma.radio, 27152 + n * 23)), h(e.forma));
      this.mallas.push(r), t.addChild(r.mesh)
    })
  }
  update(e, t, n) {
    for (let t of this.mallas) t.update(e);
    for (let e of n) !e.isAlive || e.altura >= 6 || e.estado !== `suelo` || this.levantarPolvo(e, t)
  }
  levantarPolvo(e, t) {
    let n = this.antes.get(e);
    if (this.antes.set(e, {
        x: e.x,
        z: e.z
      }), !n || m(this.mapa, e.pos) >= 1 || Math.hypot(e.x - n.x, e.z - n.z) / Math.max(t, .001) < PR_seg_Tf.minVelocidad) return;
    let r = (this.polvo.get(e) ?? 0) + t * PR_seg_Tf.porSegundo,
      i = e.feetScreenPoint,
      a = e.depthScale,
      o = T();
    for (; r >= 1;) --r, this.fx.smoke.burst(1, () => ({
      texture: o.puff,
      x: i.x + (Math.random() - .5) * 14 * a,
      y: i.y - Math.random() * 3 * a,
      vx: (Math.random() - .5) * 24 * a,
      vy: -(10 + Math.random() * 14) * a,
      drag: 1.6,
      life: .5 + Math.random() * .3,
      scaleFrom: .16 * a,
      scaleTo: .42 * a,
      alphaFrom: PR_seg_Tf.alpha,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * 1.5,
      tint: PR_seg_Tf.tint,
      depthScale: a
    }));
    this.polvo.set(e, r)
  }
  destroy() {
    for (let e of this.mallas) e.mesh.destroy()
  }
};

/* seguimiento-con-pegamento.js::vp */
var PR_seg_vp = {
  halo: .2,
  charco: .95,
  color: 16756824,
  alfaHalo: .8,
  alfaCharco: .42
};

/* textura-DMd0HBgn.js::Ir */
var PR_tex_Ir = [{

  dx: -9,

  alto: 44

}, {

  dx: 0,

  alto: 52

}, {

  dx: 9,

  alto: 44

}];

/* seguimiento-con-pegamento.js::_p */
var PR_seg__p = 10001;

/* seguimiento-con-pegamento.js::yp */
var PR_seg_yp = {
  lenta: 1.9,
  rapida: 8.1,
  hondo: .22,
  parpadeo: 2.8
};

/* seguimiento-con-pegamento.js::bp */
var PR_seg_bp = {
  porSegundo: .35,
  color: 16767120
};

/* seguimiento-con-pegamento.js::Sp */
var PR_seg_Sp = class {
  candelabros = [];
  fx;
  tiempo = 0;
  chispa = 0;
  constructor(e, t, n, r) {
    this.fx = r;
    let i = e => {
      let t = new w(T().glow);
      return t.anchor.set(.5), t.blendMode = `add`, t.tint = PR_seg_vp.color, e.addChild(t), t
    };
    e.forEach((e, r) => {
      let a = Tt(e.forma),
        o = PR_tex_Ir.map((e, t) => {
          let o = i(n);
          return o.zIndex = PR_seg__p, {
            en: {
              x: a.x + e.dx,
              z: a.z
            },
            alto: e.alto,
            halo: o,
            fase: r * 2.3 + t * 1.1,
            baja: 0
          }
        });
      this.candelabros.push({
        apoyo: a,
        llamas: o,
        charco: i(t)
      })
    })
  }
  update(e, t) {
    this.tiempo = (this.tiempo + t) % 3600;
    for (let n of this.candelabros) {
      let r = 0;
      for (let i of n.llamas) {
        i.baja <= 0 && Math.random() < t / PR_seg_yp.parpadeo && (i.baja = .06 + Math.random() * .06), i.baja = Math.max(0, i.baja - t);
        let n = this.tiempo + i.fase,
          a = 1 - PR_seg_yp.hondo * (.5 + .5 * Math.sin(n * PR_seg_yp.lenta * Math.PI * 2)) * (.6 + .4 * Math.sin(n * PR_seg_yp.rapida * Math.PI * 2)) - (i.baja > 0 ? .3 : 0);
        r += a;
        let o = _(i.en.x, i.en.z, e),
          s = v(i.en.z);
        i.halo.position.set(o.sx, o.sy - i.alto * s), i.halo.scale.set(PR_seg_vp.halo * s * (.9 + .1 * a)), i.halo.alpha = PR_seg_vp.alfaHalo * a, this.chispa -= t * PR_seg_bp.porSegundo, this.chispa <= 0 && (this.chispa += 1, this.chispear(o.sx, o.sy - i.alto * s, s))
      }
      let i = r / n.llamas.length,
        a = _(n.apoyo.x, n.apoyo.z, e),
        o = v(n.apoyo.z),
        s = PR_seg_vp.charco * o * (.95 + .05 * i);
      n.charco.position.set(a.sx, a.sy), n.charco.scale.set(s, s * .5), n.charco.alpha = PR_seg_vp.alfaCharco * i
    }
  }
  chispear(e, t, n) {
    let r = T();
    this.fx.particles.burst(1, () => ({
      texture: r.spark,
      x: e + (Math.random() - .5) * 3 * n,
      y: t,
      vx: (Math.random() - .5) * 10 * n,
      vy: -(14 + Math.random() * 16) * n,
      drag: .5,
      life: .5 + Math.random() * .4,
      scaleFrom: .05 * n,
      scaleTo: .02 * n,
      alphaFrom: 1,
      alphaTo: 0,
      tint: PR_seg_bp.color,
      blend: `add`,
      depthScale: n
    }))
  }
  destroy() {
    for (let e of this.candelabros) {
      for (let t of e.llamas) t.halo.destroy();
      e.charco.destroy()
    }
  }
};

/* seguimiento-con-pegamento.js::xp */
var PR_seg_xp = {
  porSegundo: .9,
  velocidad: 9,
  vida: [5, 8],
  alfa: .11,
  colores: [6961806, 5122672, 9066164]
};

/* seguimiento-con-pegamento.js::Cp */
var PR_seg_Cp = class {
  mapa;
  fx;
  cuenta = .5;
  constructor(e, t) {
    this.mapa = e, this.fx = t
  }
  update(e, t) {
    if (this.cuenta -= t * PR_seg_xp.porSegundo, this.cuenta > 0) return;
    this.cuenta += 1;
    let n = Math.random() < .5 ? -1 : 1,
      r = 30 + Math.random() * (this.mapa.depth - 60),
      i = -n * (this.mapa.halfWidth - 20),
      a = _(i, r, e),
      o = v(r),
      s = T(),
      c = PR_seg_xp.vida[0] + Math.random() * (PR_seg_xp.vida[1] - PR_seg_xp.vida[0]),
      l = PR_seg_xp.colores[Math.floor(Math.random() * PR_seg_xp.colores.length)] ?? PR_seg_xp.colores[0];
    this.fx.smoke.burst(1, () => ({
      texture: s.puff,
      x: a.sx,
      y: a.sy - (10 + Math.random() * 14) * o,
      vx: n * PR_seg_xp.velocidad * o * (.8 + Math.random() * .4),
      vy: -(1 + Math.random() * 2) * o,
      drag: 0,
      life: c,
      scaleFrom: .9 * o,
      scaleTo: 1.6 * o,
      alphaFrom: PR_seg_xp.alfa,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * .2,
      tint: l,
      depthScale: o
    }))
  }
};

/* seguimiento-con-pegamento.js::yc */
var PR_seg_yc = window.PR_IDIOMA.dicc(`roomSigns`);

/* seguimiento-con-pegamento.js::gc */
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

/* seguimiento-con-pegamento.js::G */
var PR_seg_G = {
  alto: 30,
  rebanada: 10,
  zocalo: 5,
  sombra: 9,
  sombraAlfa: .28,
  tenue: .45
};

/* seguimiento-con-pegamento.js::mc */
var PR_seg_mc = new Map;

/* seguimiento-con-pegamento.js::fc */
var PR_seg_fc = {
  alto: 11,
  paso: 4,
  aire: 3
};

/* seguimiento-con-pegamento.js::dc */
var PR_seg_dc = {
  marco: 3021840,
  fondo: 8015404,
  luz: 10119742,
  sombra: 6175264,
  letra: 16049340
};

/* seguimiento-con-pegamento.js::uc */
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

/* seguimiento-con-pegamento.js::pc */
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

/* seguimiento-con-pegamento.js::hc */
function PR_seg_hc(e) {
  let t = PR_seg_mc.get(e);
  if (t) return t;
  let n = PR_tex_Hi(PR_seg_pc(e));
  return PR_seg_mc.set(e, n), n
}

/* seguimiento-con-pegamento.js::K */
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

/* seguimiento-con-pegamento.js::q */
function PR_seg_q(e, t, n, r) {
  let i = _(e, t, r);
  return [i.sx, i.sy - n * i.scale]
}

/* seguimiento-con-pegamento.js::vc */
function PR_seg_vc(e, t, n, r, i, a, o) {
  return [...PR_seg_q(e, t, i, o), ...PR_seg_q(n, r, i, o), ...PR_seg_q(n, r, a, o), ...PR_seg_q(e, t, a, o)]
}

/* seguimiento-con-pegamento.js::_c */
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
      o && (s = new w(PR_seg_hc(o)), s.anchor.set(.5, 1), s.zIndex = -n.zMin + .003, r.addChild(s)), this.tramos.push({
        forma: n,
        rebanadas: e,
        frente: a,
        cartel: s
      })
    }
  }
  update(e, t) {
    this.sombra.clear();
    for (let n of this.tramos) {
      let r = t && this.tapaA(n.forma, t.pos) ? PR_seg_G.tenue : 1;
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

/* seguimiento-con-pegamento.js::Ps */
var PR_seg_Ps = {
  halo: .42,
  charco: .85,
  color: 16754768,
  alfaHalo: .85,
  alfaCharco: .5
};

/* seguimiento-con-pegamento.js::Ns */
var PR_seg_Ns = 10001;

/* seguimiento-con-pegamento.js::Fs */
var PR_seg_Fs = {
  lenta: 1.7,
  rapida: 7.3,
  hondo: .18,
  parpadeo: 3.5
};

/* seguimiento-con-pegamento.js::Is */
var PR_seg_Is = class {
  faroles = [];
  tiempo = 0;
  constructor(e, t, n) {
    let r = e => {
      let t = new w(T().glow);
      return t.anchor.set(.5), t.blendMode = `add`, t.tint = PR_seg_Ps.color, e.addChild(t), t
    };
    e.forEach((e, i) => {
      let a = r(n);
      a.zIndex = PR_seg_Ns, this.faroles.push({
        apoyo: Tt(e.forma),
        halo: a,
        charco: r(t),
        fase: i * 2.3,
        baja: 0
      })
    })
  }
  update(e, t) {
    this.tiempo = (this.tiempo + t) % 3600;
    for (let n of this.faroles) {
      n.baja <= 0 && Math.random() < t / PR_seg_Fs.parpadeo && (n.baja = .08 + Math.random() * .06), n.baja = Math.max(0, n.baja - t);
      let r = this.tiempo + n.fase,
        i = 1 - PR_seg_Fs.hondo * (.5 + .5 * Math.sin(r * PR_seg_Fs.lenta * Math.PI * 2)) * (.6 + .4 * Math.sin(r * PR_seg_Fs.rapida * Math.PI * 2)) - (n.baja > 0 ? .25 : 0),
        a = _(n.apoyo.x, n.apoyo.z, e),
        o = v(n.apoyo.z);
      n.halo.position.set(a.sx, a.sy - 24 * o), n.halo.scale.set(PR_seg_Ps.halo * o * (.92 + .08 * i)), n.halo.alpha = PR_seg_Ps.alfaHalo * i;
      let s = PR_seg_Ps.charco * o * (.95 + .05 * i);
      n.charco.position.set(a.sx, a.sy), n.charco.scale.set(s, s * .5), n.charco.alpha = PR_seg_Ps.alfaCharco * i
    }
  }
  destroy() {
    for (let e of this.faroles) e.halo.destroy(), e.charco.destroy()
  }
};

/* seguimiento-con-pegamento.js::Gs */
var PR_seg_Gs = new Map;

/* seguimiento-con-pegamento.js::Ls */
var PR_seg_Ls = [1456670, 2383916, 3836988, 6075472];

/* seguimiento-con-pegamento.js::Rs */
function PR_seg_Rs() {
  let e = PRI_emb_u(5, 3);
  for (let [t, n, r] of [
      [1, 0, .95],
      [2, 0, .8],
      [3, 0, .6],
      [0, 1, .3],
      [1, 1, .6],
      [2, 1, .55],
      [3, 1, .45],
      [4, 1, .05],
      [2, 2, .3],
      [3, 2, .25]
    ]) PRI_emb_d(e, t, n, PRI_emb_p(PR_seg_Ls, r, t, n, 0));
  return e
}

/* seguimiento-con-pegamento.js::zs */
var PR_seg_zs = {
  blanca: {
    canon: 9082534,
    sombra: 13161182,
    luz: 16185596
  },
  parda: {
    canon: 4863526,
    sombra: 9071178,
    luz: 13149306
  }
};

/* seguimiento-con-pegamento.js::Bs */
function PR_seg_Bs(e) {
  let t = PR_seg_zs[e],
    n = PRI_emb_u(7, 3);
  for (let e = 0; e < 7; e++) PRI_emb_d(n, e, 1, e === 0 ? t.sombra : t.canon);
  for (let e = 1; e < 6; e++) PRI_emb_d(n, e, 0, e < 5 ? t.luz : t.sombra);
  for (let e = 2; e < 6; e++) PRI_emb_d(n, e, 2, t.sombra);
  return n
}

/* seguimiento-con-pegamento.js::Vs */
function PR_seg_Vs() {
  let e = PRI_emb_u(5, 5),
    t = {
      borde: 6196412,
      blanco: 16777215,
      centro: 14217471
    };
  return [`..b..`, `.bwb.`, `bwcwb`, `.bwb.`, `..b..`].forEach((n, r) => {
    [...n].forEach((n, i) => {
      n !== `.` && PRI_emb_d(e, i, r, n === `b` ? t.borde : n === `c` ? t.centro : t.blanco)
    })
  }), e
}

/* seguimiento-con-pegamento.js::Ks */
function PR_seg_Ks(e) {
  let t = PR_seg_Gs.get(e);
  if (t) return t;
  let n = PR_tex_Hi({
    hoja: PR_seg_Rs,
    "pluma-blanca": () => PR_seg_Bs(`blanca`),
    "pluma-parda": () => PR_seg_Bs(`parda`),
    copo: PR_seg_Vs
  } [e]());
  return PR_seg_Gs.set(e, n), n
}

/* seguimiento-con-pegamento.js::Us */
var PR_seg_Us = {
  hoja: {
    v: 230,
    vida: 4.6
  },
  "pluma-blanca": {
    v: 160,
    vida: 6.2
  },
  "pluma-parda": {
    v: 160,
    vida: 6.2
  },
  copo: {
    v: 270,
    vida: 3.8
  },
  veta: {
    v: 430,
    vida: 2.4
  },
  levanta: {
    v: 110,
    vida: 1.1
  }
};

/* seguimiento-con-pegamento.js::Ws */
var PR_seg_Ws = 2;

/* seguimiento-con-pegamento.js::qs */
var PR_seg_qs = class {
  area;
  cada;
  estilo;
  fx;
  pesoTotal;
  relojPropio = 0;
  cuentas = {
    vuela: 0,
    vetas: 0,
    levanta: 0
  };
  viento = PRI_cur_Vn;
  constructor(e, t, n, r) {
    this.area = e, this.cada = t, this.estilo = n, this.fx = r, this.pesoTotal = n.vuela.reduce((e, t) => e + t.peso, 0);
    for (let e of n.vuela) PR_seg_Ks(e.que)
  }
  get ahora() {
    return this.viento
  }
  update(e, t, n) {
    this.relojPropio += t;
    let r = tt(n ?? this.relojPropio, this.cada);
    if (this.viento = r, r.fase === `calma`) return;
    let i = r.fase === `aviso`,
      a = i ? .4 + .6 * r.progreso : Math.max(.35, r.fuerza),
      o = this.estilo;
    this.cuentas.vuela += t * (i ? o.porSegundo.aviso : o.porSegundo.rafaga) * a, this.cuentas.vetas += t * o.vetas.porSegundo * (i ? 1 / 3 : 1) * a, o.levanta && !i && (this.cuentas.levanta += t * o.levanta.porSegundo * r.fuerza);
    let s = () => Math.random() < .7 ? 0 : Math.random();
    for (; this.cuentas.vuela >= 1; this.cuentas.vuela--) this.soltar(this.elegir(), r.lado, e, s());
    for (; this.cuentas.vetas >= 1; this.cuentas.vetas--) this.soltarVeta(r.lado, e, s());
    for (; this.cuentas.levanta >= 1; this.cuentas.levanta--) this.levantar(r.lado, r.fuerza, e)
  }
  elegir() {
    let e = Math.random() * this.pesoTotal;
    for (let t of this.estilo.vuela)
      if (e -= t.peso, e < 0) return t.que;
    return this.estilo.vuela[0]?.que ?? `hoja`
  }
  nacer(e, t, n) {
    let r = Math.random() * this.area.depth,
      i = v(r);
    return {
      x: (e >= 0 ? -16 : g.width + 16) + e * n * g.width,
      y: _(0, r, t).sy,
      s: i
    }
  }
  soltar(e, t, n, r) {
    let i = this.nacer(t, n, r),
      a = PR_seg_Us[e],
      o = e === `pluma-blanca` || e === `pluma-parda`,
      s = e === `copo`;
    this.fx.particles.spawn({
      texture: PR_seg_Ks(e),
      x: i.x,
      y: i.y - (4 + Math.random() * (s ? 60 : 36)) * i.s,
      vx: t * a.v * (.8 + Math.random() * .4) * i.s,
      vy: (s ? 12 + Math.random() * 18 : (Math.random() - .5) * (o ? 14 : 30)) * i.s,
      life: a.vida,
      scaleFrom: (s ? 1 : PR_seg_Ws) * i.s,
      scaleTo: (s ? 1 : PR_seg_Ws) * i.s,
      alphaFrom: 1,
      alphaTo: s ? .6 : 1,
      rotation: s ? 0 : Math.random() * Math.PI * 2,
      rotationSpeed: s ? 0 : (Math.random() - .5) * (o ? 3 : 12),
      depthScale: i.s
    })
  }
  soltarVeta(e, t, n) {
    let r = this.nacer(e, t, n),
      {
        color: i,
        alfa: a
      } = this.estilo.vetas;
    this.fx.particles.spawn({
      texture: T().streak,
      x: r.x,
      y: r.y - (6 + Math.random() * 44) * r.s,
      vx: e * PR_seg_Us.veta.v * (.85 + Math.random() * .3) * r.s,
      life: PR_seg_Us.veta.vida,
      scaleFrom: .24 * r.s,
      scaleTo: .3 * r.s,
      alphaFrom: a,
      alphaTo: 0,
      tint: i,
      stretch: 3,
      faceVelocity: !0,
      depthScale: r.s
    })
  }
  levantar(e, t, n) {
    let r = this.estilo.levanta;
    if (!r) return;
    let i = Math.random() * this.area.depth,
      a = (Math.random() * 2 - 1) * this.area.halfWidth,
      o = _(a, i, n),
      s = v(i);
    this.fx.particles.spawn({
      texture: T().puff,
      x: o.sx,
      y: o.sy,
      vx: e * PR_seg_Us.levanta.v * (.5 + t * .5) * s,
      vy: -(14 + Math.random() * 18) * s,
      drag: .6,
      life: PR_seg_Us.levanta.vida * (.7 + Math.random() * .6),
      scaleFrom: .08 * s,
      scaleTo: .24 * s,
      alphaFrom: r.alfa,
      alphaTo: 0,
      tint: r.color,
      depthScale: s
    })
  }
};

/* seguimiento-con-pegamento.js::Hs */
var PR_seg_Hs = {
  copas: {
    vuela: [{
      que: `hoja`,
      peso: 6
    }, {
      que: `pluma-blanca`,
      peso: 1
    }, {
      que: `pluma-parda`,
      peso: 1
    }],
    porSegundo: {
      aviso: 26,
      rafaga: 72
    },
    vetas: {
      color: 16054508,
      alfa: .55,
      porSegundo: 48
    }
  },
  nieve: {
    vuela: [{
      que: `copo`,
      peso: 1
    }],
    porSegundo: {
      aviso: 40,
      rafaga: 130
    },
    vetas: {
      color: 16777215,
      alfa: .6,
      porSegundo: 56
    },
    levanta: {
      color: 12903167,
      alfa: .75,
      porSegundo: 55
    }
  }
};

/* seguimiento-con-pegamento.js::Ul */
var PR_seg_Ul = [{
  x: -318,
  z: 66,
  r: 15
}, {
  x: 318,
  z: 414,
  r: 15
}, {
  x: -196,
  z: 452,
  r: 11
}, {
  x: 196,
  z: 28,
  r: 11
}];

/* seguimiento-con-pegamento.js::Vl */
var PR_seg_Vl = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uLado;
uniform float uHierve;
uniform float uSopla;
uniform float uSemilla;
${Pt}

void main() {
  vec2 t = floor(vUV * uLado) + 0.5;
  vec4 c = texture(uTexture, t / uLado);
  float esAgua = step(c.r + 0.08, c.b) * step(0.01, c.a);
  vec2 q = (t - uLado * 0.5) / (uLado * 0.5);
  float d = length(q);
  // ondas que salen del centro: más rápidas y más juntas cuanto más hierve
  float onda = sin(d * (16.0 + uHierve * 10.0) - uTime * (1.6 + uHierve * 9.0) + uSemilla);
  float bandas = step(0.72 - uHierve * 0.2, onda) * (0.05 + uHierve * 0.08);
  // burbujas: una por celda de 3 texeles, que aparece y revienta en su texel del medio
  vec2 celda = floor(t / 3.0);
  vec2 enCelda = t - celda * 3.0;
  float medio = step(abs(enCelda.x - 1.5) + abs(enCelda.y - 1.5), 0.6);
  float ritmo = 0.7 + uHierve * 3.2;
  float fase = uTime * ritmo + hash(celda + uSemilla) * 7.0;
  float hay = step(hash(celda * 1.37 + floor(fase) + uSemilla), 0.04 + uHierve * 0.4 * (1.0 - d * 0.4));
  float burbuja = hay * medio * step(0.55, fract(fase));
  float ruido = noise(t * 0.22 + vec2(uTime * 0.4, -uTime * 0.3) + uSemilla);
  float sube = uHierve * 0.16 * (1.0 - d) + step(0.62, ruido) * 0.04;
  float espuma = uSopla * clamp(1.15 - d * 0.9 + (ruido - 0.5) * 0.5, 0.0, 1.0);
  float brillo = esAgua * (bandas + burbuja * (0.35 + uHierve * 0.3) + sube);
  vec3 col = c.rgb + brillo * vec3(0.7, 0.95, 1.0) * c.a;
  col = mix(col, vec3(0.9, 0.98, 1.0) * c.a, esAgua * floor(espuma * 3.0 + 0.5) / 3.0 * 0.85);
  finalColor = vec4(col, c.a);
}
`;

/* seguimiento-con-pegamento.js::Hl */
function PR_seg_Hl(e, t) {
  let n = PRal_n.from({
      gl: {
        vertex: At,
        fragment: PR_seg_Vl,
        name: `agua-de-geiser`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        geiserUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uLado: {
            value: Math.max(1, e.width),
            type: `f32`
          },
          uHierve: {
            value: 0,
            type: `f32`
          },
          uSopla: {
            value: 0,
            type: `f32`
          },
          uSemilla: {
            value: t,
            type: `f32`
          }
        }
      }
    }),
    r = n.resources.geiserUniforms.uniforms;
  return {
    shader: n,
    avanzar(e, t, n) {
      r.uTime = (r.uTime + e) % 3600, r.uHierve = t, r.uSopla = n
    }
  }
}

/* seguimiento-con-pegamento.js::ql */
function PR_seg_ql(e, t) {
  let n = new w(e);
  return n.anchor.set(.5, 1), n.blendMode = `add`, n.tint = t, n.alpha = 0, n
}

/* seguimiento-con-pegamento.js::Gl */
var PR_seg_Gl = {
  quieto: .6,
  aviso: 20,
  sopla: 42,
  queda: 1.6,
  charco: .5
};

/* seguimiento-con-pegamento.js::Wl */
var PR_seg_Wl = {
  alto: 170,
  sube: .14,
  cae: .3,
  nucleo: 1.5,
  halo: 3.4
};

/* seguimiento-con-pegamento.js::Kl */
var PR_seg_Kl = {
  sopla: 55,
  arranque: 22,
  avisoSaltan: 8
};

/* seguimiento-con-pegamento.js::Jl */
var PR_seg_Jl = class {
  geiseres = [];
  charcos = [];
  fx;
  relojPropio = 0;
  constructor(e, t, n, r) {
    this.fx = r;
    let i = T();
    PR_seg_Ul.forEach((e, n) => {
      let r = PR_tex_Hi(PRrec_sueltas.anillo(e.r, 32320 + n * 13)),
        i = PR_seg_Hl(r, 3.1 + n),
        a = PR_ens_bl(r, e, i.shader);
      t.addChild(a.mesh), this.charcos.push({
        centro: {
          x: e.x,
          z: e.z
        },
        malla: a,
        agua: i
      })
    }), e.obstaculos.forEach((e, r) => {
      if (e.tipo !== `geiser` || !e.horario || e.forma.forma !== `circulo`) return;
      let a = {
          x: e.forma.x,
          z: e.forma.z
        },
        o = PR_tex_Hi(PRrec_sueltas.boca(e.forma.radio, 28240 + r * 29)),
        s = PR_seg_Hl(o, r * 1.7),
        c = PR_ens_bl(o, a, s.shader);
      t.addChild(c.mesh);
      let l = new C;
      l.zIndex = -a.z;
      let u = PR_seg_ql(i.glow, 11068144),
        d = PR_seg_ql(i.glow, 15924479),
        f = PR_seg_ql(i.disc, 14219007);
      f.anchor.set(.5, .5), l.addChild(u, d, f), n.addChild(l), this.geiseres.push({
        centro: a,
        radio: e.forma.radio,
        horario: e.horario,
        boca: c,
        agua: s,
        columna: l,
        nucleo: d,
        halo: u,
        base: f,
        soplando: !1,
        despues: 1 / 0
      })
    })
  }
  update(e, t, n) {
    this.relojPropio += t;
    let r = n ?? this.relojPropio;
    for (let n of this.charcos) n.agua.avanzar(t, .08, 0), n.malla.update(e), Math.random() < PR_seg_Gl.charco * t && this.vapor(n.centro, e, .12, .6);
    for (let n of this.geiseres) this.actualizar(n, e, t, r)
  }
  actualizar(e, t, n, r) {
    let i = PRI_cur_prFaseHorario(e.horario, r),
      a = e.horario.dura ?? 0,
      o = i.fase === `aviso` ? 1 - i.falta / e.horario.aviso : 0,
      s = i.fase === `encendido` ? Math.min(1, i.hace / PR_seg_Wl.sube) * Math.min(1, (a - i.hace) / PR_seg_Wl.cae) : 0;
    i.fase === `encendido` && !e.soplando && i.hace < PR_seg_Wl.sube && this.arranque(e, t), e.soplando && i.fase !== `encendido` && (e.despues = 0), e.soplando = i.fase === `encendido`, e.despues += n, e.agua.avanzar(n, i.fase === `encendido` ? 1 : .06 + o * .94, s), e.boca.update(t), this.dibujarColumna(e, t, s, o);
    let c = e.despues < PR_seg_Gl.queda ? 1 - e.despues / PR_seg_Gl.queda : 0,
      l = i.fase === `encendido` ? PR_seg_Gl.sopla * Math.max(.3, s) : PR_seg_Gl.quieto + o * PR_seg_Gl.aviso + c * PR_seg_Gl.aviso;
    this.cada(l * n, () => this.vapor(e.centro, t, .18 + o * .22 + s * .3 + c * .15, .6 + s * 2.2 + o * .5, e.radio * .5, s * PR_seg_Wl.alto * .7)), i.fase === `encendido` ? this.cada(PR_seg_Kl.sopla * s * n, () => this.gota(e, t, 1)) : o > .25 && this.cada(PR_seg_Kl.avisoSaltan * o * n, () => this.gota(e, t, .25))
  }
  dibujarColumna(e, t, n, r) {
    let i = _(e.centro.x, e.centro.z, t),
      a = v(e.centro.z),
      o = 1 + Math.sin(this.relojPropio * 31 + e.centro.x) * .06;
    e.columna.position.set(i.sx, i.sy);
    let s = PR_seg_Wl.alto * a * n,
      c = T().glow.width;
    e.nucleo.scale.set(e.radio * PR_seg_Wl.nucleo * a * o / c, s * 1.25 / c), e.nucleo.alpha = .7 * n, e.halo.scale.set(e.radio * PR_seg_Wl.halo * a / c, s / c), e.halo.alpha = .42 * n, e.base.scale.set(e.radio * 2.4 * a / c, e.radio * 1.1 * a / c), e.base.alpha = .3 * n + .22 * r, e.columna.visible = n > 0 || r > 0
  }
  arranque(e, t) {
    for (let n = 0; n < PR_seg_Kl.arranque; n++) this.gota(e, t, 1.3);
    for (let n = 0; n < 6; n++) this.vapor(e.centro, t, .45, 2.6, e.radio * .6)
  }
  cada(e, t) {
    let n = Math.floor(e);
    Math.random() < e - n && n++;
    for (let e = 0; e < n; e++) t()
  }
  vapor(e, t, n, r, i = 6, a = 0) {
    let o = _(e.x, e.z, t),
      s = v(e.z),
      c = T();
    this.fx.smoke.burst(1, () => ({
      texture: c.puff,
      x: o.sx + (Math.random() - .5) * i * 2 * s,
      y: o.sy - (Math.random() * 6 + Math.random() * a) * s,
      vx: (Math.random() - .5) * 18 * s,
      vy: -(18 + Math.random() * 24) * r * s,
      drag: .9,
      life: .9 + Math.random() * .6,
      scaleFrom: (.22 + a * .002) * s,
      scaleTo: (.5 + r * .28) * s,
      alphaFrom: n,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * 1.5,
      tint: 16055295,
      depthScale: s
    }))
  }
  gota(e, t, n) {
    let r = _(e.centro.x, e.centro.z, t),
      i = v(e.centro.z),
      a = T(),
      o = Math.random() < .3;
    this.fx.particles.burst(1, () => ({
      texture: o ? a.drop : a.glow,
      x: r.sx + (Math.random() - .5) * e.radio * .8 * i,
      y: r.sy - Math.random() * 10 * i * n,
      vx: (Math.random() - .5) * 90 * i * n,
      vy: -(220 + Math.random() * 170) * i * n,
      gravity: 560 * i,
      drag: .15,
      life: .55 + Math.random() * .45 * n,
      scaleFrom: (o ? .08 : .1) * i,
      scaleTo: (o ? .06 : .04) * i,
      alphaFrom: .9,
      alphaTo: .1,
      faceVelocity: !0,
      stretch: o ? 1 : 1.8,
      tint: o ? 16777215 : 15662079,
      ...o ? {} : {
        blend: `add`
      },
      depthScale: i
    }))
  }
  destroy() {
    for (let e of this.charcos) e.malla.mesh.destroy();
    for (let e of this.geiseres) e.boca.mesh.destroy(), e.columna.destroy({
      children: !0
    })
  }
};

/* seguimiento-con-pegamento.js::eu */
var PR_seg_eu = {
  alpha: .3,
  achatado: .3
};

/* seguimiento-con-pegamento.js::nu */
function PR_seg_nu(e, t) {
  let n = new w(e);
  return n.anchor.set(.5), n.blendMode = `add`, n.tint = t, n
}

/* seguimiento-con-pegamento.js::Yl */
var PR_seg_Yl = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uTam;
${Pt}

const vec3 HONDO = vec3(0.09, 0.24, 0.36);
const vec3 MEDIO = vec3(0.18, 0.44, 0.6);
const vec3 CLARO = vec3(0.5, 0.78, 0.9);
const vec3 BLANCO = vec3(0.9, 0.97, 1.0);

void main() {
  vec2 t = floor(vUV * uTam) + 0.5;
  vec4 c = texture(uTexture, t / uTam);
  float agua = step(0.9, c.b) * step(c.r, 0.05) * step(c.g, 0.05) * step(0.5, c.a);
  if (agua < 0.5) {
    finalColor = c;
    return;
  }
  float y = t.y / uTam.y;
  float vel = 46.0 + hash(vec2(t.x, 3.0)) * 34.0;
  float hilo = noise(vec2(t.x * 0.45, (t.y - uTime * vel) * 0.07));
  float raya = noise(vec2(t.x * 1.1 + 7.0, (t.y - uTime * vel * 1.4) * 0.22));
  float labio = 1.0 - smoothstep(0.0, 0.12, y - 0.1);
  float espuma = smoothstep(0.78, 1.0, y) + (noise(t * 0.5 + vec2(uTime * 3.0, -uTime * 5.0)) - 0.5) * 0.5 * step(0.8, y);
  float v = hilo * 0.55 + raya * 0.45 + labio * 0.35 + espuma * 0.9;
  vec3 col = v < 0.38 ? HONDO : v < 0.58 ? MEDIO : v < 0.82 ? CLARO : BLANCO;
  finalColor = vec4(col, 1.0);
}
`;

/* seguimiento-con-pegamento.js::Xl */
function PR_seg_Xl(e) {
  let t = PRal_n.from({
      gl: {
        vertex: At,
        fragment: PR_seg_Yl,
        name: `cascada`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        cascadaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uTam: {
            value: new Float32Array([Math.max(1, e.width), Math.max(1, e.height)]),
            type: `vec2<f32>`
          }
        }
      }
    }),
    n = t.resources.cascadaUniforms.uniforms;
  return {
    shader: t,
    avanzar(e) {
      n.uTime = (n.uTime + e) % 3600
    }
  }
}

/* seguimiento-con-pegamento.js::tu */
var PR_seg_tu = {
  puffs: 9
};

/* seguimiento-con-pegamento.js::Z */
var PR_seg_Z = {
  sacude: 7,
  sacudeDura: .24,
  destello: .2,
  destelloDura: .12,
  onda: .45,
  ondaLlega: 1.9,
  polvo: 24,
  piedras: 16,
  chispas: 28,
  fuego: 10,
  brillo: .3
};

/* seguimiento-con-pegamento.js::$l */
var PR_seg_$l = {
  dura: 5,
  puffs: 9
};

/* seguimiento-con-pegamento.js::Zl */
var PR_seg_Zl = {
  arriba: 90,
  costado: .5
};

/* seguimiento-con-pegamento.js::Ql */
var PR_seg_Ql = {
  fuego: 70,
  humo: 26,
  colores: [16773808, 16756800, 16738844, 13119514]
};

/* seguimiento-con-pegamento.js::ru */
var PR_seg_ru = class {
  meteoritos = [];
  fx;
  cascada = null;
  relojPropio = 0;
  tiempo = 0;
  constructor(e, t, n, r, i) {
    this.fx = i;
    let a = T();
    t && (this.cascada = this.armarCascada(t, n)), e.obstaculos.forEach((e, t) => {
      if (e.tipo !== `muro` || !e.horario || e.forma.forma !== `circulo`) return;
      let i = e.forma,
        o = e.golpe?.radio ?? i.radio,
        s = new E,
        c = new E,
        l = PR_tex_Hi(PRrec_sueltas.humo(o * .85, 255968 + t * 17)),
        u = new PR_ens_vl(l, [PR_ens_yl(i.x - l.width / 2, i.x + l.width / 2, i.z - l.height / 2, i.z + l.height / 2)]),
        d = PRrec_sueltas.roca(i.radio * 2, 255984 + t * 7),
        f = PR_tex_Hi(d.roca.lienzo),
        p = new w(f);
      p.anchor.set(d.roca.pieX / f.width, 1), p.zIndex = Et(i);
      let m = new w(PR_tex_Hi(d.brasas));
      m.anchor.copyFrom(p.anchor), m.blendMode = `add`, m.zIndex = p.zIndex + 5e-4;
      let h = new E,
        ee = f.width / 2 + 1;
      h.ellipse(ee * .3, -ee * PR_seg_eu.achatado * .75, ee, ee * PR_seg_eu.achatado).fill({
        color: 0,
        alpha: PR_seg_eu.alpha
      });
      let g = new C;
      g.zIndex = 1e6, g.addChild(PR_seg_nu(a.glow, 16742948), PR_seg_nu(a.glow, 16770720), new w(f));
      let te = g.children[2];
      te.anchor.set(.5), te.tint = 16763024;
      let ne = PR_seg_nu(a.glow, 16767136);
      ne.zIndex = 1e6, n.addChild(u.mesh, s, c, h), r.addChild(p, m, g, ne);
      for (let e of [u.mesh, s, c, h, p, m, g, ne]) e.visible = !1;
      this.meteoritos.push({
        forma: i,
        horario: e.horario,
        impacto: o,
        sombra: s,
        onda: c,
        quemadura: u,
        roca: p,
        brasas: m,
        sombraDeRoca: h,
        cabeza: g,
        destello: ne,
        cayo: !1
      })
    })
  }
  armarCascada(e, t) {
    let n = PR_tex_Hi(PRrec_sueltas.cascada(Math.round(e.hasta - e.desde), e.alto, 51804, e.agua ? e.agua.desde - e.desde : void 0, e.agua ? e.agua.hasta - e.desde : void 0)),
      r = PR_seg_Xl(n),
      i = new Float32Array(8),
      a = new kt({
        positions: i,
        uvs: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }),
      o = new Mt({
        geometry: a,
        shader: r.shader,
        texture: n
      }),
      s = PR_seg_nu(T().glow, 13626102);
    return t.addChild(o, s), {
      mesh: o,
      shader: r,
      bruma: s,
      de: e,
      pos: i
    }
  }
  update(e, t, n) {
    this.relojPropio += t, this.tiempo = (this.tiempo + t) % 3600;
    let r = n ?? this.relojPropio;
    this.cascada && this.dibujarCascada(e, t);
    for (let n of this.meteoritos) this.actualizar(n, e, t, r)
  }
  dibujarCascada(e, t) {
    let n = this.cascada;
    if (!n) return;
    n.shader.avanzar(t);
    let r = _(n.de.desde, 480, e),
      i = _(n.de.hasta, 480, e),
      a = v(480),
      o = d(480) + 1,
      s = o - n.de.alto * a;
    n.pos.set([r.sx, s, i.sx, s, i.sx, o, r.sx, o]), n.mesh.geometry.positions = n.pos;
    let ag = n.de.agua ?? n.de,
      ra = _(ag.desde, 480, e),
      ia = _(ag.hasta, 480, e),
      c = (ra.sx + ia.sx) / 2,
      l = (ia.sx - ra.sx) * .62;
    if (n.bruma.position.set(c, o - 2), n.bruma.scale.set(l / T().glow.width, 14 * a / T().glow.width), n.bruma.alpha = .22 + Math.sin(this.tiempo * 1.7) * .05, Math.random() < PR_seg_tu.puffs * t) {
      let e = T();
      this.fx.smoke.burst(1, () => ({
        texture: e.puff,
        x: c + (Math.random() - .5) * l * .8,
        y: o - Math.random() * 6,
        vx: (Math.random() - .5) * 14,
        vy: -(6 + Math.random() * 10),
        drag: .6,
        life: 1.6 + Math.random() * .8,
        scaleFrom: .35 * a,
        scaleTo: .8 * a,
        alphaFrom: .2,
        alphaTo: 0,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * .6,
        tint: 15135994,
        depthScale: a
      }))
    }
  }
  actualizar(e, t, n, r) {
    let i = PRI_cur_prFaseHorario(e.horario, r),
      a = {
        x: e.forma.x,
        z: e.forma.z
      },
      o = _(a.x, a.z, t),
      s = v(a.z);
    if (e.sombra.visible = i.fase === `aviso`, e.cabeza.visible = i.fase === `aviso`, i.fase === `aviso`) {
      let r = 1 - i.falta / e.horario.aviso;
      this.dibujarSombra(e, a, t, r), this.dibujarCabeza(e, o, s, r, n)
    }
    let c = i.fase === `encendido`;
    c && !e.cayo && i.hace < PR_seg_Z.onda && this.impactar(e, o, s), e.cayo = c;
    for (let t of [e.quemadura.mesh, e.roca, e.brasas, e.sombraDeRoca]) t.visible = c;
    if (!c) {
      e.onda.visible = !1, e.destello.visible = !1;
      return
    }
    let l = i.fase === `encendido` ? i.hace : 0;
    e.quemadura.update(t);
    let u = Tt(e.forma),
      d = _(u.x, u.z, t),
      f = v(u.z);
    e.roca.position.set(d.sx, d.sy), e.roca.scale.set(f), e.brasas.position.set(d.sx, d.sy), e.brasas.scale.set(f), e.sombraDeRoca.position.set(d.sx, d.sy), e.sombraDeRoca.scale.set(f);
    let p = Math.max(0, 1 - l / PR_seg_$l.dura);
    e.brasas.alpha = p * (.85 + Math.sin(this.tiempo * 9 + a.x) * .15), e.brasas.visible = p > 0, p > 0 && Math.random() < PR_seg_$l.puffs * p * n && this.humo(o.sx, o.sy - e.roca.height * .6, s, .32 * p + .08), this.dibujarOnda(e, a, t, l, o, s)
  }
  dibujarSombra(e, t, n, r) {
    let i = e.impacto * (.3 + .7 * r);
    e.sombra.clear(), this.elipse(e.sombra, t, e.impacto, n).fill({
      color: 0,
      alpha: .06 + .1 * r
    }), this.elipse(e.sombra, t, i, n).fill({
      color: 0,
      alpha: .14 + .3 * r * r
    }), this.elipse(e.sombra, t, i * .45, n).fill({
      color: 0,
      alpha: .16 * r
    })
  }
  dibujarCabeza(e, t, n, r, i) {
    let a = t.sy + PR_seg_Zl.arriba,
      o = 1 - r * r,
      s = t.sx - a * PR_seg_Zl.costado * o,
      c = t.sy - a * o - e.forma.radio * n;
    e.cabeza.position.set(s, c);
    let l = T().glow.width,
      u = n * (.7 + .3 * r),
      [d, f, p] = e.cabeza.children;
    d?.scale.set(e.forma.radio * 5 * u / l), d && (d.alpha = .55), f?.scale.set(e.forma.radio * 2.4 * u / l), f && (f.alpha = .85), p?.scale.set(n);
    let m = T(),
      h = this.veces(PR_seg_Ql.fuego * i);
    for (let e = 0; e < h; e++) {
      let e = PR_seg_Ql.colores[Math.floor(Math.random() * PR_seg_Ql.colores.length)] ?? 16756800;
      this.fx.particles.burst(1, () => ({
        texture: m.glow,
        x: s + (Math.random() - .5) * 6 * u,
        y: c + (Math.random() - .5) * 6 * u,
        vx: -(40 + Math.random() * 40) * PR_seg_Zl.costado * u,
        vy: -(40 + Math.random() * 40) * u,
        drag: 2,
        life: .25 + Math.random() * .2,
        scaleFrom: .42 * u,
        scaleTo: .08 * u,
        alphaFrom: .9,
        alphaTo: 0,
        tint: e,
        blend: `add`,
        depthScale: u
      }))
    }
    let ee = this.veces(PR_seg_Ql.humo * i);
    for (let e = 0; e < ee; e++) this.humo(s, c, u, .42, 3813944)
  }
  impactar(e, t, n) {
    this.fx.shake(PR_seg_Z.sacude, PR_seg_Z.sacudeDura), this.fx.flash(16769720, PR_seg_Z.destello, PR_seg_Z.destelloDura);
    let r = T(),
      i = e.impacto * n;
    this.fx.smoke.burst(PR_seg_Z.polvo, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: r.puff,
        x: t.sx + Math.cos(e) * i * .3,
        y: t.sy + Math.sin(e) * i * .15,
        vx: Math.cos(e) * (60 + Math.random() * 70) * n,
        vy: Math.sin(e) * (20 + Math.random() * 25) * n - 18 * n,
        drag: 2.2,
        life: .9 + Math.random() * .7,
        scaleFrom: .4 * n,
        scaleTo: 1.15 * n,
        alphaFrom: .6,
        alphaTo: 0,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 2,
        tint: 11839652,
        depthScale: n
      }
    }), this.fx.particles.burst(PR_seg_Z.fuego, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: r.glow,
        x: t.sx + Math.cos(e) * i * .2,
        y: t.sy - (6 + Math.random() * 10) * n,
        vx: Math.cos(e) * 40 * n,
        vy: -(20 + Math.random() * 40) * n,
        drag: 3,
        life: .3 + Math.random() * .15,
        scaleFrom: .5 * n,
        scaleTo: 1.3 * n,
        alphaFrom: .85,
        alphaTo: 0,
        tint: PR_seg_Ql.colores[Math.floor(Math.random() * 3)] ?? 16756800,
        blend: `add`,
        depthScale: n
      }
    }), this.fx.particles.burst(PR_seg_Z.piedras, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: r.rock,
        x: t.sx,
        y: t.sy - 4 * n,
        vx: Math.cos(e) * (50 + Math.random() * 90) * n,
        vy: -(120 + Math.random() * 140) * n,
        gravity: 520 * n,
        drag: .3,
        life: .6 + Math.random() * .3,
        scaleFrom: (.07 + Math.random() * .06) * n,
        scaleTo: .05 * n,
        alphaFrom: 1,
        alphaTo: .6,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - .5) * 14,
        tint: 6972016,
        depthScale: n
      }
    }), this.fx.particles.burst(PR_seg_Z.chispas, () => {
      let e = Math.random() * Math.PI * 2;
      return {
        texture: r.spark,
        x: t.sx,
        y: t.sy - 6 * n,
        vx: Math.cos(e) * (80 + Math.random() * 120) * n,
        vy: -(60 + Math.random() * 160) * n,
        gravity: 300 * n,
        drag: .8,
        life: .35 + Math.random() * .3,
        scaleFrom: .14 * n,
        scaleTo: .04 * n,
        alphaFrom: 1,
        alphaTo: 0,
        tint: PR_seg_Ql.colores[1],
        blend: `add`,
        faceVelocity: !0,
        depthScale: n
      }
    })
  }
  dibujarOnda(e, t, n, r, i, a) {
    let o = r / PR_seg_Z.onda;
    if (e.onda.visible = o < 1, e.destello.visible = o < 1, o >= 1) return;
    e.onda.clear();
    let s = e.forma.radio + e.impacto * PR_seg_Z.ondaLlega * Math.sqrt(o);
    this.elipse(e.onda, t, s, n).stroke({
      width: 3 * a * (1 - o) + 1,
      color: 16773328,
      alpha: .75 * (1 - o)
    }), this.elipse(e.onda, t, s * .8, n).stroke({
      width: 2 * a,
      color: 9076358,
      alpha: .4 * (1 - o)
    });
    let c = T().glow.width;
    e.destello.position.set(i.sx, i.sy - 6 * a), e.destello.scale.set(e.impacto * 3 * a / c, e.impacto * 1.6 * a / c), e.destello.alpha = PR_seg_Z.brillo * 3 * Math.max(0, 1 - o * 2)
  }
  elipse(e, t, n, r) {
    let i = _(t.x, t.z, r),
      a = _(t.x - n, t.z, r),
      o = _(t.x, t.z + n, r),
      s = _(t.x, t.z - n, r);
    return e.ellipse(i.sx, (o.sy + s.sy) / 2, i.sx - a.sx, Math.abs(s.sy - o.sy) / 2)
  }
  humo(e, t, n, r, i = 5919322) {
    let a = T();
    this.fx.smoke.burst(1, () => ({
      texture: a.puff,
      x: e + (Math.random() - .5) * 6 * n,
      y: t,
      vx: (Math.random() - .5) * 12 * n,
      vy: -(16 + Math.random() * 18) * n,
      drag: .8,
      life: 1.1 + Math.random() * .6,
      scaleFrom: .2 * n,
      scaleTo: .55 * n,
      alphaFrom: r,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * 1.2,
      tint: i,
      depthScale: n
    }))
  }
  veces(e) {
    let t = Math.floor(e);
    return Math.random() < e - t ? t + 1 : t
  }
  destroy() {
    this.cascada && (this.cascada.mesh.destroy(), this.cascada.bruma.destroy());
    for (let e of this.meteoritos) {
      for (let t of [e.sombra, e.onda, e.sombraDeRoca, e.roca, e.brasas, e.destello]) t.destroy();
      e.quemadura.mesh.destroy(), e.cabeza.destroy({
        children: !0
      })
    }
  }
};

/* seguimiento-con-pegamento.js::vo */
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

/* electricArcs-Cx-FISPw.js::r */
var PR_ele_r = {

  tramos: 8,

  desvio: .75,

  inercia: .3,

  tiron: .6,

  inclinacionMax: 1,

  inicioX: 0,

  subdiv: 1,

  rugosidad: .22,

  probRama: .55,

  largoRama: {

    min: .16,

    max: .38

  },

  anchoRama: .55,

  probRamita: .35,

  largoRamita: {

    min: .06,

    max: .14

  },

  anchoRamita: .35,

  techoSuelo: -.06

};

/* catalogo-BNIptfAU.js::g */
function PR_cat_g(e) {
  let t = Math.floor(e) >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
  }
}

/* shaderMesh-OgeghtXm.js::a */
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

/* lightningPath-CSWyNJBz.js::h */
function PR_lig_h(e) {

  return Math.max(0, e - 1) * 4

}

/* lightningPath-CSWyNJBz.js::g */
function PR_lig_g(e, t, n) {

  for (let r = 0; r < e - 1; r++) {

    let e = t + r * 4;

    n.push(e, e + 1, e + 3, e, e + 3, e + 2)

  }

}

/* thunderShaders-BFzdRUX0.js::l */
var PR_thu_l = `#version 300 es

precision highp float;

in vec2 vUV;

out vec4 finalColor;

uniform float uProgress; // frente del líder (en "arrive")

uniform float uLeader;   // brillo del líder (tenue)

uniform float uStroke;   // brillo de la descarga

uniform float uAfter;    // lo que queda en la retina

uniform float uCore;     // fracción del medio ancho que es núcleo blanco

uniform float uBody;     // fracción del medio ancho que es cuerpo amarillo

uniform vec4 uColor;



// el rayo de Pokémon como luz: núcleo blanco, cuerpo amarillo que se funde en el halo dorado, el ámbar

// solo en la caída del halo (nunca un filo); apenas un toque frío en el halo ancho

const vec3 WHITE = vec3(1.0);

const vec3 HOTWHITE = vec3(1.0, 0.97, 0.82);

const vec3 YELLOW = vec3(1.0, 0.88, 0.29);

const vec3 RIM = vec3(0.96, 0.55, 0.04);

const vec3 GOLD = vec3(1.0, 0.72, 0.12);

const vec3 AFTER = vec3(1.0, 0.78, 0.42);

const vec3 COOL = vec3(0.86, 0.92, 1.0);



// halo gaussiano reescalado para que valga 0 justo en el borde de la tira (d = 1)

float halo(float d, float k) {

  return max(0.0, (exp(-d * d * k) - exp(-k)) / (1.0 - exp(-k)));

}



float band(float d, float edge, float aa) {

  return 1.0 - smoothstep(edge - aa, edge + aa, d);

}



void main() {

  float d = abs(vUV.x);

  float aa = fwidth(vUV.x) + 1e-4;

  // núcleo con borde suave; cuerpo en gaussiana (≈0,2 en d = uBody) que se funde con el halo: sin bandas

  float core = 1.0 - smoothstep(uCore * 0.6, uCore + aa, d);

  float body = exp(-(d * d) / max(uBody * uBody, 1e-5) * 1.6);

  // solo lo que el frente ya recorrió; la punta recién formada brilla más (el escalón nuevo)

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

  // el ámbar vive en la caída del halo, no en un borde

  vec3 glowCol = mix(RIM, GOLD, g);



  // capas de afuera hacia adentro, premultiplicadas (el mesh se suma a la escena: es luz)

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

/* shaderMesh-OgeghtXm.js::o */
var PR_sha_o = e => ({

  value: e,

  type: `f32`

});

/* lightningPath-CSWyNJBz.js::m */
function PR_lig_m(e, t, n, r, i, a) {

  e[t] = n + i, e[t + 1] = r + a, e[t + 2] = n - i, e[t + 3] = r - a

}

/* lightningPath-CSWyNJBz.js::f */
function PR_lig_f(e, t, n, r, i, a) {

  for (let o = 0; o < r; o++) {

    let s = Math.max(0, o - 1),

      c = Math.min(r - 1, o + 1),

      l = e[o] - e[s],

      u = t[o] - t[s],

      d = e[c] - e[o],

      f = t[c] - t[o];

    Math.hypot(l, u) < 1e-9 && (l = d, u = f), Math.hypot(d, f) < 1e-9 && (d = l, f = u);

    let p = Math.hypot(l, u) || 1,

      h = Math.hypot(d, f) || 1,

      g = -u / p,

      _ = l / p,

      v = -f / h,

      y = d / h,

      b = g + v,

      x = _ + y,

      S = Math.hypot(b, x);

    S < 1e-6 ? (b = g, x = _) : (b /= S, x /= S);

    let C = Math.max(1 / 2, b * v + x * y),

      w = n[o] / C,

      T = e[o],

      E = t[o];

    o > 0 && PR_lig_m(i, (a + (o - 1) * 4 + 2) * 2, T, E, b * w, x * w), o < r - 1 && PR_lig_m(i, (a + o * 4) * 2, T, E, b * w, x * w)

  }

}

/* lightningPath-CSWyNJBz.js::p */
function PR_lig_p(e, t, n, r, i, a, o) {

  for (let s = 0; s < r - 1; s++) {

    let r = e[s],

      c = t[s],

      l = Math.hypot(e[s + 1] - r, t[s + 1] - c),

      u = l > 1e-9 ? (e[s + 1] - r) / l : 0,

      d = l > 1e-9 ? (t[s + 1] - c) / l : 1,

      f = Math.max(1e-6, (n[s] + n[s + 1]) / 2);

    for (let e = 0; e < 4; e++) {

      let t = (o + s * 4 + e) * 2;

      a[t] = ((i[t] - r) * -d + (i[t + 1] - c) * u) / f

    }

  }

}

/* lightningPath-CSWyNJBz.js::d */
function PR_lig_d(e, t, n, r, i, a, o) {

  PR_lig_f(e, t, n, r, i, o), PR_lig_p(e, t, n, r, i, a, o)

}

/* thunderShaders-BFzdRUX0.js::u */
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

/* lightningPath-CSWyNJBz.js::e */
var PR_lig_e = {

  tramos: 18,

  desvio: .6,

  inercia: .4,

  tiron: .55,

  inclinacionMax: 1.15,

  inicioX: .16,

  subdiv: 2,

  rugosidad: .28,

  probRama: .32,

  largoRama: {

    min: .1,

    max: .32

  },

  anchoRama: .5,

  probRamita: .25,

  largoRamita: {

    min: .04,

    max: .12

  },

  anchoRamita: .32,

  techoSuelo: -.04

};

/* lightningPath-CSWyNJBz.js::r */
function PR_lig_r(e, t) {

  let n = t.tramos,

    r = [{

      x: (e() * 2 - 1) * t.inicioX,

      y: -1

    }],

    i = [],

    a = 0;

  for (let o = 0; o < n - 1; o++) {

    let s = r[r.length - 1],

      c = -s.y,

      l = n - o,

      u = Math.atan2(-s.x, c);

    a = t.inercia * a + t.tiron * u + (e() * 2 - 1) * t.desvio, a = Math.max(-t.inclinacionMax, Math.min(t.inclinacionMax, a));

    let d = c / l * (.55 + e() * .9);

    r.push({

      x: s.x + Math.tan(a) * d,

      y: s.y + d

    }), i.push(a)

  }

  let o = r[r.length - 1];

  return i.push(Math.atan2(-o.x, -o.y)), r.push({

    x: 0,

    y: 0

  }), {

    points: r,

    rumbos: i

  }

}

/* lightningPath-CSWyNJBz.js::t */
function PR_lig_t(e, t, n, r) {

  let i = e.slice(),

    a = n;

  for (let e = 0; e < r; e++) {

    let e = [];

    for (let n = 0; n < i.length - 1; n++) {

      let r = i[n],

        o = i[n + 1],

        s = o.x - r.x,

        c = o.y - r.y,

        l = Math.hypot(s, c) || 1,

        u = (t() * 2 - 1) * a * l;

      e.push(r, {

        x: (r.x + o.x) / 2 + -c / l * u,

        y: (r.y + o.y) / 2 + s / l * u

      })

    }

    e.push(i[i.length - 1]), i = e, a *= .55

  }

  return i

}

/* lightningPath-CSWyNJBz.js::n */
function PR_lig_n(e) {

  let t = [0];

  for (let n = 1; n < e.length; n++) {

    let r = e[n - 1],

      i = e[n];

    t.push(t[n - 1] + Math.hypot(i.x - r.x, i.y - r.y))

  }

  return t

}

/* lightningPath-CSWyNJBz.js::a */
function PR_lig_a(e, t, r, i, a, o) {

  let s = PR_lig_n(e),

    c = s[s.length - 1] || 1;

  return {

    points: e,

    arrive: s.map(e => t + e / r),

    width: s.map(e => i + (a - i) * (e / c)),

    nivel: o

  }

}

/* lightningPath-CSWyNJBz.js::i */
function PR_lig_i(e, t, n, r, i) {

  let a = Math.max(2, Math.round(r * 26)),

    o = r / a,

    s = [t],

    c = [],

    l = n;

  for (let t = 0; t < a; t++) {

    let t = s[s.length - 1];

    l = Math.max(-1.35, Math.min(1.35, .7 * l + (e() * 2 - 1) * i.desvio * .8));

    let n = {

      x: t.x + Math.sin(l) * o,

      y: t.y + Math.cos(l) * o

    };

    if (n.y > i.techoSuelo) break;

    s.push(n), c.push(l)

  }

  return {

    points: s,

    rumbos: c

  }

}

/* lightningPath-CSWyNJBz.js::o */
function PR_lig_o(o, s = PR_lig_e) {

  let c = s,

    l = PR_lig_r(o, c),

    u = PR_lig_t(l.points, o, c.rugosidad, c.subdiv),

    d = PR_lig_n(u),

    f = d[d.length - 1] || 1,

    p = PR_lig_a(u, 0, f, 1, 1, 0),

    m = [],

    h = 2 ** c.subdiv;

  for (let e = 2; e < l.points.length - 3; e++) {

    if (o() >= c.probRama) continue;

    let n = l.points[e],

      r = p.arrive[e * h] ?? 0,

      s = o() < .5 ? -1 : 1,

      u = (l.rumbos[e] ?? 0) + s * (.45 + o() * .55),

      d = PR_lig_i(o, n, u, c.largoRama.min + o() * (c.largoRama.max - c.largoRama.min), c);

    if (d.points.length < 2) continue;

    let g = PR_lig_a(PR_lig_t(d.points, o, c.rugosidad, 1), r, f, c.anchoRama, c.anchoRama * .25, 1);

    m.push(g);

    for (let e = 1; e < d.points.length - 1; e++) {

      if (o() >= c.probRamita) continue;

      let t = d.points[e],

        n = o() < .5 ? -1 : 1,

        s = c.largoRamita.min + o() * (c.largoRamita.max - c.largoRamita.min),

        l = PR_lig_i(o, t, (d.rumbos[e] ?? u) + n * (.5 + o() * .5), s, c);

      l.points.length < 2 || m.push(PR_lig_a(l.points, g.arrive[e * 2] ?? r, f, c.anchoRamita, c.anchoRamita * .2, 2))

    }

  }

  return {

    tronco: p,

    ramas: m

  }

}

/* electricArcs-Cx-FISPw.js::i */
function PR_ele_i(e, n = PR_ele_r) {

  let i = PR_lig_o(e, n),

    a = [i.tronco, ...i.ramas],

    o = Math.max(1, ...a.flatMap(e => e.arrive));

  return a.map(e => {

    let t = e.points.length;

    return {

      points: e.points.map(e => ({

        x: e.x,

        y: -1 - e.y

      })),

      arrive: e.arrive.map(e => e / o),

      width: e.width.map((n, r) => e.nivel === 0 ? n * (.45 + .55 * Math.sqrt(Math.sin(Math.PI * r / Math.max(1, t - 1)))) : n),

      nivel: e.nivel

    }

  })

}

/* electricArcs-Cx-FISPw.js::a */
var PR_ele_a = class {

  arcs;

  used = 0;

  base = 0;

  constructor(t, a, o = Math.floor(Math.random() * 1e6), s = PR_ele_r) {

    let c = PR_cat_g(o);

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

/* seguimiento-con-pegamento.js::mo */
var PR_seg_mo = {
  color: 1711394,
  alpha: .9,
  apagado: .55,
  caida: 11
};

/* seguimiento-con-pegamento.js::go */
var PR_seg_go = {
  titila: .06,
  medio: 3,
  stroke: .95,
  debajo: .6
};

/* seguimiento-con-pegamento.js::ho */
var PR_seg_ho = {
  color: 2303789,
  alpha: .55,
  luz: 9357567,
  luzAlpha: .22
};

/* seguimiento-con-pegamento.js::_o */
var PR_seg__o = {
  chispas: 26,
  sube: 70,
  arco: .7
};

/* seguimiento-con-pegamento.js::yo */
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
          let n = new w(t);
          return n.anchor.set(.5, 1), n.zIndex = -e.z, r.addChild(n), {
            en: e,
            sprite: n
          }
        }),
        o = a.slice(1).map((e, t) => {
          let n = new E;
          n.zIndex = -Math.max(e.en.z, a[t]?.en.z ?? e.en.z) - .001, r.addChild(n);
          let o = new PR_ele_a(r, 2, 319904 + i * 8 + t);
          return o.setZ(n.zIndex + 5e-4), {
            a: t,
            b: t + 1,
            hilos: n,
            arcos: o
          }
        }),
        s = new E;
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
      let a = PRI_cur_prFaseHorario(n.horario, r);
      n.fase = a.fase;
      let o = a.fase === `encendido` ? 1 : a.fase === `aviso` ? 1 - a.falta / n.horario.aviso : 0,
        s = n.postes.map(t => {
          let n = _(t.en.x, t.en.z, e),
            r = v(t.en.z);
          return t.sprite.position.set(n.sx, n.sy), t.sprite.scale.set(r), {
            x: n.sx,
            y: n.sy,
            s: r
          }
        });
      this.dibujarRiel(n, e, a.fase === `encendido`);
      for (let e of n.tramos) {
        let t = s[e.a],
          n = s[e.b];
        if (!t || !n) continue;
        e.hilos.clear();
        let r = PR_seg_mo.caida * (1 - o) * ((t.s + n.s) / 2);
        for (let a of i) e.hilos.moveTo(t.x, t.y - a * t.s).quadraticCurveTo((t.x + n.x) / 2, (t.y - a * t.s + n.y - a * n.s) / 2 + r * (a / (i[0] ?? a)), n.x, n.y - a * n.s);
        if (e.hilos.stroke({
            width: 1,
            color: PR_seg_mo.color,
            alpha: o >= 1 ? PR_seg_mo.alpha : PR_seg_mo.apagado + (PR_seg_mo.alpha - PR_seg_mo.apagado) * o
          }), e.arcos.begin(Math.floor(this.tiempo / PR_seg_go.titila)), a.fase !== `encendido`) continue;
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
      i = [_(r.xMin, r.zMin, t), _(r.xMax, r.zMin, t), _(r.xMax, r.zMax, t), _(r.xMin, r.zMax, t)];
    e.riel.clear(), e.riel.poly(i.flatMap(e => [e.sx, e.sy])).fill({
      color: PR_seg_ho.color,
      alpha: PR_seg_ho.alpha
    }), n && e.riel.poly(i.flatMap(e => [e.sx, e.sy])).fill({
      color: PR_seg_ho.luz,
      alpha: PR_seg_ho.luzAlpha
    })
  }
  chispasDeAviso(e, t, n) {
    let r = T();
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
      for (let t of e.postes) t.sprite.destroy();
      for (let t of e.tramos) t.hilos.destroy(), t.arcos.destroy();
      e.riel.destroy()
    }
  }
};

/* seguimiento-con-pegamento.js::Id */
function PR_seg_Id(e) {
  return {
    ...e,
    obstaculos: e.obstaculos.filter(e => e.horario === void 0)
  }
}

/* seguimiento-con-pegamento.js::Xu */
var PR_seg_Xu = new Map;

/* seguimiento-con-pegamento.js::Zu */
function PR_seg_Zu(e, t) {
  return PR_seg_Xu.has(e) || PR_seg_Xu.set(e, t()), PR_seg_Xu.get(e) ?? null
}

/* seguimiento-con-pegamento.js::Pd */
var PR_seg_Pd = {
  celda: 36,
  junta: 1.1
};

/* seguimiento-con-pegamento.js::Rd */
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

/* seguimiento-con-pegamento.js::Md */
var PR_seg_Md = 4867126;

/* seguimiento-con-pegamento.js::Bd */
function PR_seg_Bd(e, t, n) {
  return e === 0 ? (t === 0 || t === 6) && n <= 6 || (n === 0 || n === 6) && t <= 6 : e === 1 ? t <= 7 && n <= 7 && (t === n || t === 7 - n && t > 1 && t < 6) : t === 3 && n <= 8 || n === 4 && t >= 1 && t <= 5 || n === 1 && t >= 2 && t <= 4
}

/* seguimiento-con-pegamento.js::zd */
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

/* seguimiento-con-pegamento.js::jd */
var PR_seg_jd = [8288358, 10722438, 12432800, 14209212];

/* seguimiento-con-pegamento.js::Vd */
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

/* seguimiento-con-pegamento.js::qc */
var PR_seg_qc = new Map;

/* seguimiento-con-pegamento.js::Y */
function PR_seg_Y(e, t, n = {}) {
  let r = PR_seg_qc.get(e);
  if (r) return r;
  let i = o.from(Xt(t())),
    a = i.source;
  return a.scaleMode = n.suave ? `linear` : `nearest`, n.repetir && (a.addressMode = `repeat`), PR_seg_qc.set(e, i), i
}

/* seguimiento-con-pegamento.js::Qu */
function PR_seg_Qu(e, t, n, r, i = !1) {
  let a = PR_seg_Y(e, () => t.lienzo),
    o = new PR_ens_vl(a, [PR_ens_yl(t.x0, t.x0 + a.width, t.zMax - a.height, t.zMax)], r);
  return i ? n.addChildAt(o.mesh, 0) : n.addChild(o.mesh), o
}

/* seguimiento-con-pegamento.js::Ld */
function PR_seg_Ld(e) {
  return e.obstaculos.flatMap((e, t) => e.tipo === `hoyo` && e.horario && e.forma.forma === `circulo` ? [{
    indice: t,
    obstaculo: e,
    forma: e.forma
  }] : [])
}

/* seguimiento-con-pegamento.js::V */
var PR_seg_V = {
  ramas: 7,
  etapas: 4,
  quiebres: 5
};

/* seguimiento-con-pegamento.js::ro */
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

/* seguimiento-con-pegamento.js::no */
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

/* seguimiento-con-pegamento.js::Ud */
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

/* seguimiento-con-pegamento.js::Fd */
var PR_seg_Fd = 16;

/* seguimiento-con-pegamento.js::Hd */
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

/* seguimiento-con-pegamento.js::Nd */
var PR_seg_Nd = 5919814;

/* seguimiento-con-pegamento.js::Wd */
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

/* seguimiento-con-pegamento.js::$u */
var PR_seg_$u = {
  color: 0,
  alpha: .3,
  achatado: .3,
  margen: 1,
  corrimientoX: .3,
  corrimientoY: -.75
};

/* seguimiento-con-pegamento.js::ed */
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

/* seguimiento-con-pegamento.js::id */
var PR_seg_id = [3817032, 6975616, 10002606, 13160152];

/* seguimiento-con-pegamento.js::sd */
function PR_seg_sd(e) {
  let t = Math.max(-1, Math.min(1, e));
  return Math.max(0, Math.min(1, .5 - .42 * t + .25 * Math.sqrt(1 - t * t) - .1))
}

/* seguimiento-con-pegamento.js::ld */
function PR_seg_ld(e, t, n, r, i) {
  let a = n / 2;
  for (let n = Math.ceil(t - a); n < t + a; n++) PRI_emb_d(e, n, r, PRI_emb_p(PR_seg_id, i + PR_seg_sd((n + .5 - t) / a) * .5, n, r))
}

/* seguimiento-con-pegamento.js::cd */
function PR_seg_cd(e, t, n, r, i, a = 0) {
  let o = n / 2;
  for (let n = Math.ceil(t - o); n < t + o; n++) {
    let s = (n + .5 - t) / o,
      c = Math.abs(Math.round(s * 4) - s * 4) < .18 ? -.16 : 0;
    PRI_emb_d(e, n, r, PRI_emb_p(PR_seg_id, .12 + PR_seg_sd(s) * .7 + c + a + (PRI_emb_o(n, r, i) - .5) * .08, n, r))
  }
}

/* mina-vC6_g5hJ.js::A */
function PR_min_A(e, t, n = () => !0) {

  let r = [];

  for (let t = 0; t < e.alto; t++)

    for (let i = 0; i < e.ancho; i++) {

      let a = PRI_emb_l(e, i, t);

      a < 0 || !n(a) || (PRI_emb_l(e, i - 1, t) < 0 || PRI_emb_l(e, i + 1, t) < 0 || PRI_emb_l(e, i, t - 1) < 0 || PRI_emb_l(e, i, t + 1) < 0) && r.push([i, t])

    }

  for (let [n, i] of r) PRI_emb_d(e, n, i, t)

}

/* seguimiento-con-pegamento.js::ad */
var PR_seg_ad = 1974568;

/* seguimiento-con-pegamento.js::od */
var PR_seg_od = 14212324;

/* seguimiento-con-pegamento.js::ud */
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

/* seguimiento-con-pegamento.js::qd */
var PR_seg_qd = {
  alto: 66
};

/* seguimiento-con-pegamento.js::Gd */
var PR_seg_Gd = {
  dura: .7,
  achica: .55,
  baja: 26
};

/* seguimiento-con-pegamento.js::Kd */
var PR_seg_Kd = {
  nubes: 7,
  esquirlas: 12
};

/* seguimiento-con-pegamento.js::Jd */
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

/* seguimiento-con-pegamento.js::ku */
var PR_seg_ku = {
  margen: 6,
  crestas: 9,
  banda: .07,
  parches: .5
};

/* seguimiento-con-pegamento.js::Eu */
var PR_seg_Eu = [10254926, 12294244, 13940350, 15258788];

/* seguimiento-con-pegamento.js::Au */
function PR_seg_Au(e, t) {
  let n = Math.round(e.halfWidth * 2),
    r = Math.round(e.depth),
    i = -e.halfWidth,
    a = PRI_emb_u(n, r),
    o = e.obstaculos.flatMap(e => e.forma.forma === `circulo` && (e.tipo === `remolino` && e.forma.radio >= 55 || e.tipo === `muro`) ? [{
      x: e.forma.x,
      z: e.forma.z,
      r: e.forma.radio + (e.tipo === `remolino` ? 3 : 0) + PR_seg_ku.margen
    }] : []),
    s = PRI_emb_s(t, 480, 80, 2),
    c = PRI_emb_s(t + 31, 480, 120, 1),
    l = (e, t) => {
      let n = s(e, t) * PR_seg_ku.crestas;
      return n - Math.floor(n) < PR_seg_ku.banda && c(e, t) > PR_seg_ku.parches
    };
  for (let t = 0; t < r; t++)
    for (let r = 0; r < n; r++) {
      let n = {
        x: i + r + .5,
        z: e.depth - t - .5
      };
      o.some(e => Math.hypot(n.x - e.x, n.z - e.z) < e.r) || (l(r, t) ? PRI_emb_d(a, r, t, PR_seg_Eu[3]) : (l(r - 1, t - 1) || l(r, t - 1)) && PRI_emb_d(a, r, t, PR_seg_Eu[0], 200))
    }
  return {
    lienzo: a,
    x0: i,
    zMax: e.depth
  }
}

/* seguimiento-con-pegamento.js::Du */
function PR_seg_Du(e) {
  return Math.round(e + 3) * 2
}

/* seguimiento-con-pegamento.js::Ou */
function PR_seg_Ou(e, t) {
  let n = PR_seg_Du(e),
    r = PRI_emb_u(n, n),
    i = n / 2,
    a = PRI_emb_s(t, 64, 6, 2);
  for (let o = 0; o < n; o++)
    for (let s = 0; s < n; s++) {
      let n = Math.hypot(s + .5 - i, o + .5 - i);
      if (n > e + 3) continue;
      let c = (PRI_emb_o(s, o, t) - .5) * .14;
      if (n > e) {
        let e = .72 + (a(s, o) - .5) * .3 + c;
        PRI_emb_d(r, s, o, PRI_emb_o(s, o, t + 1) < .06 ? PR_seg_Eu[0] : PRI_emb_p(PR_seg_Eu, e, s, o, .7));
        continue
      }
      let l = .5 - (1 - n / e) * .22 + (a(s, o) - .5) * .2 + c;
      PRI_emb_d(r, s, o, PRI_emb_p(PR_seg_Eu, l, s, o, .8))
    }
  return r
}

/* seguimiento-con-pegamento.js::wu */
var PR_seg_wu = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform float uTime;
uniform float uLado;
uniform float uRadio;
uniform float uOjo;
uniform float uSemilla;
${Pt}

const float TAU = 6.2831853;
const vec3 SOMBRA = vec3(0.42, 0.31, 0.19);
const vec3 HONDO = vec3(0.16, 0.11, 0.07);
const vec3 SURCO = vec3(0.91, 0.83, 0.64);
const vec3 GRANO = vec3(0.98, 0.94, 0.80);
const vec3 LABIO = vec3(0.86, 0.76, 0.55);

// 0 afuera, 1 en el ojo: lo que tira la movediza a d texeles del centro (la rampa de world/remolino.ts)
float fuerza(float d) { return clamp((uRadio - d) / max(1.0, uRadio - uOjo), 0.0, 1.0); }

void main() {
  vec2 t = floor(vUV * uLado) + 0.5;
  vec2 c = vec2(uLado * 0.5);
  vec2 v = t - c;
  float d = length(v);
  // el temblor de la lectura: anillos que corren hacia el ojo, de costado
  float k = fuerza(d);
  vec2 lee = t;
  if (k > 0.0 && d > 0.5) lee += vec2(v.y, -v.x) / d * k * 1.2 * sin(d * 0.3 + uTime * 2.2 + uSemilla);
  vec4 col4 = texture(uTexture, (floor(lee) + 0.5) / uLado);
  vec3 col = col4.rgb;
  float a = atan(-v.y, v.x);
  if (d < uRadio + 2.5) {
    // la arena se hunde hacia el ojo, en cuatro escalones
    col = mix(col, SOMBRA, floor(k * k * 4.0) / 4.0 * 0.55);
    // tres surcos en espiral que giran antihorario y se cierran hacia adentro, con su sombra
    float surco = fract(a * 3.0 / TAU + d * 0.06 - uTime * 0.3 - uSemilla);
    float ancho = 0.07 + 0.12 * k;
    if (d >= uOjo && d < uRadio - 1.0) {
      if (surco < ancho) col = surco < ancho * 0.45 ? SURCO : mix(col, SURCO, 0.5);
      else if (surco < ancho + 0.05) col = mix(col, SOMBRA, 0.6);
    }
    // el ojo: el pozo, con el borde que se desmorona a tramos
    if (d < uOjo) col = d < uOjo * 0.55 ? HONDO : mix(HONDO, SOMBRA, 0.5);
    if (abs(d - uOjo) < 1.0 && fract(a * 4.0 / TAU - uTime * 0.5) < 0.5) col = SOMBRA;
    // el labio respira
    float labio = uRadio - d + 1.2 * sin(a * 5.0 + uTime * 0.8 + uSemilla);
    if (labio > -1.0 && labio < 1.2) col = LABIO;
    // ocho granos claros que caen en espiral hasta el ojo
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float s = fract(uTime * 0.22 + fi / 8.0 + uSemilla * 0.37);
      float rd = mix(uRadio - 2.0, uOjo, s * s);
      float ad = fi * TAU / 8.0 + s * TAU * 0.9 + uTime * 0.15;
      vec2 g = floor(c + rd * vec2(cos(ad), -sin(ad))) + 0.5;
      if (abs(t.x - g.x) < 1.0 && abs(t.y - g.y) < 1.0) col = GRANO;
    }
  }
  finalColor = vec4(col * col4.a, col4.a);
}
`;

/* seguimiento-con-pegamento.js::Tu */
function PR_seg_Tu(e, t, n, r) {
  let i = PRal_n.from({
      gl: {
        vertex: At,
        fragment: PR_seg_wu,
        name: `arena-movediza`
      },
      resources: {
        uTexture: e.source,
        uSampler: e.source.style,
        movedizaUniforms: {
          uTime: {
            value: 0,
            type: `f32`
          },
          uLado: {
            value: Math.max(1, e.width),
            type: `f32`
          },
          uRadio: {
            value: t,
            type: `f32`
          },
          uOjo: {
            value: n,
            type: `f32`
          },
          uSemilla: {
            value: r,
            type: `f32`
          }
        }
      }
    }),
    a = i.resources.movedizaUniforms.uniforms;
  return {
    shader: i,
    avanzar(e) {
      a.uTime = (a.uTime + e) % 3600
    }
  }
}

/* seguimiento-con-pegamento.js::ju */
var PR_seg_ju = {
  porSegundo: .9,
  alfa: .16
};

/* seguimiento-con-pegamento.js::Mu */
var PR_seg_Mu = class {
  movedizas = [];
  dunas;
  fx;
  constructor(e, t, n) {
    this.fx = n, this.mapa = e;
    let r = PR_seg_Au(e, 24177);
    this.dunas = new PR_ens_vl(PR_tex_Hi(r.lienzo), [PR_ens_yl(r.x0, r.x0 + r.lienzo.ancho, r.zMax - r.lienzo.alto, r.zMax)]), t.addChild(this.dunas.mesh), e.obstaculos.forEach((e, n) => {
      if (e.tipo !== `remolino` || e.forma.forma !== `circulo`) return;
      let r = {
          x: e.forma.x,
          z: e.forma.z
        },
        i = PR_tex_Hi(PR_seg_Ou(e.forma.radio, 24176 + n * 17)),
        a = PR_seg_Tu(i, e.forma.radio, e.ojo ?? 0, n * 1.3),
        o = PR_ens_bl(i, r, a.shader);
      t.addChild(o.mesh), this.movedizas.push({
        centro: r,
        origen: {
          x: r.x,
          z: r.z
        },
        obs: e,
        radioBase: e.forma.radio,
        ojo: e.ojo ?? 0,
        malla: o,
        arena: a
      })
    })
  }
  update(e, t) {
    this.dunas.update(e);
    window.__PR_REMOLINOS?.parpadear(this.mapa);
    for (let n of this.movedizas) {
      n.arena.avanzar(t);
      let rb = n.obs.forma.radioBase || n.radioBase,
        s = rb > 0 ? Math.min(1, n.obs.forma.radio / rb) : 1;
      n.malla.mesh.visible = s > .02, n.malla.mesh.alpha = Math.min(1, s * 1.6), n.centro.x = n.obs.forma.x, n.centro.z = n.obs.forma.z;
      let dx = n.obs.forma.x - n.origen.x,
        dz = n.obs.forma.z - n.origen.z,
        r = n.malla.posiciones;
      n.malla.puntos.forEach((p, a) => {
        let o = _(n.origen.x + dx + (p.x - n.origen.x) * s, n.origen.z + dz + (p.z - n.origen.z) * s, e);
        r[a * 2] = o.sx, r[a * 2 + 1] = o.sy
      });
      n.malla.mesh.geometry.positions = r, s > .45 && Math.random() < PR_seg_ju.porSegundo * t && this.polvo(n, e)
    }
  }
  polvo(e, t) {
    let n = _(e.centro.x, e.centro.z, t),
      r = v(e.centro.z);
    this.fx.smoke.burst(1, () => ({
      texture: T().puff,
      x: n.sx + (Math.random() - .5) * e.ojo * 1.5 * r,
      y: n.sy - Math.random() * 4 * r,
      vx: (Math.random() - .5) * 10 * r,
      vy: -(6 + Math.random() * 8) * r,
      drag: 1.2,
      life: 1.1 + Math.random() * .6,
      scaleFrom: .16 * r,
      scaleTo: .4 * r,
      alphaFrom: PR_seg_ju.alfa,
      alphaTo: 0,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - .5) * .8,
      tint: PR_seg_Eu[2],
      depthScale: r
    }))
  }
  destroy() {
    this.dunas.mesh.destroy();
    for (let e of this.movedizas) e.malla.mesh.destroy()
  }
};

/* mapas-CEOr_8bG.js::X */
var PR_map_X = {

  periodo: 60,

  piso: 15,

  pisos: 4

};

/* index-Br8dbexq.js::Aj */
var PR_ind_Aj = {
  escala: 8,
  aire: 8,
  ancho: 5,
  alto: 7
};

/* index-Br8dbexq.js::Dj */
var PR_ind_Dj = [8376560, 8376560, 16765807, 16751194, 16734842];

/* index-Br8dbexq.js::kj */
var PR_ind_kj = {
  P: [`XXXX.`, `X...X`, `X...X`, `XXXX.`, `X....`, `X....`, `X....`],
  1: [`..X..`, `.XX..`, `..X..`, `..X..`, `..X..`, `..X..`, `.XXX.`],
  2: [`.XXX.`, `X...X`, `....X`, `...X.`, `..X..`, `.X...`, `XXXXX`],
  3: [`XXXX.`, `....X`, `....X`, `.XXX.`, `....X`, `....X`, `XXXX.`],
  4: [`X...X`, `X...X`, `X...X`, `XXXXX`, `....X`, `....X`, `....X`]
};

/* index-Br8dbexq.js::Oj */
var PR_ind_Oj = 1586778;

/* index-Br8dbexq.js::jj */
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

/* seguimiento-con-pegamento.js::dp */
var PR_seg_dp = {
  luces: 64,
  adentro: 7,
  lado: 3,
  quieta: .3
};

/* seguimiento-con-pegamento.js::gp */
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

/* textura-DMd0HBgn.js::bi */
function PR_tex_bi(e) {

  let t = Math.max(-1, Math.min(1, e));

  return Math.max(0, Math.min(1, .5 - .42 * t + .25 * Math.sqrt(1 - t * t) - .1))

}

/* textura-DMd0HBgn.js::Y */
function PR_tex_Y(e, t, n, r, i, a, o = 0) {

  let s = n / 2;

  for (let n = r; n <= i; n++)

    for (let r = Math.ceil(t - s); r < t + s; r++) {

      let i = (r + .5 - t) / s;

      PRI_emb_d(e, r, n, PRI_emb_p(a(n), PR_tex_bi(i) + o, r, n))

    }

}

/* textura-DMd0HBgn.js::di */
var PR_tex_di = [6056052, 10003630, 13423834, 15922679];

/* textura-DMd0HBgn.js::X */
function PR_tex_X(e, t, n, r, i, a, o = .62) {

  for (let s = Math.floor(n - i); s <= n + i; s++)

    for (let c = Math.floor(t - r); c <= t + r; c++) {

      let l = (c + .5 - t) / r,

        u = (s + .5 - n) / i;

      l * l + u * u > 1 || PRI_emb_d(e, c, s, PRI_emb_p(a, o - .18 * l - .12 * u, c, s))

    }

}

/* textura-DMd0HBgn.js::ui */
var PR_tex_ui = [6165024, 10232368, 13648440, 15628888];

/* textura-DMd0HBgn.js::fi */
var PR_tex_fi = [9071120, 13672480, 16177226, 16774320];

/* textura-DMd0HBgn.js::xi */
function PR_tex_xi(e) {

  let t = e,

    n = PRI_emb_u(t, 46),

    r = t / 2;

  return PR_tex_Y(n, r, t, 34, 42, () => PR_tex_di), PR_tex_X(n, r, 42, t / 2, 3.5, PR_tex_di, .3), PR_tex_X(n, r, 34, t / 2, 4, PR_tex_di, .8), PR_tex_Y(n, r, t * .44, 10, 33, e => (e - 10) % 14 >= 7 && e < 26 ? PR_tex_di : PR_tex_ui), PR_tex_X(n, r, 10, t * .22, 2, PR_tex_ui, .7), PR_tex_Y(n, r, 6, 3, 9, () => PR_tex_fi, .2), PR_tex_X(n, r, 3, 3, 1.5, PR_tex_fi, .9), PR_min_A(n, PR_tex_ui[0]), {

    lienzo: n,

    pieX: Math.floor(r),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::q */
var PR_tex_q = [2106410, 3949130, 6844538, 10923704];

/* textura-DMd0HBgn.js::pi */
var PR_tex_pi = [5514770, 9587228, 13006898, 15642206];

/* textura-DMd0HBgn.js::Si */
function PR_tex_Si(e) {

  let t = e,

    n = PRI_emb_u(t, 54),

    r = t / 2;

  PR_tex_Y(n, r, t * .84, 44, 51, () => PR_tex_q), PR_tex_X(n, r, 51, t * .42, 2.5, PR_tex_q, .25), PR_tex_X(n, r, 44, t * .42, 3.5, PR_tex_q, .7), PR_tex_Y(n, r, t * .44, 12, 43, () => PR_tex_pi);

  for (let e = 12; e <= 43; e += 2)

    for (let i = Math.ceil(r - t * .22); i < r + t * .22; i++) {

      let a = (i + .5 - r) / (t * .22);

      PRI_emb_d(n, i, e, PRI_emb_p(PR_tex_pi, PR_tex_bi(a) - .3, i, e))

    }

  return PR_tex_Y(n, r, t * .86, 6, 10, () => PR_tex_q, .15), PR_tex_X(n, r, 10, t * .43, 3, PR_tex_q, .35), PR_tex_X(n, r, 6, t * .43, 4, PR_tex_q, .85), PR_tex_X(n, r, 6, t * .16, 1.5, PR_tex_q, .05), PR_min_A(n, PR_tex_q[0]), {

    lienzo: n,

    pieX: Math.floor(r),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::hi */
var PR_tex_hi = [1456670, 2383916, 3836988, 6075472];

/* textura-DMd0HBgn.js::mi */
var PR_tex_mi = [2761247, 4733490, 6969418, 9732200];

/* textura-DMd0HBgn.js::Z */
function PR_tex_Z(e, t, n, r, i, a, o) {

  let s = Math.cos(r),

    c = Math.sin(r);

  for (let r = 0; r < i; r++) {

    let o = Math.max(1, Math.round(a * (1 - r / (i * 1.4))));

    for (let i = 0; i < o; i++) {

      let a = t + s * r - c * (i - o / 2),

        l = n + c * r + s * (i - o / 2);

      PRI_emb_d(e, a, l, PRI_emb_p(PR_tex_mi, i === 0 ? .7 : .35, Math.floor(a), Math.floor(l)))

    }

  }

  if (a <= 1 || i < 8) return;

  let l = t + s * i * .7,

    u = n + c * i * .7;

  PR_tex_Z(e, l, u, r - .5 - o() * .3, i * .55, a - 1, o), PR_tex_Z(e, l, u, r + .4 + o() * .3, i * .5, a - 1, o)

}

/* textura-DMd0HBgn.js::wi */
function PR_tex_wi(e, t, n, r, i, a) {

  let o = [{

      x: -2,

      y: -74,

      r: 16

    }, {

      x: -19,

      y: -70,

      r: 9

    }, {

      x: 17,

      y: -71,

      r: 10

    }, {

      x: -13,

      y: -58,

      r: 15

    }, {

      x: 12,

      y: -56,

      r: 14

    }, {

      x: 0,

      y: -46,

      r: 9

    }].map(e => ({

      x: t + e.x * r,

      y: n + e.y * r,

      r: e.r * r

    })),

    s = o.map(() => Array.from({

      length: 14

    }, () => Math.floor(i() * 4) - 1.5)),

    c = [{

      x: t + 1,

      y: n - 57 * r,

      rx: 4.5 * r,

      ry: 6 * r

    }, {

      x: t - 10 * r,

      y: n - 71 * r,

      rx: 3 * r,

      ry: 2.5 * r

    }],

    l = Math.floor(Math.min(...o.map(e => e.y - e.r)) - 2),

    u = Math.ceil(Math.max(...o.map(e => e.y + e.r)) + 2);

  for (let t = Math.max(0, l); t <= Math.min(e.alto - 1, u); t++)

    for (let n = 0; n < e.ancho; n++) {

      if (c.some(e => ((n + .5 - e.x) / e.rx) ** 2 + ((t + .5 - e.y) / e.ry) ** 2 < 1)) continue;

      let r = -1;

      o.forEach((e, i) => {

        let a = n + .5 - e.x,

          o = t + .5 - e.y,

          c = Math.hypot(a, o),

          l = Math.floor((Math.atan2(o, a) + Math.PI) / (Math.PI * 2) * 14) % 14;

        if (c > e.r + (s[i]?.[l] ?? 0)) return;

        let u = a / e.r,

          d = o / e.r;

        r = .66 - (u + d) * .36 - (c > e.r * .78 && u + d > 0 ? .2 : 0)

      }), !(r < 0) && (r += (PRI_emb_o(Math.floor(n / 2), Math.floor(t / 2), 3082) - .5) * .16, PRI_emb_d(e, n, t, PRI_emb_p(a, Math.max(.26, r), n, t, 0)))

    }

  PR_min_A(e, a[0], e => a.includes(e))

}

/* textura-DMd0HBgn.js::vi */
var PR_tex_vi = {

  cantidad: 16,

  separacion: 6

};

/* textura-DMd0HBgn.js::_i */
var PR_tex__i = [{

  petalo: 15764660,

  sombra: 12081798,

  centro: 16773296

}, {

  petalo: 16765670,

  sombra: 14192816,

  centro: 16173152

}];

/* textura-DMd0HBgn.js::Ti */
function PR_tex_Ti(e, t, n) {

  let r = (t, r) => {

      let i = PRI_emb_l(e, t, r);

      return i !== n[0] && n.includes(i)

    },

    i = [];

  for (let n = 0; i.length < PR_tex_vi.cantidad && n < 400; n++) {

    let n = 1 + Math.floor(t() * (e.ancho - 2)),

      a = 1 + Math.floor(t() * (e.alto - 2)),

      o = !0;

    for (let e = -1; e <= 1 && o; e++)

      for (let t = -1; t <= 1; t++) r(n + t, a + e) || (o = !1);

    if (!o || i.some(e => Math.hypot(e.x - n, e.y - a) < PR_tex_vi.separacion)) continue;

    let s = PR_tex__i[i.length % PR_tex__i.length] ?? PR_tex__i[0];

    i.push({

      x: n,

      y: a

    }), PRI_emb_d(e, n - 1, a, s.petalo), PRI_emb_d(e, n, a - 1, s.petalo), PRI_emb_d(e, n + 1, a, s.sombra), PRI_emb_d(e, n, a + 1, s.sombra), PRI_emb_d(e, n, a, s.centro)

  }

}

/* textura-DMd0HBgn.js::Ci */
function PR_tex_Ci(e, t = PR_tex_hi, n = !0) {

  let r = e + 32,

    i = PRI_emb_u(r, 102),

    a = r / 2,

    o = PR_cat_g(42160);

  for (let e = 32; e < 102; e++) {

    let t = (102 - e) / 70,

      n = 12 - 7 * t + (e > 95 ? (e - 95) * 1.6 : 0);

    PR_tex_Y(i, a + Math.sin(t * 3) * 1.5, Math.max(3, n), e, e, () => PR_tex_mi)

  }

  for (let t of [-1, 1])

    for (let n = 0; n < 7; n++) {

      let r = 101 - Math.floor(n / 3);

      for (let o = 0; o < e / 2 - n * 1.2; o++) PRI_emb_d(i, a + t * (6 + o), r, PRI_emb_p(PR_tex_mi, t < 0 ? .55 : .3, o, r))

    }

  return PR_tex_Z(i, a, 50, -2.2, 22, 3, o), PR_tex_Z(i, a + 1, 42, -.9, 20, 3, o), PR_tex_Z(i, a, 32, -1.55, 16, 2, o), PR_min_A(i, PR_tex_mi[0]), PR_tex_wi(i, a, 102, r / 72, o, t), n && PR_tex_Ti(i, o, t), {

    lienzo: i,

    pieX: Math.floor(a),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::J */
var PR_tex_J = [2759959, 4665892, 6834740, 9005128];

/* textura-DMd0HBgn.js::yi */
var PR_tex_yi = [6965808, 9990216, 12752996, 14597768];

/* textura-DMd0HBgn.js::Ii */
function PR_tex_Ii(e) {

  let t = e,

    n = PRI_emb_u(t, 24),

    r = t / 2,

    i = t / 2 - 2;

  PR_tex_Y(n, r, i * 2, 8, 22, () => PR_tex_J);

  for (let e = Math.ceil(r - i); e < r + i; e += 3)

    for (let t = 10; t < 22; t++) PRI_emb_d(n, e, t, PR_tex_J[0]);

  for (let e of [-1, 1])

    for (let t = 0; t < 4; t++) PRI_emb_d(n, r + e * (i + t * .5), 22 - Math.floor(t / 2), PR_tex_J[1]);

  for (let e = 3; e <= 13; e++)

    for (let t = Math.floor(r - i); t <= r + i; t++) {

      let a = (t + .5 - r) / i,

        o = (e + .5 - 8) / 5,

        s = Math.sqrt(a * a + o * o);

      s > 1 || PRI_emb_d(n, t, e, s > .86 ? PR_tex_J[2] : PRI_emb_p(PR_tex_yi, Math.floor(s * 5) % 2 == 0 ? .7 - a * .15 : .4, t, e))

    }

  return PR_min_A(n, PR_tex_J[0]), {

    lienzo: n,

    pieX: Math.floor(r),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::Q */
var PR_tex_Q = [2763825, 4672081, 6843508, 9343642];

/* textura-DMd0HBgn.js::ki */
function PR_tex_ki(e, t, n) {

  return e <= t ? .78 : e >= n ? .22 : .48 - .12 * ((e - t) / Math.max(1, n - t))

}

/* textura-DMd0HBgn.js::Ai */
function PR_tex_Ai(e, t, n, r) {

  let i = t / 2,

    a = n - 5;

  if (e === `cruz`) {

    let e = Math.max(3, Math.round(t * .16)),

      n = Math.round(t * .34);

    return (t, r) => {

      let a = Math.abs(t + .5 - i) <= e && r >= 2,

        o = Math.abs(t + .5 - i) <= n && r >= 9 && r <= 9 + e * 1.6;

      if (!a && !o) return null;

      let s = o && !a ? n : e;

      return PR_tex_ki(t, Math.floor(i - s), Math.ceil(i + s) - 1) + (r === 2 || r === 9 ? .2 : 0)

    }

  }

  let o = Math.round(t * .36),

    s = Math.floor(i - o),

    c = Math.ceil(i + o) - 1;

  if (e === `arco`) return (e, t) => {

    if (e < s || e > c || t >= a) return null;

    let n = o + 1;

    if (t < n) {

      let r = n - t,

        a = e + .5 - i;

      if (a * a + r * r > o * o) return null

    }

    return PR_tex_ki(e, s, c) + (t < n && e + .5 < i ? .12 : 0)

  };

  let l = 3 + Math.floor(r() * 3);

  return (e, t) => {

    let n = Math.floor((a - t) / 4),

      r = s + n,

      i = c + n - 2;

    return e < r || e > i || t < 4 || t >= a || t < 4 + l && e > i - (l - (t - 4)) ? null : PR_tex_ki(e, r, i) + (t === 4 ? .2 : 0)

  }

}

/* textura-DMd0HBgn.js::ji */
function PR_tex_ji(e, t, n, r) {

  for (let [i, a] of [

      [n - 18, 4],

      [n - 14, 6]

    ])

    for (let n = Math.ceil(t - a); n < t + a; n++) PRI_emb_l(e, n + r, i) < 0 || (PRI_emb_d(e, n + r, i, PR_tex_Q[0]), PRI_emb_l(e, n + r, i + 1) >= 0 && PRI_emb_d(e, n + r, i + 1, PR_tex_Q[3]))

}

/* textura-DMd0HBgn.js::Ei */
var PR_tex_Ei = [2896678, 3818544, 4871483, 5923912];

/* textura-DMd0HBgn.js::Mi */
function PR_tex_Mi(e, t, n) {

  let r = Array.from({

    length: 2

  }, () => ({

    x: Math.floor(n() * e.ancho),

    y: Math.floor(n() * (t - 10)),

    r: 2 + n() * 2

  }));

  for (let n = 0; n < e.alto; n++)

    for (let i = 0; i < e.ancho; i++) {

      if (PRI_emb_l(e, i, n) < 0) continue;

      let a = n >= t - 7 ? .55 - (t - 1 - n) * .06 : 0,

        o = r.some(e => Math.hypot(i - e.x, n - e.y) < e.r) ? .5 : 0;

      PRI_emb_o(i, n, 23216) >= Math.max(a, o) || PRI_emb_d(e, i, n, PRI_emb_p(PR_tex_Ei, .25 + PRI_emb_o(i, n, 23217) * .6, i, n))

    }

}

/* textura-DMd0HBgn.js::Oi */
function PR_tex_Oi(e, t) {

  let n = e,

    r = t === `cruz` ? 40 : 32,

    i = PRI_emb_u(n, r),

    a = n / 2,

    o = PR_cat_g(6813 + n * 7 + (t === `cruz` ? 1 : t === `losa` ? 2 : 0));

  for (let e = r - 5; e < r; e++)

    for (let t = 1; t < n - 1; t++) PRI_emb_d(i, t, e, PRI_emb_p(PR_tex_Q, e === r - 5 ? .62 : t < 3 ? .5 : .3, t, e));

  let s = PR_tex_Ai(t, n, r, o);

  for (let e = 0; e < r - 5; e++)

    for (let t = 0; t < n; t++) {

      let n = s(t, e);

      n !== null && PRI_emb_d(i, t, e, PRI_emb_p(PR_tex_Q, n + (PRI_emb_o(t, e, 6814) - .5) * .14, t, e))

    }

  return t !== `cruz` && PR_tex_ji(i, a, r, t === `losa` ? 2 : 0), PR_min_A(i, PR_tex_Q[0]), PR_tex_Mi(i, r, o), {

    lienzo: i,

    pieX: Math.floor(a),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::$ */
var PR_tex_$ = [2697002, 4538954, 6446694, 8814986];

/* textura-DMd0HBgn.js::Ni */
function PR_tex_Ni(e, t, n, r, i) {

  for (let a = Math.ceil(n); a < r; a++) {

    let o = (a < n + 2 ? .2 : 0) - (a > r - 3 ? .2 : 0);

    PRI_emb_d(e, a, t, PRI_emb_p(PR_tex_$, i + o + (PRI_emb_o(a, t, 14854) - .5) * .12, a, t))

  }

}

/* textura-DMd0HBgn.js::Di */
var PR_tex_Di = 1315350;

/* textura-DMd0HBgn.js::Fi */
function PR_tex_Fi(e, t, n, r, i) {

  for (let a = n; a < r; a++)

    for (let r = Math.ceil(t - i); r < t + i; r++) {

      let o = n + i - a;

      o > 0 && (r + .5 - t) ** 2 + o * o > i * i || PRI_emb_d(e, r, a, Math.round(r - t) % 4 == 0 && a > n + 4 ? PR_tex_$[1] : PR_tex_Di)

    }

}

/* textura-DMd0HBgn.js::Pi */
function PR_tex_Pi(e) {

  let t = e,

    n = PRI_emb_u(t, 86),

    r = t / 2;

  for (let e = 0; e < 3; e++)

    for (let r = 83 - e * 3; r < 86 - e * 3; r++) PR_tex_Ni(n, r, 2 + e * 4, t - 2 - e * 4, r === 83 - e * 3 ? .7 : .35);

  for (let e = 32; e < 77; e++) PR_tex_Ni(n, e, 12, t - 12, (e - 32) % 8 == 0 ? .3 : .5);

  for (let e = 32; e < 77; e++)

    for (let r = 12; r < t - 12; r++)(e - 32) % 8 != 0 && (r + Math.floor((e - 32) / 8) % 2 * 6) % 12 == 0 && PRI_emb_d(n, r, e, PR_tex_$[1]);

  for (let e of [r - t * .3, r + t * .3]) {

    PR_tex_Y(n, e, 8, 30, 76, () => PR_tex_$, .05);

    for (let t = Math.ceil(e - 6); t < e + 6; t++)

      for (let e of [29, 30]) PRI_emb_d(n, t, e, PRI_emb_p(PR_tex_$, .7, t, e))

  }

  PR_tex_Fi(n, r, 44, 77, Math.round(t * .12));

  for (let e = 13; e < 29; e++) {

    let i = (e - 13) / 16;

    PR_tex_Ni(n, e, r - (6 + i * (t / 2 - 8)), r + 6 + i * (t / 2 - 8), e === 28 ? .3 : .55 + (1 - i) * .15)

  }

  for (let e = 4; e < 13; e++) PRI_emb_d(n, r, e, PRI_emb_p(PR_tex_$, .6, Math.floor(r), e));

  for (let e = r - 3; e <= r + 3; e++) PRI_emb_d(n, e, 7, PRI_emb_p(PR_tex_$, .6, Math.floor(e), 7));

  return PR_min_A(n, PR_tex_$[0]), PR_tex_Mi(n, 86, PR_cat_g(14853)), {

    lienzo: n,

    pieX: Math.floor(r),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::H */
var PR_tex_H = 8;

/* textura-DMd0HBgn.js::V */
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

/* textura-DMd0HBgn.js::ur */
function PR_tex_ur(e, t, n, r, i) {

  if (e <= n + 1) return e === n + 1 ? PR_tex_V.filo : PR_tex_V.biselFilo;

  if (e === n + 2) return PR_tex_V.biselFilo;

  if (e >= r - 1) return PR_tex_V.lado;

  if (i) return (e === n + 4 || e === r - 3) && t % 2 == 0 ? PR_tex_V.remache : PR_tex_V.empalme;

  if ((e === n + 4 || e === r - 3) && t % 6 == 0) return PR_tex_V.remache;

  let a = (e - n) / Math.max(1, r - n),

    o = e === n + Math.round((r - n) * .3) ? .25 : 0;

  return PRI_emb_p(PR_tex_V.cara, .85 - .75 * a + o + (PRI_emb_o(e, t, 41440) - .5) * .1, e, t)

}

/* textura-DMd0HBgn.js::lr */
function PR_tex_lr(e) {

  let t = PRI_emb_u(e, 84),

    n = Math.round(e * .16),

    r = e - 1 - n;

  for (let e = PR_tex_H; e < 80; e++) {

    let i = (e - PR_tex_H) % 22 >= 19;

    for (let a = n - +!!i; a <= r + +!!i; a++) PRI_emb_d(t, a, e, PR_tex_ur(a, e, n, r, i))

  }

  for (let n = 80; n < 84; n++)

    for (let r = 0; r < e; r++) {

      let i = (r === 3 || r === e - 4) && n === 81;

      PRI_emb_d(t, r, n, i ? PR_tex_V.remache : n === 80 ? PR_tex_V.empalme : r < 2 ? PR_tex_V.biselFilo : PRI_emb_p(PR_tex_V.cara, .7, r, n))

    }

  for (let n = 0; n < PR_tex_H; n++)

    for (let r = 0; r < e; r++) n < PR_tex_H / 2 ? PRI_emb_d(t, r, n, n === 1 ? PR_tex_V.cantoTapa : PR_tex_V.tapa) : PRI_emb_d(t, r, n, r === 1 ? PR_tex_V.filo : n === PR_tex_H / 2 ? PR_tex_V.biselFilo : PRI_emb_p(PR_tex_V.cara, .8, r, n));

  return PR_min_A(t, PR_tex_V.contorno), {

    lienzo: t,

    pieX: Math.floor(e / 2),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::U */
var PR_tex_U = [2759182, 5584928, 8016428, 10646334];

/* textura-DMd0HBgn.js::dr */
var PR_tex_dr = {

  cuerpo: 5003368,

  luz: 10467532

};

/* textura-DMd0HBgn.js::hr */
function PR_tex_hr(e, t, n, r, i, a) {

  let o = (e, t, n) => e < n || e >= t - n;

  if (o(e, n, 3) && o(t, r, 3)) return (e === 1 || e === n - 2) && (t === 1 || t === r - 2) ? PR_tex_dr.luz : PR_tex_dr.cuerpo;

  if (o(e, n, 2) || o(t, r, 2)) return PRI_emb_p(PR_tex_U, e < 2 || t < 2 ? .55 : .3, i, a);

  let s = e / (n - 1),

    c = t / (r - 1);

  return Math.abs(s - c) < .07 || Math.abs(s - (1 - c)) < .07 ? PRI_emb_p(PR_tex_U, .7, i, a) : t % 5 == 0 ? PR_tex_U[0] : PRI_emb_p(PR_tex_U, .42 - s * .12 + (PRI_emb_o(i, a, 51824) - .5) * .12, i, a)

}

/* textura-DMd0HBgn.js::mr */
function PR_tex_mr(e, t, n, r, i, a) {

  for (let i = 0; i < a; i++)

    for (let a = 0; a < r; a++) {

      let o = a % 7 == 6;

      PRI_emb_d(e, t + a, n + i, o ? PR_tex_U[1] : PRI_emb_p(PR_tex_U, (i === 0 ? .95 : .78) - a / r * .15, t + a, n + i))

    }

  for (let o = 0; o < i; o++)

    for (let s = 0; s < r; s++) PRI_emb_d(e, t + s, n + a + o, PR_tex_hr(s, o, r, i, t + s, n + a + o))

}

/* textura-DMd0HBgn.js::fr */
var PR_tex_fr = 1708040;

/* textura-DMd0HBgn.js::pr */
function PR_tex_pr(e) {

  let t = PRI_emb_u(e, 50),

    n = Math.floor(e / 2);

  PR_tex_mr(t, 0, 24, n - 1, 20, 6), PR_tex_mr(t, n, 24, e - n, 20, 6);

  let r = Math.round(e * .6);

  return PR_tex_mr(t, Math.round(e * .18), 3, r, 18, 6), PR_min_A(t, PR_tex_fr), {

    lienzo: t,

    pieX: Math.floor(e / 2),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::gi */
var PR_tex_gi = [926744, 1523238, 2447920, 3832378];

/* textura-DMd0HBgn.js::ir */
var PR_tex_ir = .86;

/* textura-DMd0HBgn.js::rr */
var PR_tex_rr = [1979416, 2903072, 4220972, 5933626];

/* textura-DMd0HBgn.js::tr */
var PR_tex_tr = [2365972, 4074528, 6046768, 8151110];

/* textura-DMd0HBgn.js::sr */
function PR_tex_sr(e, t, n) {

  let r = PRI_emb_o(Math.floor(e / 5), Math.floor(n * 6), 1984) < .28 ? -.2 : 0;

  if (n < .34 && PRI_emb_o(Math.floor(e / 3), Math.floor((1 - n) * 11), 1985) + (.34 - n) > .72) return PRI_emb_p(PR_tex_rr, .8 - n, e, t);

  let i = .86 - n * .78 + (n > .12 && n < .3 ? .14 : 0) - (n > .82 ? .12 : 0);

  return PRI_emb_p(PR_tex_tr, i + r, e, t)

}

/* textura-DMd0HBgn.js::or */
function PR_tex_or(e, t, n) {

  let {

    izq: r,

    der: i,

    punta: a,

    grueso: o,

    corteIzq: s

  } = t;

  for (let t = Math.max(0, Math.floor(r.u - a)); t <= Math.min(e.ancho - 1, Math.ceil(i.u + a)); t++) {

    let c = Math.max(0, Math.min(1, (t - r.u) / Math.max(1, i.u - r.u))),

      l = Math.round(r.v + (i.v - r.v) * c);

    for (let c = 0; c < o; c++)(s ? t > i.u + a - (n[c] ?? 0) : t < r.u - a + (n[c] ?? 0)) || PRI_emb_d(e, t, l - c, PR_tex_sr(t, l - c, 1 - c / o))

  }

}

/* textura-DMd0HBgn.js::nr */
var PR_tex_nr = [6965808, 9990216, 12752996, 14597768];

/* textura-DMd0HBgn.js::cr */
function PR_tex_cr(e, t, n) {

  let r = t.corteIzq ? t.izq : t.der,

    i = t.corteIzq ? t.izq.u - t.punta + 2 : t.der.u + t.punta - 2,

    a = Math.round(r.v) - t.grueso / 2 + .5,

    o = Math.max(2, n * .32),

    s = t.grueso / 2;

  for (let t = Math.floor(a - s); t <= Math.ceil(a + s); t++)

    for (let n = Math.floor(i - o); n <= Math.ceil(i + o); n++) {

      let r = Math.hypot((n + .5 - i) / o, (t + .5 - a) / s);

      r > 1 || PRI_emb_d(e, n, t, r > .8 ? PR_tex_tr[1] : PRI_emb_p(PR_tex_nr, Math.floor(r * 6) % 2 == 0 ? .75 - (t - a) / (s * 4) : .4, n, t))

    }

}

/* textura-DMd0HBgn.js::ar */
function PR_tex_ar(e, t) {

  let n = t?.forma === `capsula` ? t : {

      forma: `capsula`,

      x1: -e / 2 + 13,

      z1: 0,

      x2: e / 2 - 13,

      z2: 0,

      radio: 13

    },

    r = St(n),

    a = t ? Tt(n) : {

      x: 0,

      z: 0

    },

    o = PRal_v(a.z),

    s = Math.round(n.radio * 2 * PR_tex_ir),

    c = s + 12,

    d = PRI_emb_u(e, c + 4),

    f = Math.floor(a.x - r.xMin),

    p = (e, t) => ({

      u: f + (e - a.x) * PRal_v(t) / o,

      v: c + (PRal_d(t) - PRal_d(a.z)) / o

    }),

    m = p(n.x1, n.z1),

    h = p(n.x2, n.z2),

    g = {

      izq: m.u < h.u ? m : h,

      der: m.u < h.u ? h : m,

      corteIzq: (m.u < h.u ? n.z1 : n.z2) <= (m.u < h.u ? n.z2 : n.z1),

      punta: n.radio * .55,

      grueso: s

    },

    v = PR_cat_g(Math.floor(Math.abs(n.x1 * 31 + n.z2 * 7)) + 1);

  return PR_tex_or(d, g, Array.from({

    length: s + 1

  }, () => Math.floor(v() * 4))), PR_tex_cr(d, g, n.radio), PR_min_A(d, PR_tex_tr[0]), {

    lienzo: d,

    pieX: f,

    baseAncho: e

  }

}

/* index-Br8dbexq.js::PA */
var PR_ind_PA = [1184536, 2303277, 3553861, 5198946];

/* index-Br8dbexq.js::FA */
var PR_ind_FA = {
  tenue: 3818068,
  luz: 5792634
};

/* index-Br8dbexq.js::IA */
function PR_ind_IA(e) {
  let t = e + 4,
    n = PRI_emb_u(t, 74),
    r = t / 2,
    i = (e, t, i, a) => {
      for (let o = Math.ceil(r - t); o < r + t; o++) {
        let s = (o + .5 - r) / t,
          c = .62 - .5 * s - (a && Math.abs(Math.round(s * 4) - s * 4) < .18 ? .14 : 0);
        PRI_emb_d(n, o, e, PRI_emb_p(PR_ind_PA, i + c * .6 + (PRI_emb_o(o, e, 3073) - .5) * .08, o, e))
      }
    };
  for (let e = 70; e < 74; e++) i(e, t / 2, e === 70 ? .25 : .05, !1);
  for (let e = 66; e < 70; e++) i(e, t / 2 - 2, e === 66 ? .25 : .05, !1);
  for (let t = 10; t < 66; t++) i(t, e / 2 - 2, .02, !0);
  for (let e = 3; e < 10; e++) i(e, t / 2 - (e < 6 ? 0 : 2), e === 3 ? .3 : .08, !1);
  for (let [e, t] of [
      [22, -2],
      [34, 1],
      [46, -1]
    ])
    for (let i = 0; i < 4; i++) PRI_emb_d(n, r + t + i % 2, e + i, i === 0 ? PR_ind_FA.luz : PR_ind_FA.tenue);
  return {
    lienzo: n,
    pieX: Math.floor(r),
    baseAncho: e
  }
}

/* textura-DMd0HBgn.js::yr */
var PR_tex_yr = 36;

/* textura-DMd0HBgn.js::gr */
var PR_tex_gr = [1973796, 3947588, 5921380, 8158342];

/* textura-DMd0HBgn.js::br */
function PR_tex_br(e) {

  let t = Math.max(-1, Math.min(1, e));

  return Math.max(0, Math.min(1, .45 - .38 * t + .2 * Math.sqrt(1 - t * t)))

}

/* textura-DMd0HBgn.js::W */
function PR_tex_W(e, t, n, r, i, a = 0) {

  let o = n / 2;

  for (let n = r; n <= i; n++)

    for (let r = Math.ceil(t - o); r < t + o; r++) PRI_emb_d(e, r, n, PRI_emb_p(PR_tex_gr, PR_tex_br((r + .5 - t) / o) + a, r, n))

}

/* textura-DMd0HBgn.js::_r */
var PR_tex__r = {

  borde: 13793834,

  medio: 16758862,

  centro: 16773312

};

/* textura-DMd0HBgn.js::vr */
var PR_tex_vr = new Set(Object.values(PR_tex__r));

/* textura-DMd0HBgn.js::xr */
function PR_tex_xr(e) {

  let t = Math.max(16, e),

    n = PRI_emb_u(t, PR_tex_yr),

    r = t / 2;

  PR_tex_W(n, r, t * .9, 32, 35, -.05), PR_tex_W(n, r, t * .7, 31, 31, .25), PR_tex_W(n, r, t * .3, 20, 30), PR_tex_W(n, r, t * .72, 17, 19, .1), PR_tex_W(n, r, t * .6, 8, 16);

  let i = {

    x0: Math.round(r - 3),

    y0: 9

  };

  for (let e = 0; e < 5; e++)

    for (let t = 0; t < 6; t++) {

      let r = t === 0 || t === 5 || e === 0 || e === 4,

        a = (t === 2 || t === 3) && (e === 2 || e === 3);

      PRI_emb_d(n, i.x0 + t, i.y0 + e, r ? PR_tex__r.borde : a ? PR_tex__r.centro : PR_tex__r.medio)

    }

  for (let e = 0; e < 4; e++) PR_tex_W(n, r, t * (1 - e * .2), 7 - e, 7 - e, .3 - e * .12);

  return PRI_emb_d(n, 0, 6, PR_tex_gr[2]), PRI_emb_d(n, t - 1, 6, PR_tex_gr[1]), PR_tex_W(n, r, 4, 1, 3, .2), PR_min_A(n, PR_tex_gr[0], e => !PR_tex_vr.has(e)), {

    lienzo: n,

    pieX: Math.floor(r),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::Sr */
var PR_tex_Sr = {

  basalto: {

    paleta: [1445906, 2892326, 4733500, 7232602],

    contorno: 788489,

    alto: .95,

    semilla: 27165,

    filo: 16773852,

    mojado: 0,

    brasas: 3,

    espuma: !1

  },

  "roca-de-cueva": {

    paleta: [989216, 1977914, 3426394, 5795978],

    contorno: 528406,

    alto: .85,

    semilla: 27662,

    filo: null,

    mojado: .22,

    brasas: 0,

    espuma: !0

  }

};

/* textura-DMd0HBgn.js::Er */
var PR_tex_Er = (() => {

  let e = [-.62, -.58, .53],

    t = Math.hypot(...e);

  return [e[0] / t, e[1] / t, e[2] / t]

})();

/* textura-DMd0HBgn.js::Or */
function PR_tex_Or(e, t) {

  let n = [];

  for (let t = 0; t < e.alto; t++)

    for (let r = 0; r < e.ancho; r++) {

      if (PRI_emb_l(e, r, t) < 0) continue;

      let i = (n, i) => PRI_emb_l(e, r + n, t + i) < 0;

      (i(1, 0) || i(-1, 0) || i(0, 1) || i(0, -1)) && n.push({

        x: r,

        y: t,

        luz: i(-1, 0) || i(0, -1)

      })

    }

  for (let r of n) {

    let n = r.y < e.alto * .7;

    t.filo !== null && r.luz && n ? PRI_emb_d(e, r.x, r.y, t.filo) : PRI_emb_d(e, r.x, r.y, t.contorno)

  }

}

/* textura-DMd0HBgn.js::Cr */
var PR_tex_Cr = [9185808, 14246942, 16752704];

/* textura-DMd0HBgn.js::kr */
function PR_tex_kr(e, t, n, r) {

  for (let i = 0; i < t.brasas; i++) {

    let a = Math.floor(n * (.25 + .5 * PRI_emb_o(i, 7, t.semilla))),

      o = Math.floor(r * (.2 + .2 * PRI_emb_o(i, 8, t.semilla))),

      s = Math.floor(r * (.25 + .25 * PRI_emb_o(i, 9, t.semilla)));

    for (let n = 0; n < s; n++) {

      let r = o + n;

      if (PRI_emb_o(i, r, t.semilla + 3) < .4 && (a += PRI_emb_o(i, r, t.semilla + 4) < .5 ? -1 : 1), PRI_emb_l(e, a, r) < 0 || PRI_emb_l(e, a - 1, r) < 0 || PRI_emb_l(e, a + 1, r) < 0) break;

      let c = n < 2 || n > s - 3 ? PR_tex_Cr[0] : n % 3 == 0 ? PR_tex_Cr[2] : PR_tex_Cr[1];

      PRI_emb_d(e, a, r, c)

    }

  }

}

/* textura-DMd0HBgn.js::wr */
var PR_tex_wr = 12573934;

/* textura-DMd0HBgn.js::Ar */
function PR_tex_Ar(e, t, n) {

  let r = [...n].sort((e, t) => t.v - e.v).slice(0, Math.floor(n.length * t.mojado));

  for (let n of r) PRI_emb_o(n.x, n.y, t.semilla + 9) < .3 && PRI_emb_l(e, n.x, n.y) !== t.contorno && PRI_emb_d(e, n.x, n.y, PR_tex_wr)

}

/* textura-DMd0HBgn.js::Tr */
var PR_tex_Tr = [14216952, 10475248];

/* textura-DMd0HBgn.js::jr */
function PR_tex_jr(e, t, n) {

  for (let r = 0; r < t; r++)

    for (let [t, i] of [

        [n - 1, PR_tex_Tr[0]],

        [n - 2, PR_tex_Tr[1]]

      ]) PRI_emb_l(e, r, t) < 0 || PRI_emb_o(r, t, 24074) < .45 || PRI_emb_d(e, r, t, i)

}

/* textura-DMd0HBgn.js::Dr */
function PR_tex_Dr(e, t) {

  let n = PR_tex_Sr[e],

    r = Math.max(8, Math.round(t)),

    i = Math.max(8, Math.round(t * n.alto)),

    a = PRI_emb_u(r, i),

    o = r / 2,

    s = r / 2,

    c = i,

    l = [];

  for (let e = 0; e < i; e++)

    for (let t = 0; t < r; t++) {

      let r = (i - (e + .5)) / c,

        u = (t + .5 - o + r * r * s * .22) / s,

        f = r > .7 ? (r - .7) * .9 : 0,

        p = (PRI_emb_o(Math.floor((t + 2) / 4), Math.floor((e + 1) / 4), n.semilla) - .5) * .3,

        m = u * u + r * r + f;

      if (m > 1 + p) continue;

      let _ = Math.sqrt(Math.max(0, 1 - Math.min(1, m))),

        v = Math.max(0, u * PR_tex_Er[0] - r * PR_tex_Er[1] + _ * PR_tex_Er[2]),

        y = (PRI_emb_o(Math.floor(t / 4), Math.floor(e / 3), n.semilla + 1) - .5) * .22,

        b = e >= i - 3 ? -.25 : 0,

        x = Math.max(0, Math.min(1, .12 + v * .85 + y + b));

      PRI_emb_d(a, t, e, PRI_emb_p(n.paleta, x, t, e, .8)), l.push({

        x: t,

        y: e,

        v: x

      })

    }

  return PR_tex_Or(a, n), n.brasas > 0 && PR_tex_kr(a, n, r, i), n.mojado > 0 && PR_tex_Ar(a, n, l), n.espuma && PR_tex_jr(a, r, i), {

    lienzo: a,

    pieX: Math.floor(o),

    baseAncho: Math.round(t)

  }

}

/* index-Br8dbexq.js::ej */
var PR_ind_ej = [4866104, 8746596, 11575434, 14208182];

/* index-Br8dbexq.js::tj */
function PR_ind_tj(e) {
  let t = e,
    n = Math.round(e * .78) + 4,
    r = PRI_emb_u(t, n),
    i = PR_cat_g(40473 + e),
    a = t / 2,
    o = t / 2,
    s = Array.from({
      length: 5
    }, () => .82 + i() * .22),
    c = n - 3;
  for (let e = 0; e < t; e++) {
    let t = (e + .5 - a) / o;
    if (Math.abs(t) >= 1) continue;
    let i = s[Math.min(s.length - 1, Math.floor((t + 1) / 2 * s.length))] ?? 1,
      l = Math.round(n - 1 - c * Math.sqrt(1 - t * t) * i);
    for (let i = Math.max(0, l); i < n; i++) {
      let a = (n - 1 - i) / Math.max(1, n - 1 - l),
        o = .62 - .38 * t + .25 * a - (i > n - 4 ? .25 : 0) + (PRI_emb_o(e, i, 40474) - .5) * .2;
      PRI_emb_d(r, e, i, PRI_emb_p(PR_ind_ej, o, e, i))
    }
  }
  for (let a = 0; a < Math.round(e * 1.4); a++) {
    let e = Math.floor(i() * t),
      a = Math.floor(i() * n);
    PRI_emb_l(r, e, a) < 0 || PRI_emb_l(r, e, a - 1) < 0 || (PRI_emb_d(r, e, a, PR_ind_ej[0]), PRI_emb_d(r, e, a - 1, PR_ind_ej[3]))
  }
  return PR_min_A(r, PR_ind_ej[0]), {
    lienzo: r,
    pieX: Math.floor(a),
    baseAncho: e
  }
}

/* index-Br8dbexq.js::mj */
var PR_ind_mj = [2499116, 5195864, 7761538, 10919604];

/* index-Br8dbexq.js::pj */
function PR_ind_pj(e, t) {
  return .58 - .4 * e + .18 * t
}

/* index-Br8dbexq.js::hj */
function PR_ind_hj(e) {
  let t = e,
    n = Math.round(e * 1.7),
    r = PRI_emb_u(t, n),
    i = t / 2,
    a = t / 2;
  for (let e = 0; e < n; e++) {
    let t = 1 - e / (n - 1),
      o = Math.floor(e / 6) % 2 == 0 ? 1 : .92,
      s = e > n - 5 ? 1 : .9,
      c = Math.max(.6, a * (1 - t) ** .75 * o * s);
    for (let n = Math.floor(i - c); n < i + c; n++) {
      let a = (n + .5 - i) / c,
        o = e % 6 == 0 ? .14 : 0;
      PRI_emb_d(r, n, e, PRI_emb_p(PR_ind_mj, PR_ind_pj(a, t) + o + (PRI_emb_o(n, e, 22433) - .5) * .12, n, e))
    }
  }
  return PR_min_A(r, PR_ind_mj[0]), PRI_emb_d(r, Math.floor(i), 0, PR_ind_mj[3]), PRI_emb_d(r, Math.floor(i) - 1, 2, PR_ind_mj[3]), {
    lienzo: r,
    pieX: Math.floor(i),
    baseAncho: e
  }
}

/* textura-DMd0HBgn.js::Fr */
var PR_tex_Fr = 58;

/* textura-DMd0HBgn.js::G */
var PR_tex_G = [1380636, 2761780, 4143184, 5919344];

/* textura-DMd0HBgn.js::Lr */
function PR_tex_Lr(e) {

  let t = Math.max(-1, Math.min(1, e));

  return Math.max(0, Math.min(1, .42 - .36 * t + .22 * Math.sqrt(1 - t * t)))

}

/* textura-DMd0HBgn.js::Rr */
function PR_tex_Rr(e, t, n, r, i, a = 0) {

  let o = n / 2;

  for (let n = r; n <= i; n++)

    for (let r = Math.ceil(t - o); r < t + o; r++) PRI_emb_d(e, r, n, PRI_emb_p(PR_tex_G, PR_tex_Lr((r + .5 - t) / o) + a, r, n))

}

/* textura-DMd0HBgn.js::Mr */
var PR_tex_Mr = [9076368, 13155524, 15261916, 16447214];

/* textura-DMd0HBgn.js::Nr */
var PR_tex_Nr = {

  borde: 13788714,

  medio: 16758856,

  centro: 16774344

};

/* textura-DMd0HBgn.js::zr */
function PR_tex_zr(e, t, n, r, i) {

  for (let r = Math.ceil(t - i / 2 - 1); r < t + i / 2 + 1; r++) PRI_emb_d(e, r, n, PR_tex_G[2]);

  PRI_emb_d(e, Math.floor(t - i / 2 - 1), n + 1, PR_tex_G[1]), PRI_emb_d(e, Math.floor(t + i / 2), n + 1, PR_tex_G[1]);

  let a = i / 2;

  for (let i = n - r; i < n; i++)

    for (let o = Math.ceil(t - a); o < t + a; o++) {

      let s = (o + .5 - t) / a,

        c = o === Math.ceil(t + a) - 1 && i > n - r + 2 && i < n - r + 6;

      PRI_emb_d(e, o, i, PRI_emb_p(PR_tex_Mr, PR_tex_Lr(s) + .35 - (c ? .25 : 0), o, i))

    }

  PRI_emb_d(e, Math.floor(t), n - r - 1, PR_tex_G[0]);

  let o = n - r - 6;

  for (let n = 0; n < 5; n++)

    for (let r = -1; r <= 1; r++) {

      if (n === 0 && r !== 0) continue;

      let i = r === 0 && n >= 2,

        a = n <= 1 || r !== 0 && n === 4;

      PRI_emb_d(e, Math.floor(t) + r, o + n, a ? PR_tex_Nr.borde : i ? PR_tex_Nr.centro : PR_tex_Nr.medio)

    }

}

/* textura-DMd0HBgn.js::Pr */
var PR_tex_Pr = new Set(Object.values(PR_tex_Nr));

/* textura-DMd0HBgn.js::Br */
function PR_tex_Br(e) {

  let t = Math.max(24, e + 8),

    n = PRI_emb_u(t, PR_tex_Fr),

    r = t / 2;

  PR_tex_Rr(n, r, e, 55, 57, -.1), PR_tex_Rr(n, r, e * .6, 53, 54, .15), PR_tex_Rr(n, r, 3, 21, 52), PR_tex_Rr(n, r, 5, 35, 38, .2);

  for (let e of [-1, 1])

    for (let t = 0; t <= 9; t++) {

      let i = t / 9,

        a = r + e * (.5 + t),

        o = 33 - Math.round(i * i * 11);

      PRI_emb_d(n, Math.floor(a), o, PR_tex_G[2]), PRI_emb_d(n, Math.floor(a), o + 1, PR_tex_G[1])

    }

  let i = PR_tex_Ir;

  for (let e of i) PR_tex_zr(n, r + e.dx, 57 - (e.alto - 10), 7, e.dx === 0 ? 5 : 4);

  return PR_min_A(n, PR_tex_G[0], e => !PR_tex_Pr.has(e)), {

    lienzo: n,

    pieX: Math.floor(r),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::Wr */
var PR_tex_Wr = {

  alto: 30,

  aro: 6

};

/* textura-DMd0HBgn.js::Vr */
var PR_tex_Vr = [2106410, 3949130, 6844538, 10923704];

/* textura-DMd0HBgn.js::Hr */
var PR_tex_Hr = [5514770, 9587228, 13006898, 15642206];

/* textura-DMd0HBgn.js::Gr */
function PR_tex_Gr(e) {

  let t = Math.max(12, Math.round(e) + 4),

    n = PR_tex_Wr.alto + Math.round(t * .35),

    r = PRI_emb_u(t, n),

    i = (t - 1) / 2,

    a = t * .17,

    o = n - PR_tex_Wr.alto - 2;

  for (let e = Math.round(o); e < n; e++)

    for (let i = 0; i < t; i++) {

      let a = i / (t - 1),

        s = Math.abs(e - (o + PR_tex_Wr.alto * .55)) < 1 ? -.3 : 0,

        c = .7 - Math.abs(a - .32) * 1.2 + s + PRI_emb_o(i, e, 59393) * .1;

      e > n - 2 && (i === 0 || i === t - 1) || PRI_emb_d(r, i, e, PRI_emb_p(PR_tex_Vr, c, i, e))

    }

  for (let e = -Math.ceil(a); e <= Math.ceil(a); e++)

    for (let n = 0; n < t; n++) {

      let s = (n - i) / (t / 2),

        c = e / a,

        l = s * s + c * c;

      if (l > 1) continue;

      let u = l > .55,

        f = u ? (e < 0 ? .85 : .4) - Math.abs(s) * .2 : .55 - c * .25;

      PRI_emb_d(r, n, Math.round(o) + e, PRI_emb_p(u ? PR_tex_Hr : PR_tex_Vr, f, n, e))

    }

  for (let e = -1; e <= 1; e++)

    for (let t = -1; t <= 0; t++) PRI_emb_d(r, Math.round(i) + e, Math.round(o) + t, t === -1 ? PR_tex_Vr[3] : PR_tex_Vr[1]);

  return {

    lienzo: r,

    pieX: Math.floor(i),

    baseAncho: Math.round(e)

  }

}

/* mina-vC6_g5hJ.js::q */
var PR_min_q = {

  alto: 38,

  carga: 9,

  ruedas: 7

};

/* mina-vC6_g5hJ.js::W */
var PR_min_W = [1448222, 2369840, 3422788, 5002595];

/* mina-vC6_g5hJ.js::le */
var PR_min_le = 6977672;

/* mina-vC6_g5hJ.js::G */
var PR_min_G = 9417420;

/* mina-vC6_g5hJ.js::fe */
var PR_min_fe = 7105138;

/* mina-vC6_g5hJ.js::ue */
var PR_min_ue = [526346, 1315607, 2105124, 3026227];

/* mina-vC6_g5hJ.js::me */
function PR_min_me(e, t, n) {

  let r = (t - 1) / 2;

  for (let i = 0; i < n + 2; i++)

    for (let a = 3; a < t - 3; a++) {

      let o = (a - r) / (t / 2 - 3),

        s = n - Math.round((1 - o * o) * n * .95) + Math.round((PRI_emb_o(a, 0, 23137) - .5) * 2);

      if (i < s) continue;

      let c = .25 + PRI_emb_o(Math.floor(a / 3), Math.floor(i / 2), 23138) * .6 - (i - s) * .06 + (a % 3 == 0 ? .15 : 0),

        l = PRI_emb_o(a, i, 23139) < .05 && i < n;

      PRI_emb_d(e, a, i, l ? PR_min_fe : PRI_emb_p(PR_min_ue, c, a, i, .6))

    }

}

/* mina-vC6_g5hJ.js::K */
var PR_min_K = {

  cuerpo: 1974566,

  aro: 5923952,

  eje: 9082532

};

/* mina-vC6_g5hJ.js::he */
function PR_min_he(e, t, n, r) {

  let i = (r - n) / 2,

    a = n + i;

  for (let o of [Math.round(t * .25), Math.round(t * .75)])

    for (let t = n; t < r; t++)

      for (let n = o - i; n <= o + i; n++) {

        let r = Math.hypot(n - o, t - a);

        r > i || PRI_emb_d(e, n, t, r > i - 1.2 ? PR_min_K.aro : r < 1.5 ? PR_min_K.eje : PR_min_K.cuerpo)

      }

  for (let n = Math.round(t * .25); n <= Math.round(t * .75); n++) PRI_emb_d(e, n, Math.round(a), PR_min_K.eje)

}

/* mina-vC6_g5hJ.js::pe */
var PR_min_pe = 658189;

/* mina-vC6_g5hJ.js::J */
function PR_min_J(e) {

  let t = PR_min_q.alto,

    n = PRI_emb_u(e, t),

    r = PR_min_q.carga,

    i = t - PR_min_q.ruedas,

    a = Math.round(e * .08);

  for (let t = r; t < i; t++) {

    let o = (t - r) / (i - r),

      s = Math.round(a * o);

    for (let i = s; i < e - s; i++) {

      let a = i === s + 2 || i === e - s - 3 || (t - r) % 7 == 3,

        c = a && (i + t) % 4 == 0,

        l = PRI_emb_p(PR_min_W, .72 - o * .5 - (i - s) / e * .25 + (PRI_emb_o(i, t, 23136) - .5) * .08, i, t);

      a && (l = c ? PR_min_le : PR_min_W[1]), t === r && i > s && (l = PR_min_G), i === s && t < r + 4 && (l = PR_min_G), PRI_emb_d(n, i, t, l)

    }

  }

  return PR_min_me(n, e, r), PR_min_he(n, e, i, t), PR_min_A(n, PR_min_pe, e => e !== PR_min_G), {

    lienzo: n,

    pieX: Math.floor(e / 2),

    baseAncho: e

  }

}

/* textura-DMd0HBgn.js::$r */
var PR_tex_$r = {

  candelabro: e => PR_tex_Br(e),

  eje: e => PR_tex_Gr(e),

  vagoneta: e => PR_min_J(e)

};

/* textura-DMd0HBgn.js::ii */
function PR_tex_ii(e, t, n, r, i, a) {

  if (t < i || t > a || Math.abs(e - n) > r) return null;

  let o = (e - n) / r,

    s = Math.abs(o) > .8 ? o < 0 ? .25 : -.25 : 0,

    c = t > a - .06 ? .3 : 0;

  return .5 + s + c

}

/* textura-DMd0HBgn.js::ri */
var PR_tex_ri = {

  x: -.6,

  y: .5,

  z: .62

};

/* textura-DMd0HBgn.js::ai */
function PR_tex_ai(e, t, n = 1) {

  let r = e * e + t * t / (n * n);

  if (r > 1) return null;

  let i = Math.sqrt(Math.max(0, 1 - r));

  return Math.max(0, Math.min(1, .12 + Math.max(0, e * PR_tex_ri.x + t / n * PR_tex_ri.y + i * PR_tex_ri.z) * .9))

}

/* textura-DMd0HBgn.js::oi */
var PR_tex_oi = {

  regirock: {

    paleta: [4860952, 8145960, 11170360, 13672544],

    contorno: 2890254,

    punto: 1839114,

    alto: 1.45,

    cuerpo: (e, t, n) => {

      let r = PR_tex_ii(e, t, 0, .42 + t * .18, .18, .78),

        i = t > .56 && t < .8 ? PR_tex_ii(e, t, e < 0 ? -.72 : .72, .22, .56, .8) : null,

        a = PR_tex_ii(e, t, 0, .3, .78, 1),

        o = t <= .18 ? PR_tex_ii(e, t, e < 0 ? -.3 : .3, .2, 0, .18) : null,

        s = a ?? i ?? r ?? o;

      return s === null ? null : Math.max(0, Math.min(1, s + (PRI_emb_o(Math.floor(e * 6), Math.floor(t * 12), n) - .5) * .3 - (t < .18 ? .2 : 0)))

    },

    puntos: [

      [-.22, .95],

      [-.22, .89],

      [-.22, .83],

      [0, .89],

      [.22, .95],

      [.22, .89],

      [.22, .83]

    ]

  },

  regice: {

    paleta: [5146308, 8830184, 12574968, 15792895],

    contorno: 3037834,

    punto: 1849948,

    alto: 1.5,

    cuerpo: (e, t, n) => {

      let r = .22 + t * .46,

        i = t >= .08 && t <= .92 && Math.abs(e) <= r,

        a = t > .92 && Math.abs(e) <= (1 - t) * 4.5 * .4,

        o = (t > .5 && t < .62 || t > .3 && t < .4) && Math.abs(e) > r && Math.abs(e) < r + .28,

        s = t < .08 && Math.abs(Math.abs(e) - .16) < .1;

      if (!i && !a && !o && !s) return null;

      let c = e < -.33 ? .85 : e < .33 ? .6 : .3,

        l = Math.abs((e * 3 + t * 4 + PRI_emb_o(0, Math.floor(t * 10), n)) % 1 - .5) < .05 ? .3 : 0;

      return Math.max(0, Math.min(1, c + l + (o ? -.15 : 0) + (s ? -.3 : 0)))

    },

    puntos: [

      [-.3, .72],

      [-.15, .72],

      [0, .72],

      [.15, .72],

      [.3, .72],

      [0, .82],

      [0, .62]

    ]

  },

  registeel: {

    paleta: [3027772, 5923440, 9345190, 12897494],

    contorno: 1711396,

    punto: 14216447,

    alto: 1.3,

    cuerpo: (e, t) => {

      if (t < .14 && Math.abs(Math.abs(e) - .38) < .14) return .25;

      let n = (t - .14) / .86;

      if (n < 0) return null;

      let r = PR_tex_ai(e / .92, n);

      if (r === null) return null;

      let i = Math.abs(n - .42) < .03 ? -.3 : 0;

      return Math.max(0, Math.min(1, r + i))

    },

    puntos: [

      [-.26, .62],

      [-.13, .76],

      [.13, .76],

      [.26, .62],

      [.13, .48],

      [-.13, .48],

      [0, .62]

    ]

  }

};

/* textura-DMd0HBgn.js::ti */
var PR_tex_ti = .16;

/* textura-DMd0HBgn.js::ei */
var PR_tex_ei = [2898510, 4874362, 7639214, 11059416];

/* textura-DMd0HBgn.js::ci */
function PR_tex_ci(e, t, n) {

  let r = [];

  for (let t = 0; t < e.alto; t++)

    for (let n = 0; n < e.ancho; n++) {

      if (PRI_emb_l(e, n, t) < 0) continue;

      let i = (r, i) => PRI_emb_l(e, n + r, t + i) < 0;

      (i(1, 0) || i(-1, 0) || i(0, 1) || i(0, -1)) && r.push({

        x: n,

        y: t,

        luz: (i(-1, 0) || i(0, -1)) && t < e.alto * .6

      })

    }

  for (let i of r) PRI_emb_d(e, i.x, i.y, i.luz ? n : t)

}

/* textura-DMd0HBgn.js::ni */
var PR_tex_ni = {

  blanco: 16777215,

  hielo: 14478584

};

/* textura-DMd0HBgn.js::li */
function PR_tex_li(e, t, n, r) {

  let i = t - n;

  for (let a = 0; a < e.ancho; a++) {

    let o = Math.max(0, i);

    for (; o < t && PRI_emb_l(e, a, o) < 0;) o++;

    o >= t || o > i + n * .35 || (PRI_emb_d(e, a, o, PR_tex_ni.blanco), PRI_emb_o(a, o, r + 1) < .5 && PRI_emb_l(e, a, o + 1) >= 0 && PRI_emb_d(e, a, o + 1, PR_tex_ni.hielo))

  }

  for (let t = 0; t < Math.round(e.ancho / 3); t++) {

    let a = Math.floor(PRI_emb_o(t, 1, r + 2) * e.ancho),

      o = Math.floor(i + PRI_emb_o(t, 2, r + 2) * n * .5);

    PRI_emb_l(e, a, o) >= 0 && PRI_emb_d(e, a, o, PR_tex_ni.hielo)

  }

}

/* textura-DMd0HBgn.js::si */
function PR_tex_si(e, t) {

  let n = PR_tex_oi[e],

    r = Math.max(12, Math.round(t)),

    i = Math.round(r * n.alto),

    a = Math.max(4, Math.round(r * PR_tex_ti)),

    o = i + a,

    s = PRI_emb_u(r, o),

    c = r / 2,

    l = 24160 + r,

    u = o - 1;

  for (let e = u - a + 1; e <= u; e++)

    for (let t = 0; t < r; t++) {

      let n = (t + .5 - c) / (r / 2),

        i = (u - e) / a;

      if (Math.abs(n) > 1 - (1 - i) * .08) continue;

      let o = i > .75 ? .9 : .35 - n * .15 + (PRI_emb_o(t, e, l) - .5) * .15;

      PRI_emb_d(s, t, e, PRI_emb_p(PR_tex_ei, o, t, e, .6))

    }

  let f = u - a + 1;

  for (let e = 0; e < f; e++)

    for (let t = 0; t < r; t++) {

      let a = (t + .5 - c) / (r / 2),

        o = (f - e) / i,

        u = n.cuerpo(a, o, l);

      u !== null && PRI_emb_d(s, t, e, PRI_emb_p(n.paleta, u, t, e, .7))

    }

  PR_tex_ci(s, n.contorno, n.paleta[3]);

  for (let [e, t] of n.puntos) {

    let a = Math.round(c + e * r / 2),

      o = Math.round(f - t * i);

    for (let [e, t] of [

        [0, 0],

        [1, 0],

        [0, 1],

        [1, 1]

      ]) PRI_emb_l(s, a + e, o + t) >= 0 && PRI_emb_d(s, a + e, o + t, n.punto)

  }

  return PR_tex_li(s, f, i, l), {

    lienzo: s,

    pieX: Math.floor(c),

    baseAncho: r

  }

}

/* textura-DMd0HBgn.js::Li */
var PR_tex_Li = {

  boya: e => PR_tex_xi(e),

  bobina: e => PR_tex_Si(e),

  arbol: e => PR_tex_Ci(e),

  tocon: e => PR_tex_Ii(e),

  lapida: e => PR_tex_Oi(e, `arco`),

  cruz: e => PR_tex_Oi(e, `cruz`),

  losa: e => PR_tex_Oi(e, `losa`),

  mausoleo: e => PR_tex_Pi(e),

  pilar: e => PR_tex_lr(e),

  cajones: e => PR_tex_pr(e),

  roble: e => PR_tex_Ci(e, PR_tex_gi, !1),

  tronco: (e, t) => PR_tex_ar(e, t),

  columna: e => PR_ind_IA(e),

  copa: e => PR_tex_Ci(e, PR_tex_hi, !1),

  farol: e => PR_tex_xr(e),

  basalto: e => PR_tex_Dr(`basalto`, e),

  "roca-de-cueva": e => PR_tex_Dr(`roca-de-cueva`, e),

  pomez: e => PR_ind_tj(e),

  estalagmita: e => PR_ind_hj(e),

  ...PR_tex_$r,

  regirock: e => PR_tex_si(`regirock`, e),

  regice: e => PR_tex_si(`regice`, e),

  registeel: e => PR_tex_si(`registeel`, e)

};

/* textura-DMd0HBgn.js::zi */
function PR_tex_zi(e) {

  let t = t => Array.from({

      length: e.ancho

    }, (n, r) => PRI_emb_l(e, r, t)).every(e => e < 0),

    n = 0,

    r = e.alto - 1;

  for (; n < r && t(n);) n++;

  for (; r > n && t(r);) r--;

  if (n === 0 && r === e.alto - 1) return e;

  let i = PRI_emb_u(e.ancho, r - n + 1);

  return i.datos.set(e.datos.subarray(n * e.ancho * 4, (r + 1) * e.ancho * 4)), i

}

/* textura-DMd0HBgn.js::Ri */
function PR_tex_Ri(e, t, n) {

  let r = PR_tex_Li[e](Math.round(t), n);

  return {

    ...r,

    lienzo: PR_tex_zi(r.lienzo)

  }

}

/* seguimiento-con-pegamento.js::vd */
var PR_seg_vd = {
  alpha: .3,
  achatado: .3,
  margen: 1,
  corrimientoX: .3,
  corrimientoY: -.75
};

/* seguimiento-con-pegamento.js::yd */
var PR_seg_yd = class {
  sprite;
  mascara = new E;
  sombra = new E;
  forma;
  pieX;
  constructor(e, t, n, r, i) {
    this.forma = n, this.pieX = t, this.sprite = new w(e), this.sprite.anchor.set(t / e.width, 1), this.sprite.zIndex = Et(n), this.sprite.mask = this.mascara, this.mascara.zIndex = this.sprite.zIndex, i.addChild(this.mascara, this.sprite), r.addChild(this.sombra), this.mostrar(0)
  }
  dibujar(e, t) {
    let n = Tt(this.forma),
      r = _(n.x, n.z, e),
      i = v(n.z),
      a = this.sprite.texture,
      o = t > 0;
    if (this.sprite.visible = o, this.mascara.visible = o, this.sombra.visible = o, !o) return;
    let s = a.height * i;
    this.sprite.position.set(r.sx, r.sy + s * (1 - t)), this.sprite.scale.set(i);
    let c = a.width * i + 4;
    this.mascara.clear(), this.mascara.rect(r.sx - this.pieX * i - 2, r.sy - s - 4, c, s + 4).fill(16777215);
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

/* seguimiento-con-pegamento.js::mp */
function PR_seg_mp(e) {
  let t = new w(T().glow);
  return t.anchor.set(.5, .8), t.blendMode = `add`, t.tint = e, t.visible = !1, t
}

/* index-Br8dbexq.js::Mj */
var PR_ind_Mj = {
  aro: 4872832,
  aroLuz: 8031416,
  fondo: 790559,
  anillo: 1844548,
  ojo: 2898534
};

/* index-Br8dbexq.js::Nj */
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

/* mapas-CEOr_8bG.js::$n */
function PR_map_$n(e) {

  let t = (e % PR_map_X.periodo + PR_map_X.periodo) % PR_map_X.periodo;

  return 1 + Math.floor(t / PR_map_X.piso)

}

/* seguimiento-con-pegamento.js::up */
var PR_seg_up = {
  aviso: 1.5,
  corre: 40,
  cola: 9,
  despues: .6
};

/* seguimiento-con-pegamento.js::fp */
var PR_seg_fp = {
  late: 12
};

/* seguimiento-con-pegamento.js::bd */
function PR_seg_bd(e) {
  return .5 - .5 * Math.cos(Math.max(0, Math.min(1, e)) * Math.PI)
}

/* seguimiento-con-pegamento.js::xd */
function PR_seg_xd(e, t) {
  if (e.periodo === void 0 || e.dura === void 0 || t < e.desde) return null;
  let n = ((t - e.desde) % e.periodo + e.periodo) % e.periodo;
  return n >= e.dura ? n - e.dura : null
}

/* seguimiento-con-pegamento.js::Sd */
function PR_seg_Sd(e, t, n, r) {
  let i = PRI_cur_prFaseHorario(e, t);
  if (i.fase === `encendido`) return PR_seg_bd(i.hace / n);
  let a = PR_seg_xd(e, t);
  return a === null ? 0 : 1 - PR_seg_bd(a / r)
}

/* seguimiento-con-pegamento.js::lp */
var PR_seg_lp = {
  sube: .45,
  baja: .35,
  destello: .35,
  chispas: 14
};

/* seguimiento-con-pegamento.js::pp */
var PR_seg_pp = {
  parpadea: 14,
  late: 3,
  chispas: 18,
  colorAviso: 16734842,
  colorEncendida: 16751194
};

/* seguimiento-con-pegamento.js::hp */
var PR_seg_hp = class {
  numeros = [];
  luces = new E;
  puntosDelBorde;
  columnas = [];
  placas = [];
  fx;
  relojPropio = 0;
  tiempo = 0;
  constructor(e, t, n, r) {
    this.fx = r;
    let i = {
      x: 0,
      z: e.depth / 2
    };
    for (let e = 1; e <= PR_map_X.pisos; e++) {
      let n = PR_ens_bl(PR_tex_Hi(PR_ind_jj(e)), i);
      n.mesh.visible = !1, t.addChild(n.mesh), this.numeros.push(n)
    }
    t.addChild(this.luces), this.puntosDelBorde = PR_seg_gp(e), e.obstaculos.forEach(e => {
      if (e.horario && e.forma.forma === `circulo`) {
        if (e.tipo === `muro`) {
          let r = PR_tex_Ri(`pilar`, e.forma.radio * 2),
            i = new PR_seg_yd(PR_tex_Hi(r.lienzo), r.pieX, e.forma, t, n),
            a = PR_seg_mp(12577023);
          a.zIndex = i.sprite.zIndex + 5e-4, n.addChild(a), this.columnas.push({
            forma: e.forma,
            horario: e.horario,
            cuerpo: i,
            destello: a,
            arriba: !1
          })
        } else if (e.tipo === `geiser`) {
          let n = PR_ens_bl(PR_tex_Hi(PR_ind_Nj(e.forma.radio)), {
              x: e.forma.x,
              z: e.forma.z
            }),
            r = new E;
          t.addChild(n.mesh, r), this.placas.push({
            forma: e.forma,
            horario: e.horario,
            malla: n,
            anillo: r,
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
    if (o && !e.encendida && this.chispas(i, a, PR_seg_pp.chispas, PR_seg_pp.colorEncendida), e.encendida = o, e.anillo.clear(), r.fase === `aviso`) {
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
  elipse(e, t, n, r) {
    let i = _(t.x, t.z, r),
      a = _(t.x - n, t.z, r),
      o = _(t.x, t.z + n, r),
      s = _(t.x, t.z - n, r);
    return e.ellipse(i.sx, (o.sy + s.sy) / 2, i.sx - a.sx, Math.abs(s.sy - o.sy) / 2)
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
    for (let e of this.placas) e.malla.mesh.destroy(), e.anillo.destroy()
  }
};

/* seguimiento-con-pegamento.js::PRpartesArenasNuevas */
function PRpartesArenasNuevas(e, t, n, r, i, a) {
  let o = [],
    s = t => e.obstaculos.some(e => e.tipo === t && e.horario);
  if (t.sinnoh?.mina) {
    let t = new PR_seg_Ef(e, r),
      n = new PR_seg_Df(e, r, a);
    o.push({
      update: e => t.update(e),
      destroy: () => t.destroy()
    }), o.push({
      update: (e, t, r) => n.update(e, t, r),
      destroy: () => n.destroy()
    })
  }
  let c = t.muros.filter(e => t.porCodigo?.muros[e.sprite] === `candelabro`).flatMap(t => e.obstaculos[t.obstaculo] ?? []);
  if (c.length > 0) {
    let t = new PR_seg_Sp(c, r, i, a),
      n = new PR_seg_Cp(e, a);
    o.push({
      update: (e, r) => {
        t.update(e, r), n.update(e, r)
      },
      destroy: () => t.destroy()
    })
  }
  if (t.tabiques) {
    let a = PR_seg_yc().salas,
      s = new PR_seg__c(e, t.tabiques.carteles.map(e => a[e]), r, i);
    o.push({
      update: (e, t, n, r, i) => s.update(e, i),
      destroy: () => s.destroy()
    })
  }
  let l = t.muros.filter(e => t.porCodigo?.muros[e.sprite] === `farol`).flatMap(t => e.obstaculos[t.obstaculo] ?? []);
  if (l.length > 0) {
    let e = new PR_seg_Is(l, r, i);
    o.push({
      update: (t, n) => e.update(t, n),
      destroy: () => e.destroy()
    })
  }
  if (t.rafaga) {
    let n = new PR_seg_qs(e, et(e), PR_seg_Hs[t.rafaga], a);
    o.push({
      update: (e, t, r, i) => n.update(e, t, i)
    })
  }
  if (s(`geiser`) && !t.sinnoh?.placas && !t.sinnoh?.torre && !t.horarios?.geiseres) {
    let t = new PR_seg_Jl(e, r, i, a);
    o.push({
      update: (e, n, r, i) => t.update(e, n, i),
      destroy: () => t.destroy()
    })
  }
  if (s(`muro`) && !t.horarios?.muros && !t.sinnoh?.compuertas && !t.sinnoh?.torre || t.cascada) {
    let n = new PR_seg_ru(e, t.cascada, r, i, a);
    o.push({
      update: (e, t, r, i) => n.update(e, t, i),
      destroy: () => n.destroy()
    })
  }
  if (s(`cerco`)) {
    let t = new PR_seg_yo(e, k(n, `poste`), r, i, a);
    o.push({
      update: (e, n, r, i) => t.update(e, n, i),
      destroy: () => t.destroy()
    })
  }
  if (t.sinnoh?.derrumbe) {
    let t = new PR_seg_Jd(e, r, i, a);
    o.push({
      update: (e, n, r, i) => t.update(e, n, i),
      destroy: () => t.destroy()
    })
  }
  if (e.id === `copas`) {
    // Un circulo del pasto de la arena de planta debajo de cada arbol: misma paleta, mismo ruido y mismas matas
    // que su piso (HT en index), con el borde irregular para que no sea un disco perfecto.
    let ancho = Math.round(e.halfWidth * 2),
      hondo = Math.round(e.depth),
      lienzo = PRI_emb_u(ancho, hondo),
      ox = -e.halfWidth,
      verdes = [3037219, 4026159, 5343289, 6922823],
      ruido = PRI_emb_s(39511, 64, 10, 3),
      orilla = PRI_emb_s(39513, 64, 6, 2);
    e.obstaculos.forEach((muro, k) => {
      if (muro.tipo !== `muro` || muro.forma.forma !== `circulo`) return;
      let cx = muro.forma.x - ox,
        cy = e.depth - muro.forma.z,
        R = muro.forma.radio + 22;
      for (let py = Math.floor(cy - R - 8); py <= cy + R + 8; py++)
        for (let px = Math.floor(cx - R - 8); px <= cx + R + 8; px++)
          Math.hypot(px + .5 - cx, py + .5 - cy) <= R + (orilla(px, py) - .5) * 14 && PRI_emb_d(lienzo, px, py, PRI_emb_p(verdes, ruido(px, py) * .55 + .22, px, py));
      for (let m = 0; m < 170; m++) {
        let ang = PRI_emb_o(m, k, 39512) * Math.PI * 2,
          rad = Math.sqrt(PRI_emb_o(m, k, 39514)) * (R + 3),
          px = Math.round(cx + Math.cos(ang) * rad),
          py = Math.round(cy + Math.sin(ang) * rad),
          claro = PRI_emb_o(m, k, 39515) < .55,
          col = claro ? verdes[3] : verdes[0];
        PRI_emb_d(lienzo, px, py, col), PRI_emb_d(lienzo, px, py - 1, col), PRI_emb_o(m, k, 39516) < .6 && PRI_emb_d(lienzo, px + (PRI_emb_o(m, k, 39517) < .5 ? -1 : 1), py - 2, claro ? verdes[2] : verdes[1])
      }
    });
    let tex = PR_seg_Y(`copas:pasto`, () => lienzo),
      malla = new PR_ens_vl(tex, [PR_ens_yl(-e.halfWidth, e.halfWidth, 0, e.depth)]),
      // Debajo de las sombras de los arboles (Graphics que el piso agrega antes que estas partes).
      primeraSombra = r.children.findIndex(h => `context` in h);
    primeraSombra < 0 ? r.addChild(malla.mesh) : r.addChildAt(malla.mesh, primeraSombra);
    o.push({
      update: e => malla.update(e),
      destroy: () => malla.mesh.destroy()
    })
  }
  if (e.id === `futbol`) {
    // ESTADIO: cancha de futbol. Una sola textura del tamano de la arena (1 px = 1 unidad) que se pinta aca:
    // cesped en franjas de dos verdes intercaladas (a lo largo de x, de lado a lado de la cancha) y lineas blancas.
    let ancho = Math.round(e.halfWidth * 2),
      hondo = Math.round(e.depth),
      lienzo = PRI_emb_u(ancho, hondo),
      ox = -e.halfWidth,
      oscuro = [1923622, 2386221, 2914357, 3442493],
      claro = [3115578, 3709508, 4368973, 5093976],
      ruido = PRI_emb_s(52311, 64, 12, 3),
      FRANJA = 76,
      M = 14,
      L = e.halfWidth - M,
      Z0 = M,
      Z1 = e.depth - M,
      MED = e.depth / 2,
      // medidas de una cancha de verdad (105 x 68) a escala ~6.8
      grande = {
        x: 112,
        z: 137
      },
      chica = {
        x: 37,
        z: 62
      },
      bola = 78,
      // grosor de linea (mitad) en unidades: en z el piso se ve muy aplastado, por eso ahi es mas ancho
      HX = 1.5,
      HZ = 3.2,
      BLANCO = 16316660,
      segs = [],
      circulos = [];
    // [x1, z1, x2, z2]
    // La linea del medio se corta donde va la pokebola grande del centro (la pone el piso: decorado.pokebola)
    segs.push([-L, Z0, L, Z0], [-L, Z1, L, Z1], [-L, Z0, -L, Z1], [L, Z0, L, Z1], [0, Z0, 0, MED - bola], [0, MED + bola, 0, Z1]);
    for (let lado of [-1, 1]) {
      let g0 = lado * L,
        g1 = lado * (L - grande.x),
        c0 = lado * (L - chica.x);
      // solo area grande y area chica (sin arco del area, sin punto del penal, sin arcos de corner)
      segs.push([g0, MED - grande.z, g1, MED - grande.z], [g0, MED + grande.z, g1, MED + grande.z], [g1, MED - grande.z, g1, MED + grande.z]);
      segs.push([g0, MED - chica.z, c0, MED - chica.z], [g0, MED + chica.z, c0, MED + chica.z], [c0, MED - chica.z, c0, MED + chica.z]);
    }
    let cercaDeSeg = (px, pz, s) => {
      let dx = s[2] - s[0],
        dz = s[3] - s[1],
        l2 = dx * dx + dz * dz,
        t = l2 === 0 ? 0 : Math.min(1, Math.max(0, ((px - s[0]) * dx + (pz - s[1]) * dz) / l2));
      return Math.hypot((px - (s[0] + dx * t)) / HX, (pz - (s[1] + dz * t)) / HZ) <= 1
    };
    for (let py = 0; py < hondo; py++)
      for (let px = 0; px < ancho; px++) {
        let paleta = Math.floor(px / FRANJA) % 2 === 0 ? oscuro : claro;
        PRI_emb_d(lienzo, px, py, PRI_emb_p(paleta, ruido(px, py) * .4 + .3, px, py))
      }
    // matas sueltas: un trazo mas claro o mas oscuro de la misma franja
    for (let m = 0; m < 900; m++) {
      let px = Math.floor(PRI_emb_o(m, 1, 52312) * ancho),
        py = Math.floor(PRI_emb_o(m, 2, 52313) * hondo),
        paleta = Math.floor(px / FRANJA) % 2 === 0 ? oscuro : claro,
        alta = PRI_emb_o(m, 3, 52314) < .5;
      PRI_emb_d(lienzo, px, py, alta ? paleta[3] : paleta[0]), PRI_emb_d(lienzo, px, py - 1, alta ? paleta[3] : paleta[0]), PRI_emb_o(m, 4, 52315) < .5 && PRI_emb_d(lienzo, px + (PRI_emb_o(m, 5, 52316) < .5 ? -1 : 1), py - 2, alta ? paleta[2] : paleta[1])
    }
    for (let py = 0; py < hondo; py++)
      for (let px = 0; px < ancho; px++) {
        let X = px + .5 + ox,
          Z = e.depth - (py + .5),
          linea = false;
        for (let s of segs)
          if (cercaDeSeg(X, Z, s)) {
            linea = true;
            break
          }
        if (!linea)
          for (let [cx, cz, R, ok] of circulos) {
            let dx = X - cx,
              dz = Z - cz,
              r = Math.hypot(dx, dz);
            if (r === 0 || !ok(X, Z)) continue;
            let o = r - R;
            if (Math.hypot(dx / r * o / HX, dz / r * o / HZ) <= 1) {
              linea = true;
              break
            }
          }
        linea && PRI_emb_d(lienzo, px, py, BLANCO)
      }
    let tex = PR_seg_Y(`futbol:cancha`, () => lienzo),
      malla = new PR_ens_vl(tex, [PR_ens_yl(-e.halfWidth, e.halfWidth, 0, e.depth)]);
    r.addChildAt(malla.mesh, 0);
    // La pokebola del centro la crea el piso de la arena (earthquakePalette: decorado.pokebola) debajo de esta textura:
    // se pasa a esta capa, encima de la cancha.
    window.__PR_POKEBOLA && !window.__PR_POKEBOLA.destroyed && r.addChildAt(window.__PR_POKEBOLA, 1);
    o.push({
      update: e => malla.update(e),
      destroy: () => malla.mesh.destroy()
    })
  }
  if (e.id === `movedizas`) {
    // dunas + los remolinos de arena (el dibujo del online). Los remolinos de agua los dibuja el piso de agua (Fe).
    let t = new PR_seg_Mu(e, r, a);
    o.push({
      update: (e, n) => t.update(e, n),
      destroy: () => t.destroy()
    })
  }
  if (t.sinnoh?.torre) {
    let t = new PR_seg_hp(e, r, i, a);
    o.push({
      update: (e, n, r, i) => t.update(e, n, i),
      destroy: () => t.destroy()
    })
  }
  return o
}
/* <<< ARENAS-NUEVAS-CODIGO */
