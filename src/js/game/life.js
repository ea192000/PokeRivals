var e = {
    media: .5,
    baja: .2
  },
  t = {
    normal: 6086748,
    media: 16765503,
    baja: 16726832
  };

function n(e, t) {
  return t ? i(e) : `normal`
}
var r = e => Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;

function i(t) {
  let n = r(t);
  return n > e.media ? `normal` : n >= e.baja ? `media` : `baja`
}

function a(e, t = 10) {
  let n = r(e) * t;
  return Array.from({
    length: t
  }, (e, t) => Math.min(1, Math.max(0, n - t)))
}

function o(e) {
  let t = r(e);
  return t <= 0 ? `0%` : t >= 1 ? `100%` : `${Math.min(99,Math.max(1,Math.round(t*100)))}%`
}

function s(e) {
  return Number.isFinite(e) && e > 0 ? Math.ceil(e) : 0
}

function c(e, t) {
  return t > 0 ? r(e / t) : 0
}
var l = {
  espera: .45,
  velocidad: .6
};

function u(e, t, n) {
  let i = r(t);
  return e.valor <= i ? {
    valor: i,
    espera: l.espera
  } : e.espera > 0 ? {
    valor: e.valor,
    espera: Math.max(0, e.espera - n)
  } : {
    valor: Math.max(i, e.valor - l.velocidad * n),
    espera: 0
  }
}
export {
  u as a, n as c, a as i, i as l, l as n, s as o, c as r, o as s, t
};
