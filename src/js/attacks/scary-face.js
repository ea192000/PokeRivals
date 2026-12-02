import {
  a as e,
  w as t
} from "/js/engine/canvas-pool.js";
import {
  Bn as n,
  Xi as r,
  ja as i
} from "/js/rules/regions.js";
import {
  $ as a,
  gt as o,
  l as s,
  o as c,
  t as l
} from "/js/game/curves.js";
import {
  _ as u,
  c as d,
  d as f,
  g as p,
  p as m,
  t as h,
  u as g
} from "/js/game/textures.js";
import {
  l as _
} from "/js/game/indicator-shapes.js";
import {
  n as v
} from "/js/game/visual-random.js";
import {
  n as y
} from "/js/game/paralysis.js";
import {
  n as b
} from "/js/game/water-puddle.js";
import {
  t as x
} from "/js/rules/rule-visual.js";
import {
  t as S
} from "/js/rules/phase-rule.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  r as D,
  s as O,
  t as k
} from "/js/effects/scary-face-shared.js";
import {
  n as A,
  t as j
} from "/js/effects/slow-down.js";
var M = `
${g}
${d}
const vec3 INK = vec3(0.035, 0.03, 0.04);
const vec3 SMOKE = vec3(0.16, 0.15, 0.17);
const vec3 EMBER = vec3(1.0, 0.36, 0.12);
const vec3 HOT = vec3(1.0, 0.93, 0.72);
`,
  N = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uGrow;    // 0..1 cuánto se levantó
uniform float uAlpha;
uniform float uFade;    // 0..1 se deshace (sube y se abre en jirones)
uniform vec4 uHead;     // cabeza: centro (xy) y radios (zw) en uv del quad
uniform vec4 uEyes;     // ojo A (xy) y ojo B (zw) en uv del quad
uniform vec2 uEyeSize;  // medio ancho y medio alto de un ojo abierto (uv)
uniform vec2 uEyeVis;   // visibilidad de cada ojo
uniform float uEyeOpen; // 0..1
uniform float uEyeTilt; // inclinación del ceño (rad), espejada en el otro ojo
uniform vec4 uColor;

${M}

float eye(vec2 p, vec2 c, float tilt, float open) {
  vec2 q = (p - c) / uEyeSize;
  float cs = cos(tilt);
  float sn = sin(tilt);
  q = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);
  // ranura: ancha y bajita (se lee como ceño); cerrada es una raya de luz
  float d = length(q / vec2(1.0, open * 0.92 + 0.08));
  return d;
}

