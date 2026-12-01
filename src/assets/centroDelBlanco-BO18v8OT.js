function e(e) {
  if (e.isRetired) return null;
  let t = e.bodyScreenPoint,
    n = Math.max(1e-6, e.depthScale);
  return {
    pantalla: {
      x: t.x,
      y: t.y,
      scale: n
    },
    en: {
      x: e.pos.x,
      z: e.pos.z
    },
    altura: Math.max(0, (e.feetScreenPoint.y - t.y) / n)
  }
}
export {
  e as t
};