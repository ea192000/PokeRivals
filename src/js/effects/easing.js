function e(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 0
}

function t(e, t = 1) {
  return .5 - .5 * Math.cos(e * t * Math.PI * 2)
}
export {
  t as n, e as t
};
