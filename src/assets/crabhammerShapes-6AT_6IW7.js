import {
  t as e
} from "curvas-BnplgdOw.js";
var t = {
    rise: .16,
    breakFrom: .14,
    breakTo: .46,
    fadeFrom: .34,
    gone: .6,
    radiusFrom: .7,
    radiusTo: 1.15,
    height: 1.7,
    flare: .42
  },
  n = {
    radio: 2.3,
    spreadFrom: .3,
    spreadTo: .85,
    spreadTime: .5,
    foamTime: .35,
    still: .9,
    dryTime: 1.6,
    fadeOut: .35
  },
  r = n.still + n.dryTime;

function i(n) {
  let r = t;
  if (n < 0 || n >= r.gone) return {
    radius: r.radiusFrom,
    height: 0,
    breakup: 1,
    alpha: 0
  };
  let i = 1 - (1 - e(n / r.rise)) ** 3;
  return {
    radius: r.radiusFrom + (r.radiusTo - r.radiusFrom) * (1 - (1 - e(n / r.gone)) ** 2),
    height: r.height * i * (1 - .3 * e((n - r.breakFrom) / (r.gone - r.breakFrom))),
    breakup: e((n - r.breakFrom) / (r.breakTo - r.breakFrom)),
    alpha: 1 - e((n - r.fadeFrom) / (r.gone - r.fadeFrom))
  }
}

function a(t) {
  let i = n;
  return t < 0 || t >= r ? {
    spread: 0,
    foam: 0,
    dry: 1,
    alpha: 0
  } : {
    spread: i.spreadFrom + (i.spreadTo - i.spreadFrom) * (1 - (1 - e(t / i.spreadTime)) ** 3),
    foam: 1 - e(t / i.foamTime),
    dry: e((t - i.still) / i.dryTime) ** 3 * .97,
    alpha: e((r - t) / i.fadeOut)
  }
}
export {
  i as a, a as i, r as n, t as r, n as t
};
