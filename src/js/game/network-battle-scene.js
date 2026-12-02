import {
  q as e
} from "/js/engine/canvas-pool.js";
import {
  _o as t
} from "/js/rules/regions.js";
import "/js/game/curves.js";
import {
  E as n,
  n as r,
  t as i
} from "/js/game/battle-scene.js";
import {
  Ht as a
} from "/js/game/index.js";
var o = 6;

function s(e, t) {
  if (e.length === 0) return [];
  let n = Math.ceil(e.length / o),
    r = [];
  for (let i = 0; i < e.length; i += n) r.push({
    key: t,
    movimientos: e.slice(i, i + n)
  });
  return r
}

function c(e, t) {
  let n = e.slice(0, o).map(e => ({
      key: e.key,
      ...e.movimientos ? {
        movimientos: [...e.movimientos]
      } : {}
    })),
    r = n[0];
  if (!r) return {
    equipo: {
      local: [],
      rival: []
    },
    catalogo: {
      local: [],
      rival: []
    }
  };
  let i = new Set(n.flatMap(e => e.movimientos ?? [])),
    a = [...new Set(t)].filter(e => !i.has(e));
  return {
    equipo: {
      local: n,
      rival: n
    },
    catalogo: {
      local: s(a, r.key),
      rival: [r]
    }
  }
}
var l = e({
    calentarEnLaSala: () => h,
    ensayarParaLaRed: () => v,
    soltarLaSala: () => g
  }),
  u = 4,
  d = 3e4,
  f = .25,
  p = new Set,
  m = null;

function h(e, r, o) {
  if (m || !o()) return;
  let c = a.filter(e => !p.has(e));
  if (c.length === 0) return;
  let l = !1,
    u = () => l || !o();
  m = {
    cancelar: () => {
      l = !0
    },
    listo: (async () => {
      let a = new n;
      try {
        if (await a.init({
            width: t.width,
            height: t.height,
            antialias: !0,
            roundPixels: !0,
            resolution: 1,
            autoDensity: !1,
            autoStart: !1
          }), u()) return;
        await i({
          renderer: a.renderer,
          manifest: e,
          local: s(c, r),
          rival: [{
            key: r
          }],
          ensayados: p,
          rapido: !0,
          topeMs: d,
          cancelado: u
        })
      } finally {
        try {
          a.destroy({
            removeView: !0
          }, {
            children: !0
          })
        } catch {}
      }
    })().catch(e => console.warn(`No se pudo calentar el catálogo en la sala`, e)).finally(() => {
      a.some(e => !p.has(e)) && (m = null)
    })
  }
}
async function g() {
  let e = m;
  e && (e.cancelar(), await e.listo)
}
var _ = () => ({
  hojasPorEspecie: new Map,
  movimientos: 0,
  sinLanzar: [],
  ms: 0
});
async function v(e) {
  let t = performance.now();
  await g();
  let n = () => e.cancelado?.() === !0 ? 0 : e.topeMs - (performance.now() - t),
    o = c(e.propios, a.filter(e => !p.has(e))),
    s = o.equipo.local.reduce((e, t) => e + (t.movimientos?.length ?? u), 0),
    l = s + o.catalogo.local.reduce((e, t) => e + (t.movimientos?.length ?? 0), 0),
    d = .75 * (l > 0 ? s / l : 1),
    m = d + f,
    h = new Set,
    v = {
      renderer: e.renderer,
      manifest: e.manifest,
      ensayados: h,
      cancelado: e.cancelado
    },
    y = o.equipo.local.length > 0 && n() > 0 ? await i({
      ...v,
      ...o.equipo,
      topeMs: n(),
      progreso: t => e.progreso?.(t * d)
    }) : _(),
    b = Math.round(performance.now() - t),
    x = n() > 0 ? await r(e.renderer, n(), t => e.progreso?.(d + t * f), e.cancelado) : 0,
    S = Math.round(performance.now() - t) - b,
    C = _();
  return n() > 0 && o.catalogo.local.length > 0 && (C = await i({
    ...v,
    ...o.catalogo,
    rapido: !0,
    topeMs: n(),
    progreso: t => e.progreso?.(m + t * (1 - m))
  }).catch(e => (console.warn(`No se pudo ensayar el catálogo`, e), _()))), e.progreso?.(1), {
    hojasPorEspecie: y.hojasPorEspecie,
    equipo: y.movimientos,
    conocidos: x,
    catalogo: C.movimientos,
    sinEnsayar: a.filter(e => !h.has(e) && !p.has(e)).length,
    sinLanzar: [...y.sinLanzar, ...C.sinLanzar],
    ms: Math.round(performance.now() - t),
    msEquipo: b,
    msConocidos: S,
    msCatalogo: C.ms
  }
}
export {
  l as n, v as t
};
