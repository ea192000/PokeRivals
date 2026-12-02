function e(e) {
  let t = e.barScreenAnchor,
    n = e.feetScreenPoint,
    r = n.y - e.altura * e.depthScale,
    i = Math.min(r - 4 * e.depthScale, t.y + 9 * t.scale);
  return {
    x: n.x,
    y: (i + r) / 2,
    top: i,
    feet: r
  }
}
export {
  e as t
};
