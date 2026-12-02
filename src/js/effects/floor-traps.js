var e = new Map;

function t(t) {
  let n = e.get(t.caster) ?? new Map,
    r = n.get(t.moveId);
  n.set(t.moveId, t), e.set(t.caster, n), r && r !== t && r.collapse()
}

function n(t) {
  let n = e.get(t.caster);
  n?.get(t.moveId) === t && (n.delete(t.moveId), n.size === 0 && e.delete(t.caster))
}

function r(t, n) {
  return e.get(t)?.has(n) ?? !1
}

function i() {
  return [...e.values()].flatMap(e => [...e.values()])
}

function a(e) {
  let t = i().filter(e);
  for (let e of t) e.collapse(), n(e);
  return t.length
}
export {
  r as i, t as n, n as r, a as t
};
