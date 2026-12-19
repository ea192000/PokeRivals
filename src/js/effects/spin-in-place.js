// Spin in place and hit the area around (Brutal Swing and Rolling Kick), with the
// wind ribbons of Rapid Spin. `area` mode = black wind, `giro` = fighting red.
import {
  ja as proyectar
} from "/js/rules/regions.js";
import {
  Y as rivales,
  v as pegar,
  gt as lista,
  Gt as azar
} from "/js/game/curves.js";
import {
  t as texturas,
  n as ruidoA,
  u as ruidoB
} from "/js/game/textures.js";
import {
  n as alturaDe,
  t as Pieza
} from "/js/effects/oriented-piece.js";
import {
  alzar
} from "/js/rules/rules.js";

// Rapid Spin's ribbons (rapid-spin-*.js), with each attack's wind colors
function cintas(c) {
  return `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uSeed;
uniform float uAlpha;
uniform float uSpin;
uniform float uHalf;
uniform float uPower;

const vec3 AMBER = vec3(${c[0]});
const vec3 GOLD = vec3(${c[1]});
const vec3 HOT = vec3(${c[2]});
const vec3 WHITE = vec3(${c[3]});
${ruidoB}
${ruidoA}

void main() {
  vec2 p = vUV;
  float lado = smoothstep(-0.06, 0.06, p.y * uHalf);
  float rho = length(p);
  float th = atan(p.y, p.x);
  float anillo = smoothstep(0.22, 0.42, rho) * (1.0 - smoothstep(0.92, 1.05, rho));
  float brazo = fract(th * 3.0 / 6.28318 + uSpin - rho * 0.55 + uSeed);
  float n = fbm(vec2(th * 2.0 - uTime * 6.0, rho * 6.0 + uSeed));
  float d = (brazo - 0.5);
  float cinta = exp(-d * d / (0.006 + 0.004 * n));
  float cola = smoothstep(0.0, 0.5, fract(th * 3.0 / 6.28318 + uSpin * 0.97 + 0.3));
  float dens = cinta * anillo * (0.55 + 0.45 * cola) * uPower;
  float filo = exp(-d * d / 0.0006) * anillo * uPower;
  vec3 col = mix(AMBER, GOLD, smoothstep(0.1, 0.6, dens + 0.3 * n));
  col = mix(col, HOT, smoothstep(0.5, 0.9, dens));
  col = mix(col, WHITE, clamp(filo * 0.7, 0.0, 1.0));
  float a = clamp(dens * 1.25 + filo * 0.4, 0.0, 1.0) * lado * mix(1.0, 0.7, step(0.0, uHalf));
  float border = 1.0 - smoothstep(1.08, 1.18, max(abs(vUV.x), abs(vUV.y)));
  finalColor = vec4(col * a, a) * border * uAlpha;
}
`;
}

var VIENTO = {
    area: {
      shader: cintas([`0.04, 0.03, 0.06`, `0.14, 0.12, 0.18`, `0.28, 0.25, 0.33`, `0.48, 0.45, 0.55`]),
      humo: [1315860, 2631720],
      nombre: `giro-vil-viento`
    },
    // Rolling Kick: fighting red (the same as the fighting punches, superpower-art.js)
    giro: {
      shader: cintas([`0.50, 0.08, 0.04`, `0.88, 0.25, 0.09`, `1.0, 0.55, 0.22`, `1.0, 0.92, 0.84`]),
      humo: [14699036, 16747054],
      nombre: `patada-giro-viento`
    },
    // Gyro Ball / Giro Bola: same spin-in-place as Brutal Swing, steel ribbons
    metal: {
      shader: cintas([`0.35, 0.40, 0.48`, `0.62, 0.68, 0.76`, `0.82, 0.88, 0.94`, `0.96, 0.98, 1.0`]),
      humo: [10066329, 13816530],
      nombre: `giro-bola-viento`
    }
  },
  M = {
    vueltas: 7,
    alturas: [.3, .65, 1],
    anchos: [1, .88, .74],
    achatado: .55,
    uv: 1.2,
    fade: .18
  };

var GIRO_ANIM = [`Rotate`, `Twirl`];

class Cinta extends Pieza {
  constructor(modo, mitad) {
    super(VIENTO[modo].shader, VIENTO[modo].nombre, {
      uSpin: 0,
      uHalf: mitad,
      uPower: 0
    });
  }
}

function radioDe(modo, move) {
  return move.radio || 50;
}

