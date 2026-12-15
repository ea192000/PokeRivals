import { w as e } from "/js/engine/canvas-pool.js";

var t = {
    hondo: 1002012,
    hoja: 3119674,
    claro: 7328330,
    hilo: 13824634,
    filo: 16056294
  },
  n = {
    hondo: 3826700,
    cuerpo: 8834076,
    lima: 12907066,
    nucleo: 15925162
  },
  r = `
const vec3 P_HONDO = vec3(0.06, 0.29, 0.11);
const vec3 P_HOJA = vec3(0.18, 0.60, 0.23);
const vec3 P_CLARO = vec3(0.44, 0.82, 0.29);
const vec3 P_HILO = vec3(0.82, 0.95, 0.48);
const vec3 P_FILO = vec3(0.96, 1.00, 0.90);
vec3 plantaRamp(float h) {
  vec3 c = mix(P_HONDO, P_HOJA, smoothstep(0.0, 0.35, h));
  c = mix(c, P_CLARO, smoothstep(0.35, 0.7, h));
  return mix(c, P_HILO, smoothstep(0.7, 1.0, h));
}
`,
  i = `
const vec3 B_HONDO = vec3(0.23, 0.39, 0.05);
const vec3 B_CUERPO = vec3(0.53, 0.80, 0.11);
const vec3 B_LIMA = vec3(0.77, 0.95, 0.23);
const vec3 B_NUCLEO = vec3(0.95, 1.00, 0.67);
vec3 bichoRamp(float h) {
  vec3 c = mix(B_HONDO, B_CUERPO, smoothstep(0.0, 0.4, h));
  c = mix(c, B_LIMA, smoothstep(0.4, 0.75, h));
  return mix(c, B_NUCLEO, smoothstep(0.78, 1.0, h));
}
`,
  a = null;

function o() {
  if (a) return a;
  let t = document.createElement(`canvas`);
  t.width = 32, t.height = 16;
  let n = t.getContext(`2d`);
  if (!n) throw Error(window.PR_CONSOLA.texto(`sinContextoHojita`));
  n.filter = `blur(0.8px)`;
  let r = n.createLinearGradient(0, 0, 0, 16);
  return r.addColorStop(0, `rgba(235,235,235,0.95)`), r.addColorStop(.5, `rgba(255,255,255,1)`), r.addColorStop(1, `rgba(170,170,170,0.9)`), n.beginPath(), n.moveTo(2, 8), n.quadraticCurveTo(14.4, -4, 31, 8), n.quadraticCurveTo(14.4, 20, 2, 8), n.closePath(), n.fillStyle = r, n.fill(), a = e.from(t), a.source.scaleMode = `linear`, a
}
export {
  o as a, t as i, i as n, r, n as t
};