void main() {
  vec2 uv = vUV; // x -1..1, y -1 arriba .. 1 abajo
  float t = uTime;
  // el humo sube: el dominio corre hacia arriba y se deforma
  vec2 w = vec2(fbm(uv * 1.7 + vec2(uSeed, t * 0.5)), fbm(uv * 1.9 + vec2(-uSeed, t * 0.42 + 3.0))) - 0.5;
  vec2 q = uv + w * (0.22 + 0.3 * uFade);
  float n = fbm(q * 2.4 + vec2(0.0, t * 0.9));
  float n2 = fbm(q * 5.1 - vec2(t * 0.3, t * 1.4));
  // cabeza: un óvalo grande (más ancho arriba, la frente) que crece desde el cuerpo
  float grow = uGrow;
  vec2 hc = vec2(uHead.x, mix(1.0, uHead.y, grow));
  vec2 hr = uHead.zw * (0.45 + 0.55 * grow);
  vec2 hq = (q - hc) / hr;
  hq.x *= 1.0 + 0.18 * clamp(hq.y, 0.0, 1.0);
  float head = length(hq);
  // cuello de humo: sale del cuerpo del lanzador (abajo al centro) y se abre hacia la cabeza
  float neckW = mix(0.3, 0.75, smoothstep(1.0, hc.y, q.y)) * uHead.z;
  float neck = abs(q.x - uHead.x * smoothstep(1.0, hc.y, q.y)) / max(neckW, 0.05) + step(q.y, hc.y) * 2.0;
  float shape = min(head, neck);
  // borde comido por el ruido, nunca un óvalo limpio; al deshacerse los jirones crecen
  float edge = shape + (n - 0.5) * 0.55 + (n2 - 0.5) * 0.22 + uFade * (0.5 + n * 0.8);
  float body = 1.0 - smoothstep(0.72, 1.06, edge);
  // nada llega al borde del quad (ni abajo, donde el cuello se funde con el cuerpo)
  body *= (1.0 - smoothstep(0.8, 0.98, abs(uv.x))) * (1.0 - smoothstep(0.7, 0.97, uv.y)) * (1.0 - smoothstep(0.85, 0.98, -uv.y));
  // el cuello es humo más ralo que la cabeza
  float isHead = 1.0 - smoothstep(0.9, 1.3, head + (n - 0.5) * 0.4);
  // humo: núcleo casi negro, volutas grises que se mueven adentro
  float wisps = smoothstep(0.45, 0.85, fbm(q * 3.2 + vec2(t * 0.2, t * 0.8)));
  vec3 col = mix(INK, SMOKE, wisps * 0.55 + (1.0 - body) * 0.25);
  // la luz de los ojos tiñe el humo de alrededor
  float dA = eye(uv, uEyes.xy, uEyeTilt, uEyeOpen);
  float dB = eye(uv, uEyes.zw, -uEyeTilt, uEyeOpen);
  float glowA = exp(-pow(max(dA - 1.0, 0.0) * 0.45, 2.0)) * uEyeVis.x;
  float glowB = exp(-pow(max(dB - 1.0, 0.0) * 0.45, 2.0)) * uEyeVis.y;
  float tint = clamp(glowA + glowB, 0.0, 1.0) * body;
  col = mix(col, EMBER * 0.35, tint * 0.6);
  float a = body * (0.88 - 0.25 * uFade) * (0.75 + 0.25 * n) * mix(0.5, 1.0, isHead);
  vec3 pc = col * a;
  // los ojos: núcleo blanco caliente, cuerpo naranja, halo rojo que se suma (alfa 0)
  float flick = 0.88 + 0.12 * sin(t * 37.0 + uSeed) * sin(t * 23.0);
  // el ojo: núcleo blanco chico, cuerpo naranja hasta el borde de la ranura, halo rojo afuera
  float coreA = (1.0 - smoothstep(0.15, 0.6, dA)) * uEyeVis.x;
  float coreB = (1.0 - smoothstep(0.15, 0.6, dB)) * uEyeVis.y;
  float bodyA = (1.0 - smoothstep(0.6, 1.05, dA)) * uEyeVis.x;
  float bodyB = (1.0 - smoothstep(0.6, 1.05, dB)) * uEyeVis.y;
  float core = max(coreA, coreB) * uEyeOpen;
  float lid = max(bodyA, bodyB) * uEyeOpen;
  float halo = (exp(-pow(dA / 2.2, 2.0)) * uEyeVis.x + exp(-pow(dB / 2.2, 2.0)) * uEyeVis.y) * uEyeOpen;
  vec3 add = HOT * core * 1.3 + mix(EMBER, HOT, 0.35) * lid * 0.9 + EMBER * vec3(1.0, 0.6, 0.55) * halo * 0.55;
  pc += add * flick * (1.0 - uFade * 0.8);
  a = max(a, max(core, lid * 0.6) * 0.9);
  float k = uAlpha;
  finalColor = vec4(pc * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  P = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n) {
      this.geometry = new u({
        positions: new Float32Array(8),
        uvs: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3])
      }), this.shader = e.from({
        gl: {
          vertex: f,
          fragment: N,
          name: `scary-face-shade`
        },
        resources: {
          shadeUniforms: {
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uGrow: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 0,
              type: `f32`
            },
            uFade: {
              value: 0,
              type: `f32`
            },
            uHead: {
              value: new Float32Array([0, -.4, .8, .5]),
              type: `vec4<f32>`
            },
            uEyes: {
              value: new Float32Array([-.3, -.2, .3, -.2]),
              type: `vec4<f32>`
            },
            uEyeSize: {
              value: new Float32Array([.25, .05]),
              type: `vec2<f32>`
            },
            uEyeVis: {
              value: new Float32Array([1, 1]),
              type: `vec2<f32>`
            },
            uEyeOpen: {
              value: 0,
              type: `f32`
            },
            uEyeTilt: {
              value: .3,
              type: `f32`
            },
            uColor: {
              value: new Float32Array([1, 1, 1, 1]),
              type: `vec4<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.shadeUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      }), this.mesh.visible = !1
    }
    draw(e) {
      this.geometry.positions.set([e.cx - e.hw, e.cy - e.hh, e.cx + e.hw, e.cy - e.hh, e.cx + e.hw, e.cy + e.hh, e.cx - e.hw, e.cy + e.hh]), this.geometry.getBuffer(`aPosition`).update();
      let t = this.u;
      t.uTime = e.time, t.uGrow = e.grow, t.uAlpha = e.alpha, t.uFade = e.fade;
      let n = t.uHead;
      n[0] = (e.head.x - e.cx) / e.hw, n[1] = (e.head.y - e.cy) / e.hh, n[2] = e.head.rx / e.hw, n[3] = e.head.ry / e.hh;
      let r = t.uEyeSize;
      r[0] = e.eyeSize.w / e.hw, r[1] = e.eyeSize.h / e.hh;
      let i = t.uEyes;
      i[0] = (e.eyeA.x - e.cx) / e.hw, i[1] = (e.eyeA.y - e.cy) / e.hh, i[2] = (e.eyeB.x - e.cx) / e.hw, i[3] = (e.eyeB.y - e.cy) / e.hh;
      let a = t.uEyeVis;
      a[0] = e.eyeA.vis, a[1] = e.eyeB.vis, t.uEyeOpen = e.eyeOpen, t.uEyeTilt = e.tilt, this.mesh.visible = e.alpha > .002
    }
    destroy() {
      this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  F = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uGrid;   // medio lado de la grilla (mundo)
uniform float uR;      // radio del cono
uniform vec2 uDir;     // hacia dónde (mundo, unitario)
uniform float uHalf;   // medio ángulo
uniform float uTime;
uniform float uSeed;
uniform float uWarn;   // 0..1: la sombra que se arrastra en la carga
uniform float uFront;  // distancia del frente (mundo); 0 antes de salir
uniform float uDark;   // 0..1: penumbra detrás del frente
uniform float uAlpha;
uniform vec4 uColor;

${M}

void main() {
  vec2 wp = vUV * uGrid;
  float d = length(wp);
  vec2 nd = d > 1e-4 ? wp / d : uDir;
  float ang = acos(clamp(dot(nd, uDir), -1.0, 1.0));
  float side = atan(nd.x * uDir.y - nd.y * uDir.x, dot(nd, uDir));
  float n = fbm(vec2(side * 3.0 + uSeed, d * 0.05 - uTime * 0.6));
  float n2 = fbm(vec2(side * 7.0 - uSeed, d * 0.11 - uTime * 1.6));
  // cono con bordes comidos (zarpas de humo que se estiran hacia afuera)
  float claw = (n - 0.5) * 0.5 + (n2 - 0.5) * 0.25;
  float inAng = 1.0 - smoothstep(uHalf - 0.12, uHalf + 0.05, ang + claw * 0.35);
  float inRad = 1.0 - smoothstep(uR * 0.82, uR * 1.03, d + claw * 22.0);
  float cone = inAng * inRad;
  // carga: la sombra se arrastra desde los pies
  float crawl = cone * (1.0 - smoothstep(uR * uWarn * 0.75, uR * uWarn + 6.0, d + claw * 18.0)) * smoothstep(0.0, 0.15, uWarn);
  // el frente: banda oscura y gruesa con un filo de brasa adelante
  float fd = d - uFront + claw * 14.0;
  float front = exp(-pow(fd / 13.0, 2.0)) * step(0.5, uFront) * cone;
  float ember = exp(-pow((fd - 9.0) / 4.0, 2.0)) * step(0.5, uFront) * cone * smoothstep(0.4, 0.7, n2);
  // penumbra detrás del frente
  float behind = cone * (1.0 - smoothstep(uFront - 4.0, uFront + 8.0, d)) * uDark;
  float dens = clamp(crawl * 0.38 + front * 0.62 + behind * 0.4, 0.0, 0.8) * (0.7 + 0.3 * n);
  vec3 pc = INK * dens;
  float a = dens;
  pc += EMBER * ember * 0.4;
  float k = uAlpha;
  finalColor = vec4(pc * k, clamp(a, 0.0, 1.0) * k) * uColor;
}
`,
  I = 26,
  L = class {
    mesh;
    geometry;
    shader;
    u;
    constructor(n) {
      let r = b({
        x: 0,
        z: 0
      }, 1, 0, I);
      this.geometry = new u({
        positions: r.positions,
        uvs: r.uvs,
        indices: r.indices
      }), this.shader = e.from({
        gl: {
          vertex: f,
          fragment: F,
          name: `scary-face-floor`
        },
        resources: {
          floorUniforms: {
            uGrid: {
              value: 1,
              type: `f32`
            },
            uR: {
              value: 90,
              type: `f32`
            },
            uDir: {
              value: new Float32Array([1, 0]),
              type: `vec2<f32>`
            },
            uHalf: {
              value: 1,
              type: `f32`
            },
            uTime: {
              value: 0,
              type: `f32`
            },
            uSeed: {
              value: n,
              type: `f32`
            },
            uWarn: {
              value: 0,
              type: `f32`
            },
            uFront: {
              value: 0,
              type: `f32`
            },
            uDark: {
              value: 0,
              type: `f32`
            },
            uAlpha: {
              value: 0,
              type: `f32`
            },
            uColor: {
              value: new Float32Array([1, 1, 1, 1]),
              type: `vec4<f32>`
            }
          }
        }
      }), this.u = this.shader.resources.floorUniforms.uniforms, this.mesh = new p({
        geometry: this.geometry,
        shader: this.shader,
        texture: t.WHITE
      })
    }
    draw(e, t) {
      let n = e.radius * 1.15,
        r = b(e.center, n, t, I);
      this.geometry.positions.set(r.positions), this.geometry.getBuffer(`aPosition`).update();
      let i = this.u;
      i.uGrid = n, i.uR = e.radius;
      let a = i.uDir;
      a[0] = e.dir.x, a[1] = e.dir.z, i.uHalf = e.half, i.uTime = e.time, i.uWarn = e.warn, i.uFront = e.front, i.uDark = e.dark, i.uAlpha = e.alpha, this.mesh.visible = e.alpha > .002
    }
    destroy() {
      this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy()
    }
  },
  R = {
    smoke: [1315350, 1907232, 2499370],
    ember: 16738858,
    flash: 1707016
  },
  z = {
    cabeza: 1.6,
    cabezaMin: 40,
    ancho: .92,
    ceno: .5,
    abreOjos: .08,
    seVa: .45,
    penumbra: .7,
    tiembla: .4,
    humoPorSegundo: 9,
    shake: 3
  },
  B = class extends x {
    origen;
    dir;
    radio;
    seed = Math.random() * 50;
    shade;
    floor;
    asustados = [];
    body = null;
    constructor(e, t) {
      super(e, t), this.origen = t.origen, this.dir = t.dir, this.radio = t.radio, this.shade = this.pieza(new P(this.seed)), this.floor = this.pieza(new L(this.seed)), e.fx.floor.addChild(this.floor.mesh), e.fx.behind.addChild(this.shade.mesh)
    }
    get t() {
      return this.time
    }
    alFase(e) {
      e.nombre === `destello` ? this.destello() : e.nombre === `asusta` && e.a && this.asusta(e.a, e.t)
    }
    dibujar(e) {
      return this.regla.fizzledAt >= 0 ? this.updateFizzled() : (this.drawShade(), this.drawFloor(), this.publishHaze(), this.updateScared(e), this.t >= T + z.seVa && this.asustados.every(e => this.t >= e.hasta || !e.r.isAlive))
    }
    destroy() {
      super.destroy(), this.ctx.fx.heat.set(this, null);
      for (let e of this.asustados) e.r.isAlive && e.r.setSquash(1)
    }
    drawShade() {
      let e = this.t,
        t = this.caster.depthScale,
        n = z,
        r = Math.min(1, c(e / k.carga) * .85 + (e >= k.carga ? .15 * c((e - k.carga) / .12) : 0)),
        i = s(e, k.carga + k.expansion, T + n.seVa),
        a = l(e / .08) * (1 - i * i);
      this.caster.isAlive && (this.body = y(this.caster));
      let o = this.body;
      if (!o) return;
      let u = o.y + o.hh * 1.05,
        d = Math.max(o.hh * n.cabeza, n.cabezaMin * t) * (1 + i * .15),
        f = d * n.ancho,
        p = this.screenAxes(),
        m = {
          x: o.x - p.dx * f * .3,
          y: o.y - o.hh - d * .4 - i * d * .35,
          rx: f,
          ry: d
        },
        h = m.y - d * 1.3,
        g = f * 1.45 + Math.abs(m.x - o.x),
        _ = (u - h) / 2,
        v = o.x,
        b = h + _,
        x = m.y + d * .04,
        S = f * .42,
        C = l((-this.dir.z + .6) / .75),
        w = {
          x: m.x + p.px * S + p.dx * f * .3,
          y: x,
          vis: C * (1 - .8 * Math.max(0, this.dir.x))
        },
        E = {
          x: m.x - p.px * S + p.dx * f * .3,
          y: x,
          vis: C * (1 - .8 * Math.max(0, -this.dir.x))
        },
        D = e < k.carga - n.abreOjos ? .12 * l((e - .08) / .08) : c((e - (k.carga - n.abreOjos)) / n.abreOjos);
      this.shade.draw({
        cx: v,
        cy: b,
        hw: g,
        hh: _,
        time: e,
        grow: r,
        alpha: a,
        fade: i,
        head: m,
        eyeSize: {
          w: f * .36,
          h: f * .1
        },
        eyeA: w,
        eyeB: E,
        eyeOpen: D * (1 - i),
        tilt: (w.x <= E.x ? 1 : -1) * n.ceno
      })
    }
    screenAxes() {
      let e = this.ctx.fx.camX,
        t = i(this.origen.x, this.origen.z, e),
        n = Math.abs(i(this.origen.x + 10, this.origen.z, e).sx - t.sx) / 10 || 1,
        r = i(this.origen.x + this.dir.x * 10, this.origen.z + this.dir.z * 10, e),
        a = i(this.origen.x - this.dir.z * 10, this.origen.z + this.dir.x * 10, e);
      return {
        dx: (r.sx - t.sx) / (10 * n),
        px: (a.sx - t.sx) / (10 * n)
      }
    }
    destello() {
      this.ctx.fx.shake(z.shake, .22), this.ctx.fx.flash(R.flash, .22, .2), this.caster.isAlive && this.smokeBurst(this.caster.bodyScreenPoint, this.caster.depthScale, 18)
    }
    asusta(e, t) {
      this.asustados.push({
        r: e,
        t,
        hasta: t + k.segundos,
        acc: 0
      }), this.smokeBurst(e.bodyScreenPoint, e.depthScale, 14)
    }
    drawFloor() {
      let e = this.t,
        t = e - k.carga,
        n = t > 0 ? E(Math.min(t, k.expansion), this.radio) : 0,
        r = t > 0 ? 1 - s(e, k.carga + k.expansion, k.carga + k.expansion + z.penumbra) : 0,
        i = t > k.expansion ? 1 - l((t - k.expansion) / .25) : 1,
        a = t <= 0 ? 1 : Math.max(r, i);
      this.floor.draw({
        center: this.origen,
        dir: this.dir,
        radius: this.radio,
        half: k.arco / 2,
        time: e,
        warn: c(e / k.carga) * (t > 0 ? 0 : 1),
        front: n * (t > k.expansion ? i : 1),
        dark: r,
        alpha: a
      }, this.ctx.fx.camX)
    }
    publishHaze() {
      let e = this.t - k.carga;
      if (e <= 0 || e > k.expansion + .15 || !this.caster.isAlive) {
        this.ctx.fx.heat.set(this, null);
        return
      }
      let t = E(Math.min(e, k.expansion), this.radio),
        n = this.caster.bodyScreenPoint,
        r = i(this.origen.x + this.dir.x * t, this.origen.z + this.dir.z * t, this.ctx.fx.camX),
        a = this.floor.mesh,
        o = a.toGlobal({
          x: n.x,
          y: n.y
        }),
        s = a.toGlobal({
          x: r.sx,
          y: r.sy - 12 * r.scale
        }),
        c = a.toGlobal({
          x: n.x + 100,
          y: n.y
        }),
        u = Math.hypot(c.x - o.x, c.y - o.y) / 100 || 1,
        d = t * Math.sin(k.arco / 2) * .6 * r.scale,
        f = 1 - l((e - k.expansion) / .15);
      this.ctx.fx.heat.set(this, {
        ax: o.x,
        ay: o.y,
        bx: s.x,
        by: s.y,
        ra: 10 * u,
        rb: Math.max(10, d) * u,
        strength: f * .6
      })
    }
    updateScared(e) {
      let t = h();
      for (let n of this.asustados) {
        let r = n.r;
        if (!r.isAlive) continue;
        let i = this.t - n.t;
        if (i < z.tiembla) {
          let e = Math.sin(i * 90) * .05 * (1 - i / z.tiembla);
          r.setSquash(1 + e, 1 - Math.abs(e) * .6)
        } else i - e < z.tiembla && r.setSquash(1);
        if (this.t >= n.hasta || r.stageOf(`velocidad`) >= 0) continue;
        n.acc += e * z.humoPorSegundo;
        let a = r.feetScreenPoint,
          o = r.depthScale;
        for (; n.acc >= 1;) --n.acc, this.ctx.fx.smoke.spawn({
          texture: t.puff,
          x: a.x + (Math.random() - .5) * 26 * o,
          y: a.y - Math.random() * 6 * o,
          vx: (Math.random() - .5) * 8 * o,
          vy: -(6 + Math.random() * 10) * o,
          drag: .8,
          life: .7 + Math.random() * .5,
          scaleFrom: .16 * o,
          scaleTo: .3 * o,
          alphaFrom: .45,
          alphaTo: 0,
          tint: v(R.smoke),
          blend: `normal`,
          depthScale: o
        })
      }
    }
    smokeBurst(e, t, n) {
      let r = h();
      for (let i = 0; i < n; i++) {
        let n = Math.random() * Math.PI * 2,
          i = (20 + Math.random() * 40) * t;
        this.ctx.fx.smoke.spawn({
          texture: r.puff,
          x: e.x + Math.cos(n) * 8 * t,
          y: e.y + Math.sin(n) * 8 * t,
          vx: Math.cos(n) * i,
          vy: Math.sin(n) * i * .6 - 12 * t,
          drag: 2.2,
          life: .5 + Math.random() * .4,
          scaleFrom: .14 * t,
          scaleTo: .34 * t,
          alphaFrom: .6,
          alphaTo: 0,
          tint: v(R.smoke),
          blend: `normal`,
          depthScale: t
        })
      }
      for (let n = 0; n < 4; n++) this.ctx.fx.particles.spawn({
        texture: r.spark,
        x: e.x + (Math.random() - .5) * 18 * t,
        y: e.y + (Math.random() - .5) * 14 * t,
        vx: (Math.random() - .5) * 30 * t,
        vy: -(10 + Math.random() * 20) * t,
        drag: 2,
        life: .25 + Math.random() * .15,
        scaleFrom: .08 * t,
        scaleTo: .02 * t,
        alphaFrom: .9,
        alphaTo: 0,
        tint: R.ember,
        blend: `add`,
        depthScale: t
      })
    }
    updateFizzled() {
      let e = (this.t - this.regla.fizzledAt) / .25;
      return this.ctx.fx.heat.set(this, null), this.shade.draw({
        cx: 0,
        cy: 0,
        hw: 1,
        hh: 1,
        time: this.t,
        grow: 0,
        alpha: 0,
        fade: 1,
        head: {
          x: 0,
          y: 0,
          rx: 1,
          ry: 1
        },
        eyeSize: {
          w: 1,
          h: 1
        },
        eyeA: {
          x: 0,
          y: 0,
          vis: 0
        },
        eyeB: {
          x: 0,
          y: 0,
          vis: 0
        },
        eyeOpen: 0,
        tilt: 0
      }), this.floor.draw({
        center: this.origen,
        dir: this.dir,
        radius: this.radio,
        half: k.arco / 2,
        time: this.t,
        warn: 0,
        front: 0,
        dark: 0,
        alpha: 0
      }, this.ctx.fx.camX), e < .05 && this.caster.isAlive && this.smokeBurst(this.caster.bodyScreenPoint, this.caster.depthScale, 10), e >= 1
    }
  },
  V = class extends S {
    origen;
    dir;
    radio;
    fase = `carga`;
    fizzledAt = -1;
    afectados = new Set;
    destelló = !1;
    constructor(e, t, n, i) {
      super(e, t, n), this.origen = t.pos, this.dir = m(t.pos, i, r(t.direction)), this.radio = n.radio ?? 90, t.lockControl(!0), t.faceTowardWorld(i), t.playOnce(`Charge`, `Emit`, `Idle`)
    }
    update(e) {
      this.t += e;
      let t = C(this.t);
      return this.fase = t, t === `carga` && this.fizzledAt < 0 && this.cortadoEnElAviso ? (this.fizzledAt = this.t, this.liberar(), !0) : (t !== `carga` && !this.destelló && this.destellar(), (t === `onda` || t !== `carga` && this.t - k.carga < k.expansion + e) && this.asustar(), this.t >= T && this.liberar(), this.t >= T)
    }
    destellar() {
      this.destelló = !0, this.caster.isAlive && this.caster.playOnce(`Attack`, `Strike`, `Idle`), this.emitirFase(`destello`, {
        en: this.origen
      })
    }
    asustar() {
      let e = Math.min(this.t - k.carga, k.expansion),
        t = E(e, this.radio);
      for (let e of a(this.ctx, this.caster)) e.isInvulnerable || this.afectados.has(e) || D(this.origen, this.dir, e.pos, e.estado, t) && (A(this.ctx, e, k.factor, k.segundos), this.afectados.add(e), this.emitirFase(`asusta`, {
        a: e,
        en: e.pos
      }))
    }
  };

function H(e, t, n, r, i) {
  let a = new V(e, t, n, r);
  return i?.(a), o(e).add(a), !0
}
var U = {
  ...n,
  cast: (e, t, n, r) => H(e, t, n, r),
  bot: {
    wants: (e, {
      d: t,
      player: n,
      acercamiento: r
    }) => {
      let i = e.radio ?? 90;
      return (r < 0 ? O(t, -r, i) : t <= i * .8) && n.stageOf(`velocidad`) > j(k.factor)
    }
  },
  cast: (e, t, n, r) => H(e, t, n, r, t => e.fx.add(new B(e, t))),
  indicator: {
    draw(e, {
      caster: t,
      move: n,
      toCursor: r
    }) {
      e.ring(t.pos, r, n.radio ?? 90, {
        gap: 0,
        fill: .22,
        sector: k.arco / 2
      })
    },
    wouldHit: e => _(e, k.contacto).some(t => w(e.caster.pos, e.toCursor, t.pos, e.move.radio ?? 90))
  }
};
export {
  U as
  default
};
