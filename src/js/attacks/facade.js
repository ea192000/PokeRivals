import { prFachadaPoder as e, prFachadaActiva as t, prFacade as n, ni as r } from "/js/rules/regions.js";
import { ja as i, Xi as a, Vi as o } from "/js/rules/regions.js";
import { c as s, gt as c, l, n as u, o as d, vt as f } from "/js/game/curves.js";
import { t as p, u as m } from "/js/game/textures.js";
import { n as h, t as g, zoneScale } from "/js/effects/range.js";
import { r as _ } from "/js/game/indicator-shapes.js";
import { i as v, n as y, r as b } from "/js/game/shader-mesh.js";
import { t as x } from "/js/effects/body-slam-art.js";
import { i as S, t as C } from "/js/rules/facade-rule.js";
var w = `
vec3 normalRamp(float h, float furia) {
  vec3 c = mix(vec3(0.62, 0.42, 0.14), vec3(0.98, 0.78, 0.36), smoothstep(0.1, 0.45, h));
  c = mix(c, vec3(1.0, 0.93, 0.74), smoothstep(0.45, 0.8, h));
  c = mix(c, vec3(1.0, 0.99, 0.95), smoothstep(0.82, 1.0, h));
  vec3 f = mix(vec3(0.62, 0.12, 0.04), vec3(1.0, 0.42, 0.12), smoothstep(0.15, 0.6, h));
  f = mix(f, vec3(1.0, 0.86, 0.5), smoothstep(0.65, 1.0, h));
  return mix(c, f, furia * 0.55);
}
`,
  T = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uPower;
uniform float uFuria;
uniform float uAlpha;
uniform vec4 uColor;

${m}
${w}

