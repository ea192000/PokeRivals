import {
  ja as e
} from "/js/rules/regions.js";
import {
  u as t
} from "/js/game/textures.js";
import {
  i as n,
  n as r,
  r as i
} from "/js/game/shader-mesh.js";
import {
  t as a
} from "/js/engine/strip-indices.js";
var o = 1.6;

function s(e, t) {
  let n = e.alcance > 0 ? Math.max(0, 1 - t / e.alcance) : 0;
  return {
    x: e.boca.x + e.dir.x * t + e.offset.x * n,
    z: e.boca.z + e.dir.z * t + e.offset.z * n
  }
}

function c(e, t) {
  let n = e.dFin > 0 ? Math.min(1, Math.max(0, t / e.dFin)) : 1;
  return e.alturaBoca + (e.alturaFin - e.alturaBoca) * n
}

function l(t, n = 16) {
  let r = new Float32Array((n + 1) * 4),
    i = new Float32Array((n + 1) * 4),
    a = Math.max(0, t.hasta - t.desde),
    o = Array.from({
      length: n + 1
    }, (r, i) => {
      let o = t.desde + a * i / n,
        l = s(t, o),
        u = e(l.x, l.z, t.camX);
      return {
        x: u.sx,
        y: u.sy - c(t, o) * u.scale,
        hw: t.radio * u.scale * 2.6,
        d: o
      }
    }),
    l = o[0] ?? {
      x: 0,
      y: 0
    },
    u = o[n] ?? l,
    d = u.x - l.x,
    f = u.y - l.y,
    p = Math.hypot(d, f);
  p < 1e-6 ? (d = 1, f = 0) : (d /= p, f /= p);
  let m = -f,
    h = d;
  return o.forEach((e, t) => {
    r.set([e.x - m * e.hw, e.y - h * e.hw, e.x + m * e.hw, e.y + h * e.hw], t * 4), i.set([e.d, -2.6, e.d, 2.6], t * 4)
  }), {
    positions: r,
    uvs: i,
    up: m * -.55 + h * -.83 >= 0 ? 1 : -1
  }
}
var u = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform float uTime;
uniform float uHead;   // frente (distancia desde la boca, mundo)
uniform float uTail;   // cola (0: sale de la boca)
uniform float uR;      // medio ancho del tubo (mundo)
uniform float uExt;
uniform float uUp;     // qué lado de v mira a la luz
uniform float uFade;   // 0 encendido, 1 apagado
uniform float uSeed;
uniform float uAlpha;
uniform vec4 uColor;

const vec3 CORE = vec3(1.00, 1.00, 1.00);
const vec3 PALE = vec3(0.80, 0.96, 1.00);
const vec3 LIT = vec3(0.62, 0.90, 1.00);
const vec3 SHADE = vec3(0.30, 0.63, 0.96);
const vec3 LINE = vec3(0.10, 0.30, 0.68);
const vec3 HALO = vec3(0.40, 0.82, 1.00);

${t}

