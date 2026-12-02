function e(e) {
  return e.msSinSnapshot > 400 || e.rttMs !== null && e.rttMs > 220 ? `mala` : e.rttMs === null || e.rttMs > 120 || e.retardoTicks > 3 ? `regular` : `buena`
}

function t(e) {
  return `${e===null?`—`:Math.round(e)} ms`
}

function n(e) {
  return e === `buena` ? 3 : e === `regular` ? 2 : 1
}
export {
  e as n, t as r, n as t
};