void main() {
  // x adelante del salto, y de costado (−1..1)
  vec2 p = vUV;
  float t = uTime;
  float n = noise(p * vec2(2.5, 3.0) + vec2(-t * 6.0, uSeed)) * 0.6 + noise(p * vec2(6.0, 7.0) + vec2(-t * 9.0, uSeed * 1.7)) * 0.4;
  // la proa: una masa de luz curvada (abierta hacia atrás), densa adelante y que se diluye para atrás, comida por
  // ruido: no una lámina pareja ni un arco fino (R1, R3)
  float curva = 0.5 * p.y * p.y;
  float lam = p.x + curva - 0.3;
  float grosor = (0.5 + 0.18 * uFuria) * (1.0 - 0.45 * abs(p.y));
  float dist = lam + (n - 0.5) * 0.4;
  float adelante = 1.0 - smoothstep(0.0, grosor * 0.3, max(dist, 0.0));
  float detras = 1.0 - smoothstep(0.0, grosor, max(-dist, 0.0));
  float lamina = adelante * detras;
  float come = noise(p * vec2(4.5, 5.5) + vec2(-t * 7.0, uSeed * 2.3));
  lamina *= smoothstep(0.2, 0.6, come * 0.75 + lamina * 0.45);
  lamina *= 1.0 - smoothstep(0.6, 1.0, abs(p.y));
  // hebras de aire que se van para atrás desde la lámina
  float hebra = smoothstep(0.5, 0.85, noise(vec2(p.y * 7.0 + uSeed, (p.x + curva) * 1.6 + t * 12.0)));
  float atras = smoothstep(0.35, -0.6, lam) * smoothstep(-1.6, -0.3, lam) * (1.0 - smoothstep(0.55, 0.95, abs(p.y)));
  float aire = hebra * atras * 0.7;
  // vetas de furia: cuando pega doble, la lámina se raja en vetas rojas
  float veta = smoothstep(0.62, 0.8, noise(vec2(p.y * 9.0 - t * 2.0, lam * 4.0 + uSeed))) * lamina * uFuria;
  // oro y crema; el blanco solo en el núcleo más denso (R18)
  float h = 0.26 + 0.48 * lamina + 0.2 * n;
  vec3 col = normalRamp(clamp(h, 0.0, 1.0), uFuria);
  col = mix(col, vec3(0.86, 0.16, 0.06), clamp(veta, 0.0, 0.7));
  col = mix(col, vec3(1.0, 0.97, 0.88), smoothstep(0.85, 1.0, lamina) * n * 0.35);
  float halo = (1.0 - smoothstep(0.0, 0.6, abs(lam))) * 0.18 * (0.6 + 0.4 * n) * (1.0 - smoothstep(0.55, 0.95, abs(p.y)));
  float a = clamp(max(lamina * 0.86, max(aire, halo)), 0.0, 1.0) * uPower * uAlpha;
  float edge = 1.0 - smoothstep(0.85, 1.0, max(abs(p.x + 0.5) / 1.5, abs(p.y)));
  a *= edge;
  finalColor = vec4(col * a, a) * uColor;
}
`,
  E = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uK;
uniform float uFuria;
uniform float uPiso;
uniform float uAlpha;
uniform vec4 uColor;

${m}
${w}

void main() {
  // uv: x de costado (−1..1 = el radio), y vertical: 0 el piso, negativo hacia arriba (en radios de x)
  vec2 p = vUV;
  float k = clamp(uK, 0.0, 1.0);
  float t = uTime;
  // en el piso: elipse achatada; arriba: el domo que sube en el centro
  vec2 piso = vec2(p.x, p.y / max(uPiso, 0.05));
  float r = length(piso);
  float ang = atan(piso.y, piso.x);
  float n = noise(vec2(ang * 3.0 + uSeed, r * 4.0 - t * 4.0)) * 0.6 + noise(vec2(ang * 7.0, r * 8.0 + t * 3.0)) * 0.4;
  float ek = 1.0 - pow(1.0 - k, 2.6);
  // la masa que se abre a ras del piso hasta el radio
  float fr = 0.25 + 0.75 * ek;
  float masa = (1.0 - smoothstep(fr - 0.38, fr + 0.06, r + (n - 0.5) * 0.25)) * smoothstep(fr - 0.75, fr - 0.3, r);
  masa *= pow(1.0 - k, 1.0);
  // el domo del centro: sube un poco y se apaga rápido
  float alto = 0.35 + 0.35 * uFuria;
  float domo = (1.0 - smoothstep(0.0, 0.42, length(vec2(p.x * 1.2, (p.y + alto * 0.45 * ek) / alto)) + (n - 0.5) * 0.25)) * pow(1.0 - k, 1.6);
  float core = (1.0 - smoothstep(0.0, 0.3, length(vec2(p.x, p.y * 1.6)) + (n - 0.5) * 0.1)) * pow(1.0 - k, 2.6);
  float veta = smoothstep(0.66, 0.84, noise(vec2(ang * 5.0 - uSeed, r * 5.0))) * masa * uFuria;
  float v = clamp(masa + domo, 0.0, 1.0);
  vec3 col = normalRamp(clamp(0.35 + 0.4 * v + 0.2 * n + 0.4 * core, 0.0, 1.0), uFuria);
  col = mix(col, vec3(0.86, 0.16, 0.06), clamp(veta, 0.0, 0.7));
  float a = clamp(masa * 0.85 + domo * 0.8 + core, 0.0, 1.0) * uAlpha;
  a *= 1.0 - smoothstep(0.92, 1.0, max(abs(p.x), max(-p.y / 0.95, p.y / (uPiso * 1.15))));
  finalColor = vec4(col * a, a) * uColor;
}
`,
  D = class extends y {
    constructor(e = Math.random() * 50) {
      super(v({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: T,
        name: `facade-front`,
        grupo: `fachadaFrenteUniforms`,
        uniforms: {
          uTime: b(0),
          uSeed: b(e),
          uPower: b(0),
          uFuria: b(0),
          uAlpha: b(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.power > 0 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radius,
        r = e.dirX * e.acorte,
        i = e.dirY * e.acorte,
        a = e.dirX < 0 ? -1 : 1,
        o = -e.dirY * a,
        s = e.dirX * a,
        c = (t, a) => [e.x + (r * t + o * a) * n, e.y + (i * t + s * a) * n];
      this.geometry.positions = new Float32Array([...c(-2, -1), ...c(1, -1), ...c(1, 1), ...c(-2, 1)]), this.geometry.uvs = new Float32Array([-2, -1, 1, -1, 1, 1, -2, 1]), this.u.uTime = e.time, this.u.uPower = e.power, this.u.uFuria = e.furia, this.u.uAlpha = e.alpha
    }
  },
  O = class extends y {
    constructor(e = Math.random() * 50) {
      super(v({
        positions: new Float32Array(8),
        uvs: new Float32Array(8)
      }), {
        fragment: E,
        name: `facade-stamp`,
        grupo: `fachadaEstampidoUniforms`,
        uniforms: {
          uTime: b(0),
          uSeed: b(e),
          uK: b(0),
          uFuria: b(0),
          uPiso: b(.4),
          uAlpha: b(1)
        }
      })
    }
    draw(e) {
      let t = e.alpha > 0 && e.k < 1 && e.radius > 0;
      if (this.mesh.visible = t, !t) return;
      let n = e.radius,
        r = .95,
        i = e.piso * 1.15;
      this.geometry.positions = new Float32Array([e.x - n, e.y - r * n, e.x + n, e.y - r * n, e.x + n, e.y + i * n, e.x - n, e.y + i * n]), this.geometry.uvs = new Float32Array([-1, -.95, 1, -.95, 1, i, -1, i]), this.u.uTime = e.time, this.u.uK = e.k, this.u.uFuria = e.furia, this.u.uPiso = e.piso, this.u.uAlpha = e.alpha
    }
  },
  k = {
    estampido: .5,
    doble: 1.35,
    frente: .55,
    markOff: .3,
    furia: 40,
    sparks: 26
  },
  A = {
    oro: 16765034,
    crema: 16181970,
    blanco: 16775920,
    rojo: 14235162,
    naranja: 16742954,
    polvo: 14271392,
    polvoOscuro: 12098680
  };

function j(e) {
  return e.isBurned ? 16738858 : e.isPoisoned ? 11553496 : 16769354
}
var M = class {
  ctx;
  regla;
  caster;
  destino;
  doble;
  estado;
  mark = new x;
  frente = new D;
  estampido = new O;
  soltarOyente;
  time = 0;
  slamAt = -1;
  acc = 0;
  dirPantalla = {
    x: 1,
    y: 0,
    acorte: 1
  };
  constructor(e, n) {
    this.ctx = e, this.regla = n, this.caster = n.caster, this.destino = n.destino, this.doble = t(n.caster), this.estado = j(n.caster), e.fx.floor.addChild(this.mark.mesh), (n.caster.container.parent ?? e.fx.world).addChild(this.frente.mesh), e.fx.world.addChild(this.estampido.mesh), this.caster.flashTint(this.doble ? 16756864 : 16773320, r.aviso + r.salto), this.soltarOyente = f(e).escuchar(e => {
      e.tipo === `fase` && e.proceso === n.id && e.nombre === `aplaston` && this.alCaer()
    }), this.medirDireccion()
  }
  update(e) {
    if (this.caster.isRetired) return !0;
    let t = this.regla;
    this.time += e, t.fase === `aviso` ? this.dibujarAviso() : t.fase === `salto` ? this.dibujarSalto(e) : this.frente.hide(), t.fase === `fin` ? this.caster.setSquash(1, 1) : t.fase !== `aviso` && t.fase !== `salto` && this.recuperarCuerpo(), this.drawMark();
    let n = this.drawEstampido(),
      r = t.fase === `fin` && !n;
    return r && this.soltarOyente(), r
  }
  destroy() {
    this.soltarOyente(), this.caster.isRetired || this.caster.setSquash(1, 1), this.mark.destroy(), this.frente.destroy(), this.estampido.destroy()
  }
  medirDireccion() {
    let e = this.ctx.fx.camX,
      t = i(this.regla.origin.x, this.regla.origin.z, e),
      n = i(this.destino.x, this.destino.z, e),
      r = n.sx - t.sx,
      a = n.sy - t.sy,
      o = Math.hypot(r, a),
      s = Math.hypot(this.destino.x - this.regla.origin.x, this.destino.z - this.regla.origin.z) * t.scale;
    o < .001 || (this.dirPantalla = {
      x: r / o,
      y: a / o,
      acorte: Math.max(.42, Math.min(1, o / Math.max(.001, s)))
    })
  }
  dibujarAviso() {
    let e = d(l(this.regla.t, 0, r.aviso));
    this.caster.setSquash(1 - .16 * e, 1 + .1 * e), this.dibujarFrente(.35 * e)
  }
  dibujarSalto(e) {
    let t = l(this.regla.t, 0, r.salto);
    if (t < r.cima) {
      let e = t / r.cima;
      this.caster.setSquash(s(1.14, 1.04, e), s(.9, .98, e))
    } else {
      let e = u((t - r.cima) / (1 - r.cima));
      this.caster.setSquash(s(1, .9, e), s(1, 1.14, e))
    }
    this.caster.reproject(), this.dibujarFrente(.6 + .4 * Math.min(1, t * 2.5)), this.doble && this.emitFuria(e)
  }
  dibujarFrente(e) {
    let t = this.caster.spriteScreenCenter,
      n = this.caster.feetScreenPoint,
      r = Math.max(1e-6, this.caster.depthScale),
      i = Math.max(10 * r, (n.y - t.y) * 2),
      a = k.frente * i * (this.doble ? k.doble : 1),
      o = this.dirPantalla,
      s = i * .42 * o.acorte;
    this.frente.draw({
      x: t.x + o.x * s,
      y: t.y + o.y * s * .6,
      radius: a,
      dirX: o.x,
      dirY: o.y,
      acorte: o.acorte,
      power: e,
      furia: +!!this.doble,
      time: this.time,
      alpha: 1
    }), this.frente.mesh.zIndex = this.caster.container.zIndex + (o.y >= 0 ? .003 : -.003)
  }
  alCaer() {
    this.slamAt = this.time, this.caster.reproject();
    let e = this.caster.depthScale;
    this.ctx.fx.shake(this.doble ? 10 : 6, this.doble ? .2 : .14), this.ctx.fx.flash(A.blanco, this.doble ? .12 : .07, .05), this.emitEstampido(e)
  }
  recuperarCuerpo() {
    if (this.slamAt < 0) return;
    let e = l(this.time - this.slamAt, 0, .28),
      t = Math.sin(e * Math.PI * 2.2) * (1 - e) * .18;
    this.caster.setSquash(s(.66, 1, e) + t, s(1.3, 1, e) - t * .6)
  }
  floorEllipse(e) {
    let t = this.ctx.fx.camX,
      n = i(this.destino.x, this.destino.z, t),
      r = i(this.destino.x, this.destino.z - e, t),
      a = i(this.destino.x, this.destino.z + e, t);
    return {
      cx: n.sx,
      cy: (r.sy + a.sy) / 2,
      rx: e * n.scale,
      ry: Math.max(.5, (r.sy - a.sy) / 2)
    }
  }
  drawMark() {
    let {
      fase: e,
      t
    } = this.regla;
    if (e === `aviso` && t < r.aviso * .3) {
      this.mark.hide();
      return
    }
    let n = this.floorEllipse(r.radio * this.regla.zone),
      i = 0,
      a = 0,
      o = 1;
    e === `aviso` ? o = l(t, r.aviso * .3, r.aviso) : e === `salto` ? i = u(l(t, 0, r.salto)) : this.slamAt >= 0 && (i = 1, a = l(this.time - this.slamAt, 0, k.markOff), o = 1 - a), o <= 0 ? this.mark.hide() : this.mark.draw({
      ...n,
      time: this.time,
      fall: i,
      burst: a,
      alpha: o
    })
  }
  drawEstampido() {
    if (this.slamAt < 0) return !1;
    let e = (this.time - this.slamAt) / k.estampido,
      t = this.floorEllipse(r.radio * this.regla.zone);
    return this.estampido.draw({
      x: t.cx,
      y: t.cy,
      radius: t.rx,
      piso: t.ry / t.rx,
      k: e,
      furia: +!!this.doble,
      time: this.time,
      alpha: 1
    }), this.estampido.mesh.zIndex = 1e6, e < 1
  }
  emitFuria(e) {
    let t = p(),
      n = this.caster.depthScale,
      r = this.caster.spriteScreenCenter;
    for (this.acc += e * k.furia; this.acc >= 1;) {
      --this.acc;
      let e = Math.random() * Math.PI * 2,
        i = 10 * n * (.6 + Math.random() * .8);
      this.ctx.fx.particles.spawn({
        texture: t.spark,
        x: r.x + Math.cos(e) * i,
        y: r.y + Math.sin(e) * i * .8,
        vx: -this.dirPantalla.x * 60 * n,
        vy: -(60 + Math.random() * 60) * n,
        drag: 2,
        life: .22 + Math.random() * .12,
        scaleFrom: .1 * n,
        scaleTo: .02,
        alphaFrom: .95,
        alphaTo: 0,
        tint: Math.random() < .5 ? this.estado : A.naranja,
        blend: `normal`,
        faceVelocity: !0,
        stretch: 2,
        depthScale: n
      })
    }
  }
  emitEstampido(e) {
    let t = p(),
      n = this.floorEllipse(r.radio * this.regla.zone * .8),
      i = k.sparks + (this.doble ? 14 : 0);
    for (let r = 0; r < i; r++) {
      let r = Math.random() * Math.PI * 2,
        i = (160 + Math.random() * 220) * e;
      this.ctx.fx.particles.spawn({
        texture: t.spark,
        x: n.cx,
        y: n.cy,
        vx: Math.cos(r) * i,
        vy: Math.sin(r) * i * (n.ry / n.rx) - (40 + Math.random() * 80) * e,
        gravity: 300 * e,
        drag: 2.4,
        life: .28 + Math.random() * .2,
        scaleFrom: .14 * e,
        scaleTo: .02,
        alphaFrom: 1,
        alphaTo: 0,
        tint: this.doble && Math.random() < .4 ? A.rojo : Math.random() < .5 ? A.oro : A.crema,
        blend: `normal`,
        faceVelocity: !0,
        stretch: 2.2,
        depthScale: e
      })
    }
    this.ctx.fx.smoke.burst(18, r => {
      let i = r / 18 * Math.PI * 2 + Math.random() * .3,
        a = Math.cos(i),
        o = Math.sin(i),
        s = (100 + Math.random() * 80) * e;
      return {
        texture: t.puff,
        x: n.cx + a * n.rx,
        y: n.cy + o * n.ry,
        vx: a * s,
        vy: o * s * (n.ry / n.rx) - (14 + Math.random() * 20) * e,
        drag: 3,
        life: .45 + Math.random() * .3,
        scaleFrom: .16 * e,
        scaleTo: .5 * e,
        alphaFrom: .55,
        alphaTo: 0,
        tint: Math.random() < .6 ? A.polvo : A.polvoOscuro,
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 3,
        depthScale: e
      }
    })
  }
};

function N(t, n, r, i, o) {
  let s = h(n.pos, i, a(n.direction)),
    l = {
      ...r,
      poder: e(r.poder, n)
    },
    u = new S(t, n, l, C(t, n, i, g(r), s));
  return o?.(u), c(t).add(u), !0
}
var P = {
  ...n,
  cast: (e, t, n, r) => N(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n,
      self: i
    }) => t <= g(e) + r.radio * zoneScale(i) * .6 + o(n)
  },
  cast: (e, t, n, r) => N(e, t, n, r, t => e.fx.add(new M(e, t))),
  indicator: {
    draw(e, {
      ctx: t,
      caster: n,
      move: i,
      cursor: a,
      toCursor: o
    }) {
      let s = g(i);
      e.rangeCircle(n.pos, s), e.target(C(t, n, a, s, o), o, r.radio * zoneScale(n), {
        gap: 0,
        fill: .22
      }), e.feetRing(n, o)
    },
    wouldHit: e => _(e, `melee`, C(e.ctx, e.caster, e.cursor, g(e.move), e.toCursor), r.radio * zoneScale(e.caster), !0)
  }
};
export {
  P as
  default
};