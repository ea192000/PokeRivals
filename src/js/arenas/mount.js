// MONTE (hoenn): everything this arena has. Its order in the game is the one of js/arenas/index.js.
import { azarConSemilla as x, azarDePunto as Jn, contorno as er, lienzo as Yn, punto as w, ruidoFractal as C, tono as S } from "/js/arenas/common/pixels.js";
import { pj } from "/js/arenas/common/rock-light.js";
import { d as At, g as Mt, u as Pt, t as T, _ as kt } from "/js/game/textures.js";
import { l as C_2, s as w_2 } from "/js/engine/filter.js";
import { n as E } from "/js/engine/canvas-renderer.js";
import { mt as Et, ft as Tt } from "/js/game/shape-bounds.js";
import { prFaseHorario as PRI_cur_prFaseHorario } from "/js/game/curves.js";
import { PR_ens_vl, PR_ens_yl, PR_tex_Hi, PRal_n } from "/js/arenas/common/art-base.js";
import { ja as _, Aa as d, ka as v } from "/js/rules/regions.js";
import { PRrec_sueltas } from "/js/arenas/common/loose-stones.js";

var lj = [3617340, 4735567, 5722208, 8028308];

var uj = 2235942;

var dj = 200;

function fj(e, t) {
  let n = C(49376, dj, 50, 3),
    r = C(49377, dj, 4, 2),
    i = C(49378, dj, 100, 3);
  for (let a = 0; a < dj; a++)
    for (let o = 0; o < dj; o++) {
      let s = i(o, a);
      if (Math.abs(s - .5) < .006) {
        w(e, o, a, t[3]);
        continue
      }
      let c = s > .5 && s - .5 < .014 ? -.25 : 0,
        l = .3 + (n(o, a) - .5) * .55 + (r(o, a) - .5) * .28 + c;
      w(e, o, a, S(t, Math.min(.72, l), o, a))
    }
  let a = x(49379);
  for (let n = 0; n < 40; n++) {
    let n = Math.floor(a() * dj),
      r = Math.floor(a() * dj);
    w(e, n, r, t[3]), w(e, (n + 1) % dj, (r + 1) % dj, t[0])
  }
}

var mj = [2499116, 5195864, 7761538, 10919604];

function hj(e) {
  let t = e,
    n = Math.round(e * 1.7),
    r = Yn(t, n),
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
      w(r, n, e, S(mj, pj(a, t) + o + (Jn(n, e, 22433) - .5) * .12, n, e))
    }
  }
  return er(r, mj[0]), w(r, Math.floor(i), 0, mj[3]), w(r, Math.floor(i) - 1, 2, mj[3]), {
    lienzo: r,
    pieX: Math.floor(i),
    baseAncho: e
  }
}

var PR_seg_eu = {
  alpha: .3,
  achatado: .3
};

function PR_seg_nu(e, t) {
  let n = new w_2(e);
  return n.anchor.set(.5), n.blendMode = `add`, n.tint = t, n
}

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

var PR_seg_tu = {
  puffs: 9
};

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

var PR_seg_$l = {
  dura: 5,
  puffs: 9
};

var PR_seg_Zl = {
  arriba: 90,
  costado: .5
};

var PR_seg_Ql = {
  fuego: 70,
  humo: 26,
  colores: [16773808, 16756800, 16738844, 13119514]
};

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
        p = new w_2(f);
      p.anchor.set(d.roca.pieX / f.width, 1), p.zIndex = Et(i);
      let m = new w_2(PR_tex_Hi(d.brasas));
      m.anchor.copyFrom(p.anchor), m.blendMode = `add`, m.zIndex = p.zIndex + 5e-4;
      let h = new E,
        ee = f.width / 2 + 1;
      h.ellipse(ee * .3, -ee * PR_seg_eu.achatado * .75, ee, ee * PR_seg_eu.achatado).fill({
        color: 0,
        alpha: PR_seg_eu.alpha
      });
      let g = new C_2;
      g.zIndex = 1e6, g.addChild(PR_seg_nu(a.glow, 16742948), PR_seg_nu(a.glow, 16770720), new w_2(f));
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

function PRpartesMeteoro(e, t, n, r, i, a) {
  let o = new PR_seg_ru(e, t.cascada, r, i, a);
  return [{
    update: (e, t, n, r) => o.update(e, t, r),
    destroy: () => o.destroy()
  }]
}

export default {
  id: "meteoro",
  // Fight data (in the network fingerprint): size, surface, obstacles and this arena's own rules
  mapa: {
    id: "meteoro",
    halfWidth: 380,
    depth: 480,
    superficie: "normal",
    etapa: 14,
    region: "hoenn",
    obstaculos: [
      { tipo: "muro", forma: { forma: "circulo", x: -40, z: 420, radio: 16 } },
      { tipo: "muro", forma: { forma: "circulo", x: 40, z: 60, radio: 16 } },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: -90, z: 330, radio: 12 },
        horario: { desde: 12, aviso: 1.5 },
        golpe: { fraccion: 0.2, radio: 40 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 90, z: 150, radio: 12 },
        horario: { desde: 12, aviso: 1.5 },
        golpe: { fraccion: 0.2, radio: 40 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: -170, z: 90, radio: 12 },
        horario: { desde: 24, aviso: 1.5 },
        golpe: { fraccion: 0.2, radio: 40 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 170, z: 390, radio: 12 },
        horario: { desde: 24, aviso: 1.5 },
        golpe: { fraccion: 0.2, radio: 40 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 0, z: 380, radio: 12 },
        horario: { desde: 36, aviso: 1.5 },
        golpe: { fraccion: 0.2, radio: 40 }
      },
      {
        tipo: "muro",
        forma: { forma: "circulo", x: 0, z: 100, radio: 12 },
        horario: { desde: 36, aviso: 1.5 },
        golpe: { fraccion: 0.2, radio: 40 }
      }
    ]
  },
  // How it is decorated: floor, pieces and where they stand (each piece on the obstacle of that number)
  decorado: {
    // Colour of the seats of the stands
    butacas: "#6a6a8a",
    carpeta: "meteoro",
    porCodigo: {
      piso: "cueva",
      pintura: 10131112,
      muros: { estalagmita1: "estalagmita", estalagmita2: "estalagmita" }
    },
    marcas: "cancha",
    lineaDelMedio: "linea",
    muros: [{ sprite: "estalagmita1", obstaculo: 0 }, { sprite: "estalagmita2", obstaculo: 1 }],
    calcos: [],
    sueltas: [],
    fisuras: { semilla: 15998, sueltas: 5, alPie: 2 }
  },
  // Battle song (music/<name>.ogg)
  musica: "battle-misty",
  // Floors drawn by code that this arena brings (decorado.porCodigo.piso names one): palette, dark colour, painter
  pisos: [{ nombre: "cueva", paleta: lj, oscuro: uj, pintar: fj }],
  // Pieces drawn by code that this arena brings (decorado.porCodigo.muros names them): recipe(width, seed)
  piezas: [{ nombre: "estalagmita", receta: e => hj(e) }],
  // Its own parts drawn by code (after the common ones): (mapa, decorado, ...layers) -> [{ update, destroy }]
  partes: PRpartesMeteoro,
};
