var e = new WeakMap;

function t(t) {
  let n = e.get(t);
  if (n !== void 0) return n;
  let r = null;
  try {
    let e = t.source.resource,
      n = t.frame;
    if (e instanceof ImageBitmap || e instanceof HTMLImageElement || e instanceof HTMLCanvasElement) {
      let t = document.createElement(`canvas`);
      t.width = n.width, t.height = n.height;
      let i = t.getContext(`2d`, {
        willReadFrequently: !0
      });
      if (i) {
        i.drawImage(e, n.x, n.y, n.width, n.height, 0, 0, n.width, n.height);
        let t = i.getImageData(0, 0, n.width, n.height).data,
          a = new Uint8ClampedArray(n.width * n.height);
        for (let e = 0; e < a.length; e++) a[e] = t[e * 4 + 3] ?? 0;
        r = {
          width: n.width,
          height: n.height,
          alpha: a
        }
      }
    }
  } catch (e) {
    console.error(`No se pudo leer el frame del sprite`, e)
  }
  return e.set(t, r), r
}

function n(e, n) {
  let r = t(e);
  if (!r) return null;
  let i = r.width / 2,
    a = r.height / 2,
    o = null,
    s = -1 / 0;
  for (let e = 0; e < r.height; e++)
    for (let t = 0; t < r.width; t++) {
      if ((r.alpha[e * r.width + t] ?? 0) < 128) continue;
      let c = t + .5 - i,
        l = c * n;
      l > s && (s = l, o = {
        dx: c,
        dy: e + .5 - a
      })
    }
  return o
}
var r = .55,
  i = .22;

function a(e, t) {
  let n = 1 / 0,
    a = -1 / 0;
  for (let t = 0; t < e.height; t++)
    for (let r = 0; r < e.width; r++)(e.alpha[t * e.width + r] ?? 0) < 128 || (n = Math.min(n, t), a = Math.max(a, t));
  if (!Number.isFinite(n)) return null;
  let o = e.width / 2,
    s = e.height / 2,
    c = a - n + 1;
  if (Math.abs(t) < .35) {
    let t = 0,
      r = 0;
    for (let i = 0; i < e.width; i++)(e.alpha[n * e.width + i] ?? 0) >= 128 && (t += i + .5, r++);
    return {
      dx: t / Math.max(1, r) - o,
      dy: n + c * i - s
    }
  }
  let l = Math.sign(t),
    u = n + c * r,
    d = null,
    f = -1 / 0;
  for (let t = n; t < u; t++)
    for (let n = 0; n < e.width; n++) {
      if ((e.alpha[t * e.width + n] ?? 0) < 128) continue;
      let r = n + .5 - o,
        i = t + .5 - s,
        a = r * l - i * .3;
      a > f && (f = a, d = {
        dx: r,
        dy: i
      })
    }
  return d
}

function o(e, n) {
  let r = t(e);
  return r ? a(r, n) : null
}
export {
  t as n, o as r, n as t
};
