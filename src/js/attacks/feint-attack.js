import {
  G as e,
  uo as t
} from "/js/rules/regions.js";
import {
  Q as n,
  gt as r,
  o as i,
  t as a,
  vt as o
} from "/js/game/curves.js";
import {
  f as s,
  n as c,
  t as l,
  u
} from "/js/game/textures.js";
import {
  r as d,
  t as f
} from "/js/effects/aerial-ace-shared.js";
import {
  t as p
} from "/js/rules/aerial-ace-rule.js";
import {
  d as m
} from "/js/effects/charge-shared.js";
import {
  i as h,
  n as g,
  r as _,
  t as v
} from "/js/effects/oriented-piece.js";
var y = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSweep;
uniform float uUp;
uniform float uHit;

const vec3 INK = vec3(0.03, 0.03, 0.04);
const vec3 SMOKE = vec3(0.12, 0.12, 0.14);
const vec3 COLD = vec3(0.52, 0.56, 0.62);
const vec3 BONE = vec3(0.86, 0.87, 0.88);
${u}
${c}

void main() {
  vec2 q = vec2(vUV.x, vUV.y * uUp);
  float rho = length(q);
  float th = atan(q.y, q.x);
  if (th < -1.2) th += 6.28318;
  float thL = mix(-0.5, 3.6, uSweep);
  float u = (thL - th) / 2.4;
  if (u < -0.1 || u > 1.2) { finalColor = vec4(0.0); return; }
  float flow = fbm(vec2(th * 2.6 + uTime * 5.0, rho * 4.0 + uSeed));
  float grain = fbm(q * 5.0 + vec2(-uTime * 2.0, uSeed));
  // grueso atrás de la cabeza del azote y afinado en la cola; el borde se deshace en humo
  float w = mix(0.26, 0.05, smoothstep(0.0, 1.0, u)) * (0.75 + 0.5 * flow);
  float r0 = 1.0 + (flow - 0.5) * 0.12;
  float d = abs(rho - r0);
  float dens = smoothstep(w, w * 0.25, d) * smoothstep(-0.1, 0.06, u) * smoothstep(1.2, 0.55, u);
  dens *= smoothstep(0.25, 0.6, grain + 0.35);
  // el filo: un hilo de gris frío del lado de afuera, más vivo en la cabeza; hueso solo en la punta
  float rim = exp(-pow((rho - r0 - w * 0.55) / 0.03, 2.0)) * smoothstep(0.7, 0.0, u) * dens;
  float head = exp(-u * u * 60.0) * smoothstep(w, 0.0, d);
  vec3 col = mix(INK, SMOKE, grain * 0.8);
  col = mix(col, COLD, clamp(rim * 1.4, 0.0, 1.0));
  col = mix(col, BONE, clamp(head * 0.45 + uHit * rim * 0.4, 0.0, 1.0));
  float a = clamp(dens * 0.9, 0.0, 1.0);
  float border = 1.0 - smoothstep(1.3, 1.45, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * border * uAlpha;
}
`,
  b = class extends v {
    constructor() {
      super(y, `feint-attack-lash`, {
        uSweep: 0,
        uUp: 1,
        uHit: 0
      })
    }
  },
  x = {
    quad: 2.2,
    uv: 1.45,
    azote: f.tajo,
    fade: .24,
    shake: 5
  },
  S = [526346, 1447450, 2368811],
  C = class {
    ctx;
    regla;
    caster;
    azote = new b;
    pendientes = [];
    soltarOyente;
    time = 0;
    oculto = !1;
    golpe = null;
    constructor(e, t) {
      this.ctx = e, this.regla = t, this.caster = t.caster, (this.caster.container.parent ?? e.fx.world).addChild(this.azote.mesh), this.soltarOyente = o(e).escuchar(e => {
        e.tipo === `fase` && e.proceso === t.id && this.pendientes.push(e.nombre)
      })
    }
    update(e) {
      this.time += e;
      let t = this.regla;
      if (t.cancelada) return this.mostrar(), this.azote.hide(), this.soltarOyente(), !0;
      for (let e of this.pendientes.splice(0)) this.alFase(e);
      t.fase === `aviso` && this.sombraQueEspesa(e), (t.fase === `dash` || t.fase === `espera`) && this.estelaDeHumo(e), t.fase !== `dash` && t.fase !== `espera` && this.mostrar(), this.dibujarAzote(), t.terminada && this.soltarOyente();
      let n = !this.golpe || this.time - this.golpe.start >= x.azote + x.fade;
      return t.terminada && n
    }
    destroy() {
      this.soltarOyente(), this.mostrar(), this.azote.destroy()
    }
    alFase(e) {
      e === `dash` ? this.desaparece() : e === `tajo` && this.reaparece()
    }
    ocultar() {
      !this.oculto && this.caster.isAlive && (this.oculto = !0, this.caster.setHidden(!0))
    }
    mostrar() {
      this.oculto && (this.oculto = !1, this.caster.isRetired || this.caster.setHidden(!1))
    }
    desaparece() {
      this.soplo(this.caster.pos, 14, 1), this.ocultar()
    }
    reaparece() {
      this.mostrar();
      let e = this.regla;
      this.soplo(this.caster.pos, 10, .8);
      let t = e.conecto ? e.target : null;
      this.golpe = {
        en: e.cutPos,
        dir: e.cutDir,
        start: this.time,
        conecto: e.conecto,
        target: t
      }, t && this.oscurece(t)
    }
    dibujarAzote() {
      let e = this.golpe;
      if (!e) {
        this.azote.hide();
        return
      }
      let t = this.time - e.start,
        n = i(a(t / x.azote)),
        r = a((t - x.azote) / x.fade);
      if (r >= 1) {
        this.azote.hide();
        return
      }
      let o = e.target && e.target.isAlive ? e.target.pos : e.en,
        s = e.target ?? this.caster,
        c = _(o, g(s), this.ctx.fx.camX),
        l = m(o, e.dir, this.ctx.fx.camX),
        u = 14 * c.s * x.quad * (e.conecto ? 1 : .8);
      this.azote.dibujar({
        cx: c.x,
        cy: c.y,
        ax: l.x,
        ay: l.y,
        halfAlong: u * h(l.foreshorten, .55),
        halfAcross: u,
        uv: x.uv
      }, this.time, (1 - r) * (1 - r));
      let d = this.azote.uni;
      d.uSweep = n + .25 * r, d.uUp = l.x >= 0 ? -1 : 1, d.uHit = e.conecto ? Math.max(0, 1 - t / .2) : 0, this.azote.mesh.zIndex = Math.max(s.container.zIndex, -o.z) + .002
    }
    oscurece(e) {
      e.flashTint(3816004, .2), this.ctx.fx.shake(x.shake, .16);
      let t = _(e.pos, g(e), this.ctx.fx.camX),
        n = t.s,
        r = l();
      this.ctx.fx.particles.spawn({
        texture: r.glow,
        x: t.x,
        y: t.y,
        life: .3,
        scaleFrom: .6 * n,
        scaleTo: 1.6 * n,
        alphaFrom: .55,
        alphaTo: 0,
        tint: 0,
        depthScale: n
      }), this.ctx.fx.particles.burst(16, () => {
        let e = Math.random() * Math.PI * 2,
          i = (150 + Math.random() * 220) * n;
        return {
          texture: r.streak,
          x: t.x,
          y: t.y,
          vx: Math.cos(e) * i,
          vy: Math.sin(e) * i * .8,
          drag: 3.5,
          life: .2 + Math.random() * .12,
          scaleFrom: .32 * n,
          scaleTo: .06 * n,
          alphaFrom: .9,
          alphaTo: 0,
          tint: Math.random() < .6 ? 9080985 : 12896463,
          faceVelocity: !0,
          stretch: 2.4,
          depthScale: n
        }
      }), this.soplo(e.pos, 12, 1.1)
    }
    soplo(e, t, n) {
      let r = _(e, g(this.caster) * .8, this.ctx.fx.camX),
        i = r.s,
        a = l();
      this.ctx.fx.smoke.burst(t, e => {
        let o = e / t * Math.PI * 2 + Math.random() * .4,
          s = (60 + Math.random() * 90) * i * n;
        return {
          texture: a.puff,
          x: r.x + Math.cos(o) * 6 * i,
          y: r.y + Math.sin(o) * 4 * i,
          vx: Math.cos(o) * s,
          vy: Math.sin(o) * s * .5 - 30 * i,
          drag: 2.6,
          life: .45 + Math.random() * .3,
          scaleFrom: .2 * i * n,
          scaleTo: .6 * i * n,
          alphaFrom: .85,
          alphaTo: 0,
          tint: S[e % S.length],
          rotation: Math.random() * 6.28,
          rotationSpeed: (Math.random() - .5) * 2,
          depthScale: i
        }
      })
    }
    sombraQueEspesa(e) {
      if (!this.caster.isAlive || Math.random() > e * 40) return;
      let t = this.caster.feetScreenPoint,
        n = this.caster.depthScale;
      this.ctx.fx.smoke.spawn({
        texture: l().puff,
        x: t.x + (Math.random() - .5) * 22 * n,
        y: t.y - 2 * n,
        vx: 0,
        vy: -26 * n,
        drag: 1.5,
        life: .35,
        scaleFrom: .16 * n,
        scaleTo: .36 * n,
        alphaFrom: .8,
        alphaTo: 0,
        tint: S[0],
        rotation: Math.random() * 6.28,
        depthScale: n
      })
    }
    estelaDeHumo(e) {
      let t = _(this.caster.pos, g(this.caster) * .7, this.ctx.fx.camX),
        n = t.s,
        r = l(),
        i = m(this.caster.pos, this.regla.dir, this.ctx.fx.camX),
        a = Math.max(2, Math.round(e * 240));
      for (let e = 0; e < a; e++) this.ctx.fx.smoke.spawn({
        texture: r.puff,
        x: t.x + (Math.random() - .5) * 16 * n,
        y: t.y + (Math.random() - .5) * 18 * n,
        vx: -i.x * 40 * n,
        vy: -10 * n,
        drag: 2,
        life: .4 + Math.random() * .2,
        scaleFrom: .3 * n,
        scaleTo: .55 * n,
        alphaFrom: .9,
        alphaTo: 0,
        tint: S[e % S.length],
        rotation: Math.random() * 6.28,
        rotationSpeed: (Math.random() - .5) * 3,
        depthScale: n
      });
      this.ctx.fx.particles.spawn({
        texture: r.streak,
        x: t.x,
        y: t.y + (Math.random() - .5) * 14 * n,
        vx: -i.x * 260 * n,
        vy: -i.y * 260 * n,
        drag: 4,
        life: .16,
        scaleFrom: .4 * n,
        scaleTo: .1 * n,
        alphaFrom: .7,
        alphaTo: 0,
        tint: 10133674,
        faceVelocity: !0,
        stretch: 3,
        depthScale: n
      })
    }
  };

function w(e, t, n, i, a) {
  let o = new p(e, t, n, i);
  return a?.(o), r(e).add(o), !0
}
var T = {
  ...e,
  cast: (e, t, n, r) => w(e, t, n, r),
  bot: {
    wants: (e, {
      d: t
    }) => t <= s(e) * .9
  }
};

function E(e, t, r, i) {
  let a = n(e, t).map(e => ({
    id: e,
    pos: e.pos,
    estado: e.estado
  }));
  return d(t.pos, r, a, i)?.id ?? null
}
var D = {
  ...T,
  cast: (e, t, n, r) => w(e, t, n, r, t => e.fx.add(new C(e, t))),
  indicator: {
    draw(e, {
      ctx: n,
      caster: r,
      move: i,
      toCursor: a
    }) {
      let o = s(i);
      e.ring(r.pos, a, o, {
        gap: 0,
        fill: .16,
        sector: f.cono
      });
      let c = E(n, r, a, o);
      c && e.target(c.pos, a, t.bodyRadius * 1.3, {
        gap: 0,
        fill: .26
      })
    },
    wouldHit(e) {
      let t = E(e.ctx, e.caster, e.toCursor, s(e.move));
      return t !== null && (window.__PR_CLIMA?.estadoParaGolpe?.(t) ?? t.estado) === `suelo`
    }
  }
};
export {
  D as
  default
};
