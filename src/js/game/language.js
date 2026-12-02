var e = [`es`, `en`],
  t = `poketournament.idioma`,
  n = e => e === `es` || e === `en`;

function r(e) {
  for (let t of e) {
    let e = t.toLowerCase().split(`-`)[0];
    if (e === `es`) return `es`;
    if (e === `en`) return `en`
  }
  return `en`
}

function i() {
  try {
    return typeof window > `u` ? void 0 : window.localStorage
  } catch {
    return
  }
}

function a() {
  try {
    let e = i()?.getItem(t);
    return n(e) ? e : null
  } catch {
    return null
  }
}

function o(e) {
  try {
    i()?.setItem(t, e)
  } catch {}
}

function s() {
  return a() || (typeof window > `u` || typeof navigator > `u` ? `es` : r(navigator.languages?.length ? navigator.languages : [navigator.language ?? ``]))
}
var c = s(),
  l = new Set;

function u(e) {
  typeof document < `u` && (document.documentElement.lang = e)
}
u(c);
var d = () => c;

function f(e) {
  if (e !== c) {
    c = e, o(e), u(e);
    for (let t of [...l]) t(e)
  }
}

function p(e) {
  return l.add(e), () => {
    l.delete(e)
  }
}

function m(e, t) {
  return () => c === `en` ? t : e
}
export {
  m as a, d as i, p as n, f as r, e as t
};