void main() {
  float a = vUV.x / uR;           // a lo largo, en radios del tubo
  float v = vUV.y;
  float r = abs(v);
  float head = uHead / uR;
  float tail = uTail / uR;
  float t = uTime;
  float fade = clamp(uFade, 0.0, 1.0);
  float thin = 1.0 - 0.8 * fade;

  // tapas redondas: cuánto se pasó del frente o de la cola, en radios
  float over = max(0.0, a - head) + max(0.0, tail - a);
  float rr = length(vec2(r, over));

  // facetas: el borde en dientes de cristal, distintos a cada lado
  float side = v >= 0.0 ? 1.0 : 0.0;
  float tri = abs(fract(a * 0.42 + uSeed + side * 0.37) - 0.5) * 2.0;
  // anillos que corren hacia adelante, curvados por el espesor del tubo (se leen como aros)
  float thick = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
  float ringW = 0.5 + 0.5 * cos((a * 0.32 - t * 7.5 + thick * 0.45) * 6.2831853);
  float ring = cut(0.84, ringW) * step(over, 0.0);
  float radius = (0.8 + 0.2 * tri) * thin + ring * 0.2 * (1.0 - fade);
  float body = radius - rr;
  float mask = cut(0.0, body);
  float px = fwidth(body) + 1e-4;
  float inner = cut(0.0, body - px * 1.4);

  // capas de adentro hacia afuera: núcleo blanco, celeste pálido, vaina de prisma con dos caras
  float y = rr / max(radius, 0.05);
  float lit = v * uUp > radius * 0.28 ? 1.0 : 0.0;
  vec3 col = lit > 0.5 ? LIT : SHADE;
  col = mix(col, PALE, cut(0.0, 0.52 - y));
  col = mix(col, CORE, cut(0.0, 0.24 - y));
  col = mix(col, PALE, ring * 0.8 * (1.0 - cut(0.0, 0.52 - y)));
  // escarcha que corre adentro: chispas finas que destellan
  float sp = hash(floor(vec2(a * 2.6 - t * 14.0, v * 3.0) + uSeed));
  col = mix(col, CORE, step(0.965, sp) * (1.0 - fade));

  // púas que brotan a lo largo del rayo, hacia afuera y adelante, alternando lados
  float cellLen = 1.7;
  float ci = floor(a / cellLen);
  float h = hash(vec2(ci, uSeed + 3.0));
  float h2 = hash(vec2(ci + 11.0, uSeed));
  float sideWant = h2 < 0.5 ? -1.0 : 1.0;
  float o = v * sideWant - radius * 0.8;           // hacia afuera desde el borde
  float la = a - (ci + 0.35 + 0.3 * h) * cellLen;  // a lo largo, desde la base de la púa
  float sLen = (0.4 + 0.45 * h) * thin;
  float sw = 0.34 * (1.0 - clamp(o / max(sLen, 0.01), 0.0, 1.0));
  float spikeD = min(sw - abs(la - o * 0.55), min(o, sLen - o));
  float formed = step(ci * cellLen + cellLen, head - 0.5) * step(0.0, a - tail - 1.0);
  float grain = hash(floor(vec2(a * 3.0, v * 3.0) + uSeed * 1.3));
  float keep = step(fade * 1.05, grain * 0.9 + 0.08);
  float spike = cut(0.0, spikeD) * step(h, 0.45) * formed * keep;
  float spikeIn = cut(0.0, spikeD - px * 1.4);
  vec3 sCol = mix(LINE, (la - o * 0.55) * uUp * sideWant > 0.0 ? PALE : SHADE, spikeIn);
  // la púa va debajo del tubo
  col = mix(LINE, col, inner);
  float m = max(mask, spike);
  vec3 rgb = mix(sCol, col, mask);

  float alpha = m * uAlpha;
  // el núcleo casi suma luz; el prisma tapa
  float cover = mix(0.9, 0.6, cut(0.0, 0.4 - y) * mask);
  // halo frío afuera, que llega a cero antes del borde de la tira
  float halo = (1.0 - m) * exp(-max(-body, 0.0) * 2.2) * (1.0 - smoothstep(1.0 + uExt * 0.5, 1.0 + uExt * 0.92, rr)) * 0.3 * uAlpha * thin;
  finalColor = vec4(rgb * alpha + HALO * halo, alpha * cover) * uColor;
}
`;

function d() {
  let e = l({
    boca: {
      x: 0,
      z: 0
    },
    dir: {
      x: 1,
      z: 0
    },
    offset: {
      x: 0,
      z: 0
    },
    desde: 0,
    hasta: 1,
    alcance: 1,
    radio: 1,
    alturaBoca: 0,
    alturaFin: 0,
    dFin: 1,
    camX: 0
  });
  return n({
    positions: e.positions,
    uvs: e.uvs,
    indices: a(16)
  })
}
var f = class extends r {
    constructor(e, t, n, r) {
      super(d(), {
        fragment: e,
        name: t,
        grupo: n,
        uniforms: r
      })
    }
    armarTira(e, t, n, r, i, a) {
      if (this.mesh.visible = r, !r) return null;
      let o = l({
        ...e,
        radio: i,
        desde: t - a,
        hasta: n + a
      });
      return this.geometry.positions = o.positions, this.geometry.uvs = o.uvs, o
    }
  },
  p = class extends f {
    constructor(e, t, n) {
      super(e, t, `beamUniforms`, {
        uTime: i(0),
        uHead: i(1),
        uTail: i(0),
        uR: i(1),
        uExt: i(o),
        uUp: i(1),
        uFade: i(0),
        uSeed: i(n),
        uAlpha: i(1)
      })
    }
    draw(e, t, n, r, i, a = 1) {
      let o = n > t && a > 0 && i < 1 && e.radio > 0,
        s = this.armarTira(e, t, n, o, e.radio, e.radio * 2.6);
      if (!s) return;
      let c = this.u;
      c.uTime = r, c.uHead = n, c.uTail = t, c.uR = e.radio, c.uUp = s.up, c.uFade = i, c.uAlpha = a
    }
  },
  m = class extends p {
    constructor(e = Math.random() * 50) {
      super(u, `ice-beam`, e)
    }
  };
export {
  l as a, m as i, f as n, p as r, o as t
};