class Efecto {
  constructor(ctx, caster, move, modo, op = {}) {
    this.ctx = ctx;
    this.caster = caster;
    this.move = move;
    this.modo = modo;
    this.op = op;
    this.t = 0;
    this.spin = 0;
    this.hecho = !1;
    this.suelto = !1;
    this.mitades = [];
    caster.lockControl(!0);
    // the sprite's own spin animation, as Rapid Spin (rapid-spin.js), looped while it lasts
    GIRO_ANIM.some(n => caster.play(n, !0)) || caster.playHold(`Attack`, .55);
    M.alturas.forEach((altura, i) => {
      let ancho = M.anchos[i] ?? 1,
        atras = new Cinta(modo, -1),
        adelante = new Cinta(modo, 1);
      ctx.fx.behind.addChild(atras.mesh), ctx.fx.world.addChild(adelante.mesh);
      this.mitades.push({
        pieza: atras,
        altura,
        ancho
      }, {
        pieza: adelante,
        altura,
        ancho
      });
    });
  }
  get duracion() {
    return this.modo === `giro` ? .55 : .48;
  }
  update(e) {
    this.t += e;
    if (this.t < this.duracion && this.caster.isAlive) this.remolino(e);
    else this.soltar();
    !this.hecho && this.t >= .12 && (this.hecho = !0, this.pegar());
    this.spin += e * M.vueltas;
    let alfa = this.t < this.duracion ? 1 : Math.max(0, 1 - (this.t - this.duracion) / M.fade),
      fuerza = Math.min(1, this.t / .08);
    this.dibujar(alfa * alfa, fuerza);
    return this.t >= this.duracion + M.fade;
  }
  destroy() {
    this.soltar();
    for (let m of this.mitades) m.pieza.destroy();
    this.mitades = [];
  }
  pegar() {
    let e = radioDe(this.modo, this.move),
      t = this.caster.pos || {
        x: this.caster.x,
        z: this.caster.z
      };
    for (let n of rivales(this.ctx, this.caster)) {
      if (!n || n === this.caster) continue;
      let r = n.pos || n;
      if (Math.hypot(r.x - this.caster.x, r.z - this.caster.z) > e) continue;
      let poder = this.op.poderDe?.(this.ctx, this.caster, n.id ?? n) ?? this.move.poder,
        o = pegar(this.ctx, this.caster, n.id, {
        moveId: this.move.id,
        poder,
        clase: this.move.clase,
        tipo: this.move.tipo,
        contacto: `melee`,
        knockback: this.move.alzarProb ? 0 : 20,
        ...this.move.critico ? {
          critico: this.move.critico
        } : {}
      }, t);
      o && o.dano > 0 && this.move.alzarProb && azar(this.ctx).chance(this.move.alzarProb) && !window.__PR_PASIVAS_COMBATE?.sinEfectoExtra?.(this.caster, {
        moveId: this.move.id
      }, n.id || n) && alzar(this.ctx, this.caster, n.id || n, 40);
    }
  }
  dibujar(alfa, fuerza) {
    if (!this.caster.isAlive || alfa <= 0) {
      for (let m of this.mitades) m.pieza.hide();
      return;
    }
    let p = proyectar(this.caster.x, this.caster.z, this.ctx.fx.camX),
      s = p.scale,
      h = alturaDe(this.caster),
      radio = radioDe(this.modo, this.move) * s;
    for (let m of this.mitades) {
      m.pieza.dibujar({
        cx: p.sx,
        cy: p.sy - h * m.altura * s,
        ax: 1,
        ay: 0,
        halfAlong: radio * m.ancho * M.uv,
        halfAcross: radio * m.ancho * M.uv * M.achatado,
        uv: M.uv
      }, this.t, alfa);
      let u = m.pieza.uni;
      u.uSpin = this.spin;
      u.uPower = fuerza;
    }
  }
  remolino(dt) {
    let fx = this.ctx.fx;
    if (!fx?.smoke) return;
    let p = proyectar(this.caster.x, this.caster.z, fx.camX),
      s = p.scale,
      h = alturaDe(this.caster) * .5 * s,
      humo = VIENTO[this.modo].humo,
      radio = radioDe(this.modo, this.move),
      tex = texturas(),
      n = Math.max(1, Math.round(dt * 70));
    for (let i = 0; i < n; i++) {
      let a = Math.random() * Math.PI * 2,
        r = radio * (.55 + Math.random() * .45) * s,
        v = (120 + Math.random() * 80) * s;
      fx.smoke.spawn({
        texture: tex.puff,
        x: p.sx + Math.cos(a) * r,
        y: p.sy - h + Math.sin(a) * r * M.achatado,
        vx: -Math.sin(a) * v,
        vy: Math.cos(a) * v * M.achatado,
        drag: 2.6,
        life: .3 + Math.random() * .2,
        scaleFrom: .14 * s,
        scaleTo: .38 * s,
        alphaFrom: .5,
        alphaTo: 0,
        tint: Math.random() < .6 ? humo[0] : humo[1],
        rotation: Math.random() * 6.28,
        rotationSpeed: 4,
        depthScale: s
      });
    }
  }
  soltar() {
    if (this.suelto) return;
    this.suelto = !0;
    this.caster.altura = 0, this.caster.isAlive && (this.caster.lockControl(!1), this.caster.play(`Idle`, !0));
  }
}

function armar(reglas, modo, op = {}) {
  return {
    ...reglas,
    cast(e, t, n) {
      return lista(e).add(new Efecto(e, t, n, modo, op)), !0
    },
    indicator: {
      draw(e, t) {
        e.ring(t.caster.pos, t.facing, radioDe(modo, t.move), {
          gap: 0,
          fill: .22
        })
      },
      wouldHit(t) {
        let radio = radioDe(modo, t.move);
        for (let n of rivales(t.ctx, t.caster)) {
          if (!n || n === t.caster) continue;
          let r = n.pos || n;
          if (Math.hypot(r.x - t.caster.x, r.z - t.caster.z) <= radio) return !0
        }
        return !1
      }
    },
    bot: {
      wants: (m, {
        d
      }) => d <= radioDe(modo, m) * .9
    }
  }
}

export {
  armar as giroEnElSitio
};
