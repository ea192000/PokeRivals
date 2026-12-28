// Fog layer with ghosts (arenas with fog)
import { _a as bn, va as wn } from "/js/arenas/common/textures/parts.js";
import { d as At, g as Mt, _ as kt } from "/js/game/textures.js";
import { l as C, s as w } from "/js/engine/filter.js";
import { Vn } from "/js/engine/alpha-filter.js";
import { ja as _, _o as g, Ra as h, Za as ie, bo as oe, ho as se, ka as v, uo as y } from "/js/rules/regions.js";
import { et as it } from "/js/game/curves.js";
import { currentVisualMargin } from "/js/game/visual-margin.js";
import { a as n, w as o } from "/js/engine/canvas-pool.js";

var Hn = Vn;

var Oi = {
    cerca: 100,
    lejos: 290
  };

function ki(e) {
  return {
    cerca: Oi.cerca + e.nitido - y.niebla.nitido,
    lejos: Oi.lejos + e.silueta - y.niebla.silueta
  }
}

var Ai = 4;

var ji = -99999;

var Mi = se.farScale * oe.depth / (se.nearScale - se.farScale);

var Ni = (e, t) => `#version 300 es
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

/** Soft gap around a trainer standing at \`pies\` (screen): its height (68 px) grows with depth. */
float hueco(vec2 p, vec2 pies) {
  float k = escalaEn(pies.y);
  vec2 d = (p - pies + vec2(0.0, 34.0 * k)) / (vec2(30.0, 50.0) * k);
  return smoothstep(0.6, 1.0, length(d));
}

void main() {
  vec2 p = vUV * PANTALLA;
  // the floor behind the pixel (above the back, the back edge)
  float s = escalaEn(p.y);
  vec2 suelo = vec2(uCamX + (p.x - PANTALLA.x * 0.5) / s, CERCA_ESC * Z0 / s - Z0);
  float lejos = length(suelo - uOjo);
  // the own body stays clear from feet to head (the floor behind the head is already far)
  float sOjo = CERCA_ESC * Z0 / (Z0 + clamp(uOjo.y, 0.0, FONDO));
  vec2 pies = vec2(PANTALLA.x * 0.5 + (uOjo.x - uCamX) * sOjo, HORIZONTE + (PISO_ABAJO - HORIZONTE) * (sOjo - LEJOS_ESC) / (CERCA_ESC - LEJOS_ESC));
  vec2 dc = (p - pies) / sOjo;
  float cuerpo = length(vec2(dc.x, max(0.0, -dc.y - ALTO_DEL_CUERPO) + max(0.0, dc.y)));
  float d = min(lejos, cuerpo);
  // the air itself: thicker towards the back and the stands even if the own one is near (the haze has height)
  float fondo = clamp((PISO_ABAJO - p.y) / (PISO_ABAJO - HORIZONTE + 40.0), 0.0, 1.0);
  float den = max(smoothstep(DESDE, HASTA, d), AIRE * fondo * fondo * smoothstep(DESDE * 0.4, DESDE, d));

  // the gas: the noise (r) with its domain warped by another (g), drifting sideways and upwards
  vec2 q = p / PANTALLA * vec2(1.6, 0.9);
  vec2 tuerce = texture(uTexture, q * 0.7 + vec2(uTime * 0.012, -uTime * 0.008)).rg - 0.5;
  float gas = texture(uTexture, q + tuerce * 0.5 + vec2(-uTime * 0.01, uTime * 0.006)).r * 0.65
    + texture(uTexture, q * 2.3 - tuerce * 0.4 + vec2(uTime * 0.02, uTime * 0.012)).r * 0.35;

  // over the stands it keeps rising and thins out, with a frayed top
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

var Fi = 1e4;

var Ii = .5;

var Li = {
    tinte: 1841700,
    alpha: .62
  };

var R = {
    cantidad: 4,
    alfaMin: .25,
    alfaMax: .5,
    cuadro: .45,
    desvaneceDesde: 110,
    invisibleA: 45,
    altura: 16
  };

var Ri = class {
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
      }), this.fitToCanvas(), this.capa.addChild(this.malla), this.capa.filters = [new Hn({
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
    // Over the visual margin of the canvas too (canvas-scale.js): the quad grows by the margin, with its UVs past 0..1
    // so the shader keeps the same screen coordinates; redone when the margin changes
    fitToCanvas() {
      let m = currentVisualMargin();
      if (this.fitMargin && this.fitMargin.x === m.x && this.fitMargin.y === m.y) return;
      this.fitMargin = { x: m.x, y: m.y };
      let i = g.width, a = g.height, x0 = -m.x, y0 = -m.y, x1 = i + m.x, y1 = a + m.y, geo = this.malla.geometry;
      geo.positions = new Float32Array([x0, y0, x1, y0, x1, y1, x0, y1]);
      geo.uvs = new Float32Array([x0 / i, y0 / a, x1 / i, y0 / a, x1 / i, y1 / a, x0 / i, y1 / a]);
    }
    // It opens around your fighter (r) or, with two players on this PC (shared), in the middle of the camera: nobody goes first
    update(e, t, n, r, shared) {
      this.fitToCanvas();
      this.tiempo = (this.tiempo + t) % 3600, shared ? this.ojo = {
        x: e,
        z: this.mapa.depth / 2
      } : r && Math.abs(r.x) <= this.mapa.halfWidth && r.z >= 0 && r.z <= this.mapa.depth && (this.ojo = r.pos), this.bruma.avanzar(t, this.ojo, e, this.entrenadoresALaVista()), this.dibujarSiluetas(n);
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

export { Ri };
