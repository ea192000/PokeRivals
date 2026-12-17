// The fight map at a given time: drifting and scheduled obstacles moved to where they are
import { Ra as Te, Oa as we } from "/js/rules/regions.js";
import { prConHorario, prFaseHorario } from "/js/game/curves.js";

function na(e) {
  return e.obstaculos.some(e => e.deriva !== void 0)
}

function ra(e, t, n) {
  let r = n / e.periodo,
    i = 2 * Math.PI * (r - Math.floor(r)),
    a = t.x - e.centro.x,
    o = t.z - e.centro.z,
    s = Math.sqrt(a * a + o * o),
    c = s > 0 ? (s + e.respiro * we.sin(2 * i)) / s : 0,
    l = we.cos(i),
    u = we.sin(i);
  return {
    x: e.centro.x + (a * l - o * u) * c - t.x,
    z: e.centro.z + (a * u + o * l) * c - t.z
  }
}

function ia(e, t) {
  return e.forma === `circulo` ? {
    ...e,
    x: e.x + t.x,
    z: e.z + t.z
  } : e.forma === `rect` ? {
    ...e,
    xMin: e.xMin + t.x,
    xMax: e.xMax + t.x,
    zMin: e.zMin + t.z,
    zMax: e.zMax + t.z
  } : e.forma === `afuera` ? {
    ...e,
    circulos: e.circulos.map(e => ({
      ...e,
      x: e.x + t.x,
      z: e.z + t.z
    }))
  } : {
    ...e,
    x1: e.x1 + t.x,
    z1: e.z1 + t.z,
    x2: e.x2 + t.x,
    z2: e.z2 + t.z
  }
}

function aa(e) {
  return e.base ?? e
}

function oa(e) {
  return na(e) || prConHorario(e) || e.viento === !0
}

function sa(e, t) {
  let n = aa(e);
  if (!oa(n)) return e;
  let prH = prConHorario(n);
  if (!na(n) && !prH) return {
    ...n,
    reloj: t,
    base: n
  };
  let r = n.obstaculos.map(e => e.deriva ? {
    ...e,
    forma: ia(e.forma, ra(e.deriva, Te(e.forma), t))
  } : e);
  if (prH) {
    let i = [],
      a = [];
    n.obstaculos.forEach((e, o) => {
      let s = e.horario ? prFaseHorario(e.horario, t) : null;
      s?.fase === `aviso` && a.push({
        obstaculo: r[o],
        falta: s.falta
      }), (!s || s.fase === `encendido`) && i.push(r[o])
    });
    return {
      ...n,
      obstaculos: i,
      avisos: a,
      reloj: t,
      base: n
    }
  }
  return {
    ...n,
    obstaculos: r,
    reloj: t,
    base: n
  }
}

export { aa, oa, sa };
