const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/game/engine.js", "js/game/public-version.js"]))) => i.map(i => d[i]);
import {
  Oa as e
} from "/js/rules/regions.js";
import {
  s as t
} from "/js/game/catalog.js";

function n(e) {
  let t = Object.values(e).filter(e => typeof e == `number`);
  return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t)
}

function r(e, t = `|`) {
  return e.map(e => de(e)).join(t)
}

function i(e, t) {
  return typeof t == `bigint` ? t.toString() : t
}
var a = class {
  constructor(e) {
    this._getter = e, this._value = void 0
  }
  get value() {
    let e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value
  }
};

function o(e) {
  return new a(e)
}

function s(e) {
  return e == null
}

function c(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n)
}

function l(e, t) {
  let n = e / t,
    r = Math.round(n),
    i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < i ? 0 : n - r
}

function u(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  })
}

function d(e) {
  let t = Object.getOwnPropertyDescriptor(e, `shape`);
  return t?.get ? t.get.raw : t?.value
}

function f(e) {
  return d(e._zod.def) ?? e._zod.def.shape
}

function p(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let e = n();
      return u(this, t, e), e
    },
    enumerable: !0,
    configurable: !0
  })
}

function m(e, t, n) {
  t in e ? u(e, t, n) : e[t] = n
}

function h(e, t, n, r) {
  let i = f(t);
  for (let a of n) {
    let n = Object.getOwnPropertyDescriptor(i, a);
    n.enumerable && (n.get ? p(e, a, () => {
      let e = t._zod.def.shape[a];
      return r ? r(e, a) : e
    }) : m(e, a, r ? r(n.value, a) : n.value))
  }
}

function ee(e, t) {
  for (let n of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? p(e, n, () => t[n]) : m(e, n, r.value))
  }
}

function g(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e)
  }
  return Object.defineProperties({}, t)
}

function te(e) {
  return JSON.stringify(e)
}

function ne(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, ``).replace(/[\s_-]+/g, `-`).replace(/^-+|-+$/g, ``)
}
var re = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};

function ie(e) {
  return typeof e == `object` && !!e && !Array.isArray(e)
}
var ae = o(() => {
  if (x.jitless || typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`)) return !1;
  try {
    return Function(``), !0
  } catch {
    return !1
  }
});

function oe(e) {
  if (ie(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return ie(n) !== !1 && Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
}

function se(e) {
  return oe(e) ? {
    ...e
  } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e
}
var ce = new Set([`string`, `number`, `symbol`]);

function le(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)
}

function ue(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r
}

function _(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return {
    error: () => t
  };
  if (t?.message !== void 0) {
    if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
    t.error = t.message
  }
  return delete t.message, typeof t.error == `string` ? {
    ...t,
    error: () => t.error
  } : t
}

function de(e) {
  return typeof e == `bigint` ? e.toString() + `n` : typeof e == `string` ? `"${e}"` : `${e}`
}

function fe(e) {
  return Object.keys(e).filter(t => e[t]._zod.optin !== void 0 && e[t]._zod.optout === `optional`)
}
var pe = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
  },
  me = {
    int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
    uint64: [BigInt(0), BigInt(`18446744073709551615`)]
  };

function he(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0) throw Error(`.pick() cannot be used on object schemas containing refinements`);
  let i = {};
  return h(i, e, ge(e, t)), ue(e, g(n, {
    shape: i,
    checks: []
  }))
}

function ge(e, t) {
  let n = f(e),
    r = [];
  for (let e of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
    t[e] && r.push(e)
  }
  return r
}

function _e(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0) throw Error(`.omit() cannot be used on object schemas containing refinements`);
  let i = new Set(ge(e, t)),
    a = {};
  return h(a, e, Reflect.ownKeys(f(e)).filter(e => !i.has(e))), ue(e, g(n, {
    shape: a,
    checks: []
  }))
}

function ve(e, t) {
  if (!oe(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = f(e);
    for (let e of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")
  }
  return ue(e, g(e._zod.def, {
    shape: ye(e, t)
  }))
}

function ye(e, t) {
  let n = {};
  return h(n, e, Reflect.ownKeys(f(e))), ee(n, t), n
}

function be(e, t) {
  if (!oe(t)) throw Error(`Invalid input to safeExtend: expected a plain object`);
  return ue(e, g(e._zod.def, {
    shape: ye(e, t)
  }))
}

function xe(e, t) {
  if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length) throw Error(`.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`);
  let n = {};
  return h(n, e, Reflect.ownKeys(f(e))), h(n, t, Reflect.ownKeys(f(t))), ue(e, g(e._zod.def, {
    shape: n,
    get catchall() {
      return t._zod.def.catchall
    },
    checks: t._zod.def.checks ?? []
  }))
}

function Se(e, t, n, r = `partial`) {
  let i = t._zod.def.checks;
  if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
  let a = n ? new Set(ge(t, n)) : void 0,
    o = {};
  return h(o, t, Reflect.ownKeys(f(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
    type: `optional`,
    innerType: t
  }))), ue(t, g(t._zod.def, {
    shape: o,
    checks: []
  }))
}

function Ce(e, t, n) {
  let r = n ? new Set(ge(t, n)) : void 0,
    i = {};
  return h(i, t, Reflect.ownKeys(f(t)), (t, n) => r && !r.has(n) ? t : new e({
    type: `nonoptional`,
    innerType: t
  })), ue(t, g(t._zod.def, {
    shape: i
  }))
}

function v(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1
}

function we(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1
}

function Te(e, t) {
  return t.map(t => {
    var n;
    return (n = t).path ?? (n.path = []), t.path.unshift(e), t
  })
}

function Ee(e) {
  return typeof e == `string` ? e : e?.message
}

function De(e) {
  let t = [];
  for (let n of e ?? []) {
    let e = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(e.check)) break;
    let r = e.maximum ?? e.length ?? e.size;
    r >= 0 && t.push([r, n])
  }
  return t
}

function Oe(e, t, n) {
  var r;
  for (let i = t; i < e.length; i++)(r = e[i]).schema ?? (r.schema = n)
}

function ke(e, t, n) {
  var r;
  let i = e.inst?._zod?.traits;
  i?.has(`$ZodType`) && (i.has(`$ZodCheck`) ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
  let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error,
    o = e.message ? e.message : Ee(e.inst?._zod.def?.error?.(e)) ?? Ee(a?.(e)) ?? Ee(t?.error?.(e)) ?? Ee(n.customError?.(e)) ?? Ee(n.localeError?.(e)) ?? `Invalid input`,
    s = {};
  for (let t of Object.keys(e)) t !== `inst` && t !== `schema` && t !== `continue` && t !== `input` && t !== `__proto__` && (s[t] = e[t]);
  return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s
}
var Ae = /[\uD800-\uDBFF]/;

function je(e) {
  let t = e.length;
  if (!Ae.test(e)) return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)(e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
  return n
}

function Me(e) {
  return Array.isArray(e) ? `array` : typeof e == `string` ? `string` : `unknown`
}

function Ne(e) {
  let t = typeof e;
  switch (t) {
    case `number`:
      return Number.isNaN(e) ? `nan` : `number`;
    case `object`: {
      if (e === null) return `null`;
      if (Array.isArray(e)) return `array`;
      let t = e;
      if (t && Object.getPrototypeOf(t) !== Object.prototype && `constructor` in t && t.constructor) return t.constructor.name
    }
  }
  return t
}

function Pe(...e) {
  let [t, n, r] = e;
  return typeof t == `string` ? {
    message: t,
    code: `custom`,
    input: n,
    inst: r
  } : {
    ...t
  }
}

function Fe(e, t) {
  for (let n in t) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, {
      ...r,
      enumerable: !1
    }) : ze(e, n, r.value)
  }
}

function Ie(e, t, n, r = !0) {
  return Object.defineProperty(e, t, {
    configurable: !0,
    writable: !0,
    enumerable: r,
    value: n
  }), n
}

function Le(e, t, n) {
  return Ie(e, t, n, !1)
}

function Re(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return Ie(this, n, r(this))
      },
      set(e) {
        Ie(this, n, e)
      }
    })
  }
  return t
}

function ze(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : Ie(this, t, n.bind(this))
    },
    set(e) {
      Ie(this, t, e)
    }
  })
}

function Be(e, t) {
  let n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n
}
var Ve, He = !1,
  Ue = {
    configurable: !0,
    get() {
      He = !0
    }
  };

function y(e, t, n) {
  let r = Object.getPrototypeOf(e._zod);
  t in r && Ve !== e._zod ? Ve = void 0 : (Ve = e._zod, Object.defineProperty(r, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Ue);
      let e = He;
      He = !1;
      try {
        let r = n(this);
        return He ? delete this[t] : Object.defineProperty(this, t, {
          configurable: !0,
          writable: !0,
          value: r
        }), He ||= e, r
      } catch (n) {
        throw delete this[t], He ||= e, n
      }
    },
    set(e) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        value: e
      })
    }
  }))
}

function We(e, t, n, r) {
  let i = Be(e, t);
  i && Object.defineProperty(i, t, {
    configurable: !0,
    get() {
      let e = {
        configurable: !0,
        writable: !0,
        enumerable: r,
        value: void 0
      };
      return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value
    },
    set(e) {
      Object.defineProperty(this, t, {
        configurable: !0,
        writable: !0,
        enumerable: r,
        value: e
      })
    }
  })
}
var Ge = `~constantCatch`;

function Ke(e) {
  let t = () => e;
  return t[Ge] = !0, t
}
var qe, Je = {
    value: void 0,
    enumerable: !1
  },
  Ye = `captureStackTrace` in Error ? Error : null;

function Xe(e) {
  let t = Ye;
  if (t) {
    let n = t.stackTraceLimit;
    if (typeof n == `number`) {
      try {
        t.stackTraceLimit = 0
      } catch {
        return Ye = null, new e
      }
      try {
        return new e
      } finally {
        t.stackTraceLimit = n
      }
    }
  }
  return new e
}

function b(e, t, n, r) {
  let i = {};

  function a(e) {
    this.def = e, this.constr = d, this.traits = new Set
  }
  a.prototype = i;
  let o = n,
    s = o && new WeakSet;

  function c(n, r) {
    if (!n._zod) {
      Je.value = new a(r);
      try {
        Object.defineProperty(n, "_zod", Je)
      } finally {
        Je.value = void 0
      }
    } else if (n._zod.traits.has(e)) return;
    if (n._zod.traits.add(e), t(n, r), s) {
      let e = Object.getPrototypeOf(n),
        t = n._zod.constr.prototype,
        r = e;
      for (; r && r !== t;) r = Object.getPrototypeOf(r);
      let i = r ?? e;
      s.has(i) || (s.add(i), Fe(i, o))
    }
    let i = d.prototype;
    for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)))
  }
  let l = r?.Parent ?? Object;
  class u extends l {}
  Object.defineProperty(u, "name", {
    value: e
  });

  function d(e) {
    let t = r?.Parent ? Xe(u) : this;
    c(t, e);
    let n = t._zod.deferred;
    if (n) {
      for (let e of n) e();
      t._zod.deferred = void 0
    }
    let i = globalThis.__zod_globalConfig?.postProcessor;
    return i && i(t), t
  }
  return Object.defineProperty(d, "init", {
    value: c
  }), Object.defineProperty(d, Symbol.hasInstance, {
    value: t => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e)
  }), Object.defineProperty(d, "name", {
    value: e
  }), d
}
var Ze = class extends Error {
    constructor() {
      super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`)
    }
  },
  Qe = class extends Error {
    constructor(e) {
      super(`Encountered unidirectional transform during encode: ${e}`), this.name = `ZodEncodeError`
    }
  };
(qe = globalThis).__zod_globalConfig ?? (qe.__zod_globalConfig = {});
var x = globalThis.__zod_globalConfig;

function S(e) {
  return e && Object.assign(x, e), x
}

function $e() {
  let e = this._zod;
  return e.message ??= JSON.stringify(e.def, i, 2), e.message
}

function et(e) {
  this._zod.message = e
}
var tt = {
    get: $e,
    set: et,
    enumerable: !0,
    configurable: !0
  },
  nt = {
    value: void 0,
    enumerable: !1
  },
  rt = new WeakSet([Object.prototype, Error.prototype]),
  it = (e, t) => {
    e.name = `$ZodError`, nt.value = t, Object.defineProperty(e, "issues", nt), nt.value = void 0, Object.defineProperty(e, "message", tt);
    let n = Object.getPrototypeOf(e);
    rt.has(n) || (rt.add(n), Object.defineProperty(n, "toString", {
      configurable: !0,
      enumerable: !1,
      get() {
        let e = () => this.message;
        return Object.defineProperty(this, "toString", {
          value: e,
          configurable: !0,
          writable: !0
        }), e
      },
      set(e) {
        Object.defineProperty(this, "toString", {
          value: e,
          configurable: !0,
          writable: !0
        })
      }
    }))
  },
  at = b(`$ZodError`, it);
b(`$ZodError`, it, void 0, {
  Parent: Error
});

function ot(e, t, n) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === `__proto__` ? Object.defineProperty(e, t, {
    value: n(),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : e[t] = n()), e[t]
}

function st(e, t = e => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues) i.path.length > 0 ? ot(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
  return {
    formErrors: r,
    fieldErrors: n
  }
}

function ct(e, t = e => e.message) {
  let n = {
      _errors: []
    },
    r = (e, i = []) => {
      for (let a of e.issues)
        if (a.code === `invalid_union` && a.errors.length) a.errors.map(e => r({
          issues: e
        }, [...i, ...a.path]));
        else if (a.code === `invalid_key`) r({
        issues: a.issues
      }, [...i, ...a.path]);
      else if (a.code === `invalid_element`) r({
        issues: a.issues
      }, [...i, ...a.path]);
      else {
        let e = [...i, ...a.path];
        if (e.length === 0) n._errors.push(t(a));
        else {
          let r = n,
            i = 0;
          for (; i < e.length;) {
            let n = e[i],
              o = i === e.length - 1;
            if (n === `_errors`) {
              o && r._errors.push(t(a)), i++;
              continue
            }
            Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
              value: {
                _errors: []
              },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            let s = r[n];
            o && s._errors.push(t(a)), r = s, i++
          }
        }
      }
    };
  return r(e), n
}

function lt(e, t) {
  return {
    callee: t?.callee ?? e,
    Err: t?.Err
  }
}
var ut = e => {
    let t = (n, r, i, a) => {
      let o = i ? {
          ...i,
          async: !1
        } : {
          async: !1
        },
        s = n._zod.run({
          value: r,
          issues: []
        }, o);
      if (s instanceof Promise) throw new Ze;
      if (s.issues.length) {
        let n = new((a?.Err) ?? e)(s.issues.map(e => ke(e, o, S())));
        throw re(n, a?.callee ?? t), n
      }
      return s.value
    };
    return t
  },
  dt = e => {
    let t = async (n, r, i, a) => {
      let o = i ? {
          ...i,
          async: !0
        } : {
          async: !0
        },
        s = n._zod.run({
          value: r,
          issues: []
        }, o);
      if (s instanceof Promise && (s = await s), s.issues.length) {
        let n = new((a?.Err) ?? e)(s.issues.map(e => ke(e, o, S())));
        throw re(n, a?.callee ?? t), n
      }
      return s.value
    };
    return t
  },
  ft = e => (t, n, r) => {
    let i = r ? {
        ...r,
        async: !1
      } : {
        async: !1
      },
      a = t._zod.run({
        value: n,
        issues: []
      }, i);
    if (a instanceof Promise) throw new Ze;
    return a.issues.length ? pt(e, a.issues, i) : {
      success: !0,
      data: a.value
    }
  };

function pt(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return r || (r = new e(t.map(e => ke(e, n, S()))), t = void 0, n = void 0), r
    },
    set error(e) {
      r = e, t = void 0, n = void 0
    }
  }
}
var mt = e => async (t, n, r) => {
  let i = r ? {
      ...r,
      async: !0
    } : {
      async: !0
    },
    a = t._zod.run({
      value: n,
      issues: []
    }, i);
  return a instanceof Promise && (a = await a), a.issues.length ? pt(e, a.issues, i) : {
    success: !0,
    data: a.value
  }
}, ht = Symbol.for(`zod.compile.invalid`), gt = Symbol.for(`zod.compile.fallback`), _t = ((e, t, n) => {
  let r = e._zod.bag.validator;
  if (r !== void 0) {
    if (r(t) !== ht) return !0;
    if (r.definite === !0 && n === void 0) return !1
  }
  return vt(e, t, n)
});

function vt(e, t, n) {
  let r = n ? {
      ...n,
      async: !1,
      abortEarly: !0
    } : {
      async: !1,
      abortEarly: !0
    },
    i = e._zod.bag.fallbackRun,
    a;
  if (i ? (r[gt] = !0, a = i({
      value: t,
      issues: []
    }, r)) : a = e._zod.run({
      value: t,
      issues: []
    }, r), a instanceof Promise) throw new Ze;
  return a.issues.length === 0
}
var yt = async (e, t, n) => {
  let r = n ? {
      ...n,
      async: !0,
      abortEarly: !0
    } : {
      async: !0,
      abortEarly: !0
    },
    i = e._zod.run({
      value: t,
      issues: []
    }, r);
  return i instanceof Promise && (i = await i), i.issues.length === 0
}, bt = e => {
  let t = ut(e),
    n = (e, r, i, a) => {
      let o = i ? {
        ...i,
        direction: `backward`
      } : {
        direction: `backward`
      };
      return t(e, r, o, lt(n, a))
    };
  return n
}, xt = e => {
  let t = ut(e),
    n = (e, r, i, a) => t(e, r, i, lt(n, a));
  return n
}, St = e => {
  let t = dt(e),
    n = async (e, r, i, a) => {
      let o = i ? {
        ...i,
        direction: `backward`
      } : {
        direction: `backward`
      };
      return await t(e, r, o, lt(n, a))
    };
  return n
}, Ct = e => {
  let t = dt(e),
    n = async (e, r, i, a) => await t(e, r, i, lt(n, a));
  return n
}, wt = e => (t, n, r) => {
  let i = r ? {
    ...r,
    direction: `backward`
  } : {
    direction: `backward`
  };
  return ft(e)(t, n, i)
}, Tt = e => (t, n, r) => ft(e)(t, n, r), Et = e => async (t, n, r) => {
  let i = r ? {
    ...r,
    direction: `backward`
  } : {
    direction: `backward`
  };
  return mt(e)(t, n, i)
}, Dt = e => async (t, n, r) => mt(e)(t, n, r), Ot = /^[cC][0-9a-z]{6,}$/, kt = /^[0-9a-z]+$/, At = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, jt = /^[0-9a-vA-V]{20}$/, Mt = /^[A-Za-z0-9]{27}$/, Nt = /^[a-zA-Z0-9_-]{21}$/;

function Pt(e) {
  return RegExp(`^[a-zA-Z0-9_-]{${e}}$`)
}
var Ft = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  It = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  Lt = e => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Rt = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  zt = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;

function Bt() {
  return new RegExp(zt, `u`)
}
var Vt = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Ht = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Ut = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  Wt = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Gt = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  Kt = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
  qt = /^https?$/,
  Jt = /^\+[1-9]\d{6,14}$/,
  Yt = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;

function Xt(e) {
  return RegExp(`^${e}$`)
}
var Zt = Xt(Yt);

function Qt(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number` ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`
}

function $t(e) {
  return RegExp(`^${Qt(e)}$`)
}

function en(e) {
  let t = [`Z`];
  e.offset && t.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  let n = `${Qt({precision:e.precision,seconds:!0})}(?:${t.join(`|`)})`,
    r = e.local ? `${n}|${Qt({precision:e.precision})}` : n;
  return RegExp(`^${Yt}T(?:${r})$`)
}
var tn = /^[\s\S]{0,}$/,
  nn = /^-?\d+$/,
  rn = /^-?\d+(?:\.\d+)?$/,
  an = /^(?:true|false)$/i,
  on = /^[^A-Z]*$/,
  sn = /^[^a-z]*$/,
  C = b(`$ZodCheck`, (e, t) => {
    var n;
    e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = [])
  }),
  cn = e => {
    let t = e.value;
    return !s(t) && t.length !== void 0
  },
  ln = {
    number: `number`,
    bigint: `bigint`,
    object: `date`
  },
  un = b(`$ZodCheckLessThan`, (e, t) => {
    C.init(e, t);
    let n = ln[typeof t.value];
    e._zod.check = r => {
      (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
        origin: ln[typeof r.value] ?? n,
        code: `too_big`,
        maximum: typeof t.value == `object` ? t.value.getTime() : t.value,
        input: r.value,
        inclusive: t.inclusive,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  dn = b(`$ZodCheckGreaterThan`, (e, t) => {
    C.init(e, t);
    let n = ln[typeof t.value];
    e._zod.check = r => {
      (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
        origin: ln[typeof r.value] ?? n,
        code: `too_small`,
        minimum: typeof t.value == `object` ? t.value.getTime() : t.value,
        input: r.value,
        inclusive: t.inclusive,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  fn = b(`$ZodCheckMultipleOf`, (e, t) => {
    C.init(e, t), e._zod.check = n => {
      if (typeof n.value != typeof t.value) throw Error(`Cannot mix number and bigint in multiple_of check.`);
      (typeof n.value == `bigint` ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : l(n.value, t.value) === 0) || n.issues.push({
        origin: typeof n.value,
        code: `not_multiple_of`,
        divisor: t.value,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  pn = b(`$ZodCheckNumberFormat`, (e, t) => {
    C.init(e, t), t.format = t.format || `float64`;
    let n = t.format?.includes(`int`),
      r = n ? `int` : `number`,
      [i, a] = pe[t.format];
    e._zod.check = o => {
      let s = o.value;
      if (n) {
        if (!Number.isInteger(s)) {
          o.issues.push({
            expected: r,
            format: t.format,
            code: `invalid_type`,
            continue: !1,
            input: s,
            inst: e
          });
          return
        }
        if (!Number.isSafeInteger(s)) {
          s > 0 ? o.issues.push({
            input: s,
            code: `too_big`,
            maximum: 2 ** 53 - 1,
            note: `Integers must be within the safe integer range.`,
            inst: e,
            origin: r,
            inclusive: !0,
            continue: !t.abort
          }) : o.issues.push({
            input: s,
            code: `too_small`,
            minimum: -(2 ** 53 - 1),
            note: `Integers must be within the safe integer range.`,
            inst: e,
            origin: r,
            inclusive: !0,
            continue: !t.abort
          });
          return
        }
      }
      s < i && o.issues.push({
        origin: `number`,
        input: s,
        code: `too_small`,
        minimum: i,
        inclusive: !0,
        inst: e,
        continue: !t.abort
      }), s > a && o.issues.push({
        origin: `number`,
        input: s,
        code: `too_big`,
        maximum: a,
        inclusive: !0,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  mn = b(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    C.init(e, t), (n = e._zod.def).when ?? (n.when = cn), e._zod.check = n => {
      let r = n.value,
        i = r.length;
      if ((typeof r == `string` && i > t.maximum ? je(r) : i) <= t.maximum) return;
      let a = Me(r);
      n.issues.push({
        origin: a,
        code: `too_big`,
        maximum: t.maximum,
        inclusive: !0,
        input: r,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  hn = b(`$ZodCheckMinLength`, (e, t) => {
    var n;
    C.init(e, t), (n = e._zod.def).when ?? (n.when = cn), e._zod.check = n => {
      let r = n.value,
        i = r.length;
      if ((typeof r == `string` && i >= t.minimum && i < t.minimum * 2 ? je(r) : i) >= t.minimum) return;
      let a = Me(r);
      n.issues.push({
        origin: a,
        code: `too_small`,
        minimum: t.minimum,
        inclusive: !0,
        input: r,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  gn = b(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    C.init(e, t), (n = e._zod.def).when ?? (n.when = cn), e._zod.check = n => {
      let r = n.value,
        i = r.length,
        a = typeof r == `string` && i >= t.length && i <= t.length * 2 ? je(r) : i;
      if (a === t.length) return;
      let o = Me(r),
        s = a > t.length;
      n.issues.push({
        origin: o,
        ...s ? {
          code: `too_big`,
          maximum: t.length
        } : {
          code: `too_small`,
          minimum: t.length
        },
        inclusive: !0,
        exact: !0,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  _n = b(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    C.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = n => {
      t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
        origin: `string`,
        code: `invalid_format`,
        format: t.format,
        input: n.value,
        ...t.pattern ? {
          pattern: t.pattern.toString()
        } : {},
        inst: e,
        continue: !t.abort
      })
    }) : (r = e._zod).check ?? (r.check = () => {})
  }),
  vn = b(`$ZodCheckRegex`, (e, t) => {
    _n.init(e, t), e._zod.check = n => {
      t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
        origin: `string`,
        code: `invalid_format`,
        format: `regex`,
        input: n.value,
        pattern: t.pattern.toString(),
        inst: e,
        continue: !t.abort
      })
    }
  }),
  yn = b(`$ZodCheckLowerCase`, (e, t) => {
    t.pattern ??= on, _n.init(e, t)
  }),
  bn = b(`$ZodCheckUpperCase`, (e, t) => {
    t.pattern ??= sn, _n.init(e, t)
  }),
  xn = b(`$ZodCheckIncludes`, (e, t) => {
    C.init(e, t);
    let n = le(t.includes);
    t.pattern = new RegExp(typeof t.position == `number` ? `^.{${t.position},}${n}` : n), e._zod.check = n => {
      n.value.includes(t.includes, t.position) || n.issues.push({
        origin: `string`,
        code: `invalid_format`,
        format: `includes`,
        includes: t.includes,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  Sn = b(`$ZodCheckStartsWith`, (e, t) => {
    C.init(e, t);
    let n = RegExp(`^${le(t.prefix)}.*`);
    t.pattern ??= n, e._zod.check = n => {
      n.value.startsWith(t.prefix) || n.issues.push({
        origin: `string`,
        code: `invalid_format`,
        format: `starts_with`,
        prefix: t.prefix,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  Cn = b(`$ZodCheckEndsWith`, (e, t) => {
    C.init(e, t);
    let n = RegExp(`.*${le(t.suffix)}$`);
    t.pattern ??= n, e._zod.check = n => {
      n.value.endsWith(t.suffix) || n.issues.push({
        origin: `string`,
        code: `invalid_format`,
        format: `ends_with`,
        suffix: t.suffix,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  wn = b(`$ZodCheckOverwrite`, (e, t) => {
    C.init(e, t), e._zod.check = e => {
      e.value = t.tx(e.value)
    }
  }),
  Tn = class {
    constructor(e = [], t = {}) {
      this.content = [], this.indent = 0, this.args = e, this.closed = t
    }
    indented(e) {
      this.indent += 1;
      try {
        e(this)
      } finally {
        --this.indent
      }
    }
    write(e) {
      if (typeof e == `function`) {
        e(this, {
          execution: `sync`
        }), e(this, {
          execution: `async`
        });
        return
      }
      let t = e.split(`
`).filter(e => e),
        n = Math.min(...t.map(e => e.length - e.trimStart().length)),
        r = t.map(e => e.slice(n)).map(e => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e)
    }
    compile() {
      let e = Function,
        t = this?.content ?? [``];
      return new e(...Object.keys(this.closed), `return function (${this.args.join(`, `)}) {\n${t.join(`
`)}\n};`)(...Object.values(this.closed))
    }
  },
  En = {
    major: 4,
    minor: 6,
    patch: 7
  },
  w = b(`$ZodType`, (e, t) => {
    var n;
    e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = En;
    let r = e._zod.def.checks,
      i = e._zod.traits.has(`$ZodCheck`) ? [e, ...r ?? []] : r?.length ? [...r] : [];
    for (let t of i)
      for (let n of t._zod.onattach) n(e);
    if (i.length === 0)(n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse
    });
    else {
      let t = (t, n, r) => {
          if (t.memo) return t;
          let i = v(t),
            a;
          for (let o of n) {
            if (o._zod.def.when) {
              if (we(t) || !o._zod.def.when(t)) continue
            } else if (i) continue;
            let n = t.issues.length,
              s = o._zod.check(t);
            if (s instanceof Promise && r?.async === !1) throw new Ze;
            if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
              await s, t.issues.length !== n && (Oe(t.issues, n, e), i ||= v(t, n))
            });
            else {
              if (t.issues.length === n) continue;
              Oe(t.issues, n, e), i ||= v(t, n)
            }
          }
          return a ? a.then(() => t) : t
        },
        n = (n, r, a) => {
          if (v(n)) return n.aborted = !0, n;
          let o = t(r, i, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new Ze;
            return o.then(t => e._zod.parse(t, a))
          }
          return e._zod.parse(o, a)
        };
      e._zod.run = (r, a) => {
        if (a.skipChecks) return e._zod.parse(r, a);
        if (a.direction === `backward`) {
          let t = e._zod.parse({
            value: r.value,
            issues: []
          }, {
            ...a,
            skipChecks: !0
          });
          return t instanceof Promise ? t.then(e => n(e, r, a)) : n(t, r, a)
        }
        let o = e._zod.parse(r, a);
        if (o instanceof Promise) {
          if (a.async === !1) throw new Ze;
          return o.then(e => t(e, i, a))
        }
        return t(o, i, a)
      }
    }
  }, {
    get "~standard"() {
      return Le(this, `~standard`, kn(this))
    },
    set "~standard"(e) {
      Ie(this, `~standard`, e)
    }
  }),
  Dn = (e, t) => e.issues.length ? {
    issues: e.issues.map(e => ke(e, t, S()))
  } : {
    value: e.value
  };
async function On(e, t) {
  let n = {
    async: !0
  };
  return Dn(await e._zod.run({
    value: t,
    issues: []
  }, n), n)
}

function kn(e) {
  return {
    validate: t => {
      let n = {
        async: !1
      };
      try {
        let r = e._zod.run({
          value: t,
          issues: []
        }, n);
        if (!(r instanceof Promise)) return Dn(r, n)
      } catch {}
      return On(e, t)
    },
    vendor: `zod`,
    version: 1
  }
}
var An = b(`$ZodString`, (e, t) => {
    w.init(e, t), e._zod.pattern = t.pattern ?? tn, e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = String(n.value)
      } catch {}
      return typeof n.value == `string` || n.issues.push({
        expected: `string`,
        code: `invalid_type`,
        input: n.value,
        inst: e
      }), n
    }
  }),
  T = b(`$ZodStringFormat`, (e, t) => {
    _n.init(e, t), An.init(e, t)
  }),
  jn = b(`$ZodGUID`, (e, t) => {
    t.pattern ??= It, T.init(e, t)
  }),
  Mn = b(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = {
        v1: 1,
        v2: 2,
        v3: 3,
        v4: 4,
        v5: 5,
        v6: 6,
        v7: 7,
        v8: 8
      } [t.version];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= Lt(e)
    } else t.pattern ??= Lt();
    T.init(e, t)
  }),
  Nn = b(`$ZodEmail`, (e, t) => {
    t.pattern ??= Rt, T.init(e, t)
  });

function Pn(e) {
  try {
    return typeof URL < `u` && typeof URL.canParse == `function` ? URL.canParse(e) : (new URL(e), !0)
  } catch {
    return !1
  }
}

function Fn(e, t) {
  return !(`normalize` in t) && !(`hostname` in t) && !(`protocol` in t) ? Pn(e) || 2 : In(e, t)
}

function In(e, t) {
  if (!t.normalize && t.protocol?.source === qt.source && !/^https?:\/\//i.test(e)) return 1;
  try {
    if (typeof URL < `u`) {
      let t = URL;
      if (typeof t.parse == `function`) return t.parse(e) ?? 2
    }
    return new URL(e)
  } catch {
    return 2
  }
}
var Ln = /[\t\n\r]/g;

function Rn(e) {
  return e.replace(Ln, ``)
}

function zn(e, t) {
  return t.lastIndex = 0, t.test(e.hostname)
}

function Bn(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(`:`) ? e.protocol.slice(0, -1) : e.protocol)
}
var Vn = b(`$ZodURL`, (e, t) => {
    T.init(e, t), e._zod.check = n => {
      try {
        let r = n.value.trim(),
          i = Fn(r, t);
        if (i === 1) {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            note: `Invalid URL format`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
          return
        }
        if (i === 2) {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
          return
        }
        if (i === !0) {
          n.value = Rn(r);
          return
        }
        t.hostname && !zn(i, t.hostname) && n.issues.push({
          code: `invalid_format`,
          format: `url`,
          note: `Invalid hostname`,
          pattern: t.hostname.source,
          input: n.value,
          inst: e,
          continue: !t.abort
        }), t.protocol && !Bn(i, t.protocol) && n.issues.push({
          code: `invalid_format`,
          format: `url`,
          note: `Invalid protocol`,
          pattern: t.protocol.source,
          input: n.value,
          inst: e,
          continue: !t.abort
        }), n.value = t.normalize ? i.href : Rn(r);
        return
      } catch {
        n.issues.push({
          code: `invalid_format`,
          format: `url`,
          input: n.value,
          inst: e,
          continue: !t.abort
        })
      }
    }
  }),
  Hn = b(`$ZodEmoji`, (e, t) => {
    t.pattern ??= Bt(), T.init(e, t)
  }),
  Un = b(`$ZodNanoID`, (e, t) => {
    if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
    t.pattern ??= t.length === void 0 ? Nt : Pt(t.length), T.init(e, t)
  }),
  Wn = b(`$ZodCUID`, (e, t) => {
    t.pattern ??= Ot, T.init(e, t)
  }),
  Gn = b(`$ZodCUID2`, (e, t) => {
    t.pattern ??= kt, T.init(e, t)
  }),
  Kn = b(`$ZodULID`, (e, t) => {
    t.pattern ??= At, T.init(e, t)
  }),
  qn = b(`$ZodXID`, (e, t) => {
    t.pattern ??= jt, T.init(e, t)
  }),
  Jn = b(`$ZodKSUID`, (e, t) => {
    t.pattern ??= Mt, T.init(e, t)
  }),
  Yn = b(`$ZodISODateTime`, (e, t) => {
    t.pattern ??= en(t), T.init(e, t)
  }),
  Xn = b(`$ZodISODate`, (e, t) => {
    t.pattern ??= Zt, T.init(e, t)
  }),
  Zn = b(`$ZodISOTime`, (e, t) => {
    t.pattern ??= $t(t), T.init(e, t)
  }),
  Qn = b(`$ZodISODuration`, (e, t) => {
    t.pattern ??= Ft, T.init(e, t)
  }),
  $n = b(`$ZodIPv4`, (e, t) => {
    t.pattern ??= Vt, T.init(e, t)
  }),
  er = /^[0-9a-fA-F:.]+$/;

function tr(e) {
  return er.test(e) ? Pn(`http://[${e}]`) : !1
}
var nr = b(`$ZodIPv6`, (e, t) => {
    t.pattern ??= Ht, T.init(e, t), e._zod.check = n => {
      tr(n.value) || n.issues.push({
        code: `invalid_format`,
        format: `ipv6`,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  rr = b(`$ZodCIDRv4`, (e, t) => {
    t.pattern ??= Ut, T.init(e, t)
  });

function ir(e) {
  let t = e.split(`/`);
  if (t.length !== 2) return !1;
  let [n, r] = t;
  if (!r) return !1;
  let i = Number(r);
  return `${i}` !== r || i < 0 || i > 128 ? !1 : tr(n)
}
var ar = b(`$ZodCIDRv6`, (e, t) => {
  t.pattern ??= Wt, T.init(e, t), e._zod.check = n => {
    ir(n.value) || n.issues.push({
      code: `invalid_format`,
      format: `cidrv6`,
      input: n.value,
      inst: e,
      continue: !t.abort
    })
  }
});

function or(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return atob(e), !0
  } catch {
    return !1
  }
}
var sr = /^[0-9a-zA-Z+/]*={0,2}$/,
  cr = b(`$ZodBase64`, (e, t) => {
    t.pattern ??= sr, T.init(e, t), e._zod.check = n => {
      or(n.value) || n.issues.push({
        code: `invalid_format`,
        format: `base64`,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  lr = /^[A-Za-z0-9_-]*$/;

function ur(e) {
  if (!lr.test(e)) return !1;
  let t = e.replace(/[-_]/g, e => e === `-` ? `+` : `/`);
  return or(t.padEnd(Math.ceil(t.length / 4) * 4, `=`))
}
var dr = b(`$ZodBase64URL`, (e, t) => {
    t.pattern ??= lr, T.init(e, t), e._zod.check = n => {
      ur(n.value) || n.issues.push({
        code: `invalid_format`,
        format: `base64url`,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  fr = b(`$ZodE164`, (e, t) => {
    t.pattern ??= Jt, T.init(e, t)
  });

function pr(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(`typ` in i && i?.typ !== `JWT` || !i.alg || t && (!(`alg` in i) || i.alg !== t))
  } catch {
    return !1
  }
}
var mr = b(`$ZodJWT`, (e, t) => {
    T.init(e, t), e._zod.check = n => {
      pr(n.value, t.alg) || n.issues.push({
        code: `invalid_format`,
        format: `jwt`,
        input: n.value,
        inst: e,
        continue: !t.abort
      })
    }
  }),
  hr = b(`$ZodNumber`, (e, t) => {
    w.init(e, t), e._zod.pattern = rn, e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = Number(n.value)
      } catch {}
      let i = n.value;
      if (typeof i == `number` && !Number.isNaN(i) && Number.isFinite(i)) return n;
      let a = typeof i == `number` ? Number.isNaN(i) ? `NaN` : Number.isFinite(i) ? void 0 : String(i) : void 0;
      return n.issues.push({
        expected: `number`,
        code: `invalid_type`,
        input: i,
        inst: e,
        ...a ? {
          received: a
        } : {}
      }), n
    }
  }),
  gr = b(`$ZodNumberFormat`, (e, t) => {
    pn.init(e, t), hr.init(e, t)
  }),
  _r = b(`$ZodBoolean`, (e, t) => {
    w.init(e, t), e._zod.pattern = an, e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = !!n.value
      } catch {}
      let i = n.value;
      return typeof i == `boolean` || n.issues.push({
        expected: `boolean`,
        code: `invalid_type`,
        input: i,
        inst: e
      }), n
    }
  }),
  vr = b(`$ZodUnknown`, (e, t) => {
    w.init(e, t), e._zod.parse = e => e
  }),
  yr = b(`$ZodNever`, (e, t) => {
    w.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
      expected: `never`,
      code: `invalid_type`,
      input: t.value,
      inst: e
    }), t)
  });

function br(e, t) {
  let n = De(e._zod.def.checks);
  if (!n.length) return;
  let r = Math.min(...n.map(e => e[0])),
    i = e._zod.parse;
  e._zod.parse = (n, a) => {
    let o = t(n.value);
    if (o > r && !a?.skipChecks && a?.direction !== `backward`) {
      for (let [t, r] of De(e._zod.def.checks))
        if (o > t && r._zod.def.when(n)) {
          let t = n.issues.length;
          return r._zod.check(n), n.issues[t].continue = !1, Oe(n.issues, t, e), n
        }
    }
    return i(n, a)
  }
}
var xr = e => Array.isArray(e) ? e.length : -1;

function Sr(e, t, n) {
  e.issues.length && t.issues.push(...Te(n, e.issues)), t.value[n] = e.value
}
var Cr = b(`$ZodArray`, (e, t) => {
  w.init(e, t);
  let n = x.memoizer;
  n?.attach(e), e._zod.parse = (r, i) => {
    let a = r.value;
    if (!Array.isArray(a)) return r.issues.push({
      expected: `array`,
      code: `invalid_type`,
      input: a,
      inst: e
    }), r;
    r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
    let o = [],
      s = i?.abortEarly;
    for (let e = 0; e < a.length; e++) {
      let n = a[e],
        c = t.element._zod.run({
          value: n,
          issues: []
        }, i);
      if (c instanceof Promise) o.push(c.then(t => Sr(t, r, e)));
      else if (Sr(c, r, e), s && c.issues.length !== 0 && v(c)) break
    }
    return o.length ? Promise.all(o).then(() => r) : r
  }, br(e, xr)
});

function wr(e, t, n, r, i, a) {
  let o = n in r,
    s = a === `optional`;
  if (o || !s || i !== `optional`) {
    if (e.issues.length) {
      if (i !== void 0 && s && !o) return;
      t.issues.push(...Te(n, e.issues))
    }!o && i === void 0 ? e.issues.length || t.issues.push({
      code: `invalid_type`,
      expected: `nonoptional`,
      input: void 0,
      path: [n]
    }) : e.value === void 0 ? (o || i === `defaulted` && !s) && (t.value[n] = void 0) : t.value[n] = e.value
  }
}
var Tr = [];

function Er(e) {
  let t = Object.keys(e.shape),
    n = Object.getOwnPropertySymbols(e.shape),
    r = n.length ? n : Tr,
    i = r.length ? [...t, ...r] : t;
  for (let t of i)
    if (!e.shape?.[t]?._zod?.traits?.has(`$ZodType`)) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
  let a = fe(e.shape);
  return {
    ...e,
    allKeys: i,
    symbolKeys: r,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(a)
  }
}

function Dr(e, t, n, r, i, a, o) {
  let s = [],
    c = i.keySet,
    l = i.catchall._zod,
    u = l.def.type,
    d = l.optin,
    f = l.optout,
    p = 0;
  for (let i in t) {
    if (o && n.issues.length !== p) {
      if (v(n, p)) break;
      p = n.issues.length
    }
    if (c.has(i)) continue;
    if (i === `__proto__`) {
      u === `never` && s.push(i);
      continue
    }
    if (u === `never`) {
      s.push(i);
      continue
    }
    let a = l.run({
      value: t[i],
      issues: []
    }, r);
    a instanceof Promise ? e.push(a.then(e => wr(e, n, i, t, d, f))) : wr(a, n, i, t, d, f)
  }
  return s.length && n.issues.push({
    code: `unrecognized_keys`,
    keys: s,
    input: t,
    inst: a,
    continue: !0
  }), e.length ? Promise.all(e).then(() => n) : n
}
var Or = b(`$ZodObject`, (e, t) => {
    w.init(e, t);
    let n = Object.getOwnPropertyDescriptor(t, `shape`),
      r = n?.get ? n.get.raw : t.shape ?? {};
    if (r) {
      let e = () => {
        let n = {
          ...r
        };
        return Object.defineProperty(t, "shape", {
          value: n
        }), e.raw = n, n
      };
      e.raw = r, Object.defineProperty(t, "shape", {
        get: e
      })
    }
    let i = o(() => Er(t));
    y(e, `propValues`, e => {
      let t = e.def.shape,
        n = {};
      for (let e in t) {
        let r = t[e]._zod;
        if (r.values) {
          Object.prototype.hasOwnProperty.call(n, e) || u(n, e, new Set);
          for (let t of r.values) n[e].add(t);
          r.optin !== void 0 && n[e].add(void 0)
        }
      }
      return n
    });
    let a = ie,
      s = t.catchall,
      c, l = x.memoizer;
    l?.attach(e), e._zod.parse = (t, n) => {
      c ??= i.value;
      let r = t.value;
      if (!a(r)) return t.issues.push({
        expected: `object`,
        code: `invalid_type`,
        input: r,
        inst: e
      }), t;
      t.value = l ? l.alloc(e, t, {}, n) : {};
      let o = [],
        u = c.shape,
        d = n?.abortEarly,
        f = t.issues.length;
      for (let e of c.allKeys) {
        if (d && t.issues.length !== f) {
          if (v(t, f)) break;
          f = t.issues.length
        }
        if (e === `__proto__`) continue;
        let i = u[e],
          a = i._zod.optin,
          s = i._zod.optout,
          c = i._zod.run({
            value: r[e],
            issues: []
          }, n);
        c instanceof Promise ? o.push(c.then(n => wr(n, t, e, r, a, s))) : wr(c, t, e, r, a, s)
      }
      return s ? Dr(o, r, t, n, i.value, e, d === !0) : o.length ? Promise.all(o).then(() => t) : t
    }
  }),
  kr = b(`$ZodObjectJIT`, (e, t) => {
    Or.init(e, t);
    let n = e._zod.parse,
      r = o(() => Er(t)),
      i = x.memoizer,
      a = t => {
        let n = r.value,
          a = n.symbolKeys,
          o = new Tn([`payload`, `ctx`], {
            shape: t,
            inst: e,
            memo: i,
            syms: a
          }),
          s = e => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`,
          c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        o.write(`const input = payload.value;`);
        let l = Object.create(null),
          u = 0;
        for (let e of n.allKeys) l[e] = `key_${u++}`;
        o.write(i ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
        for (let e of n.allKeys) {
          if (e === `__proto__`) continue;
          let n = l[e],
            r = typeof e == `symbol` ? `syms[${a.indexOf(e)}]` : te(e),
            i = `${r} in input`,
            u = t[e],
            d = u?._zod?.optin,
            f = d !== void 0,
            p = u?._zod?.optout === `optional`;
          if (o.write(`const ${n} = ${s(r)};`), f && p) {
            let e = d === `optional` ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
            o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n,r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `)
          } else f ? (o.write(`
        if (${n}.issues.length) {${c(n,r)}
        }
      `), d === `defaulted` ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n,r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `)
        }
        return o.write(`payload.value = newResult;`), o.write(`return payload;`), o.compile()
      },
      s, c = ie,
      l = !x.jitless,
      u = l && ae.value,
      d = t.catchall,
      f;
    e._zod.parse = (i, o) => {
      f ??= r.value;
      let p = i.value;
      return c(p) ? l && u && o?.async === !1 && o.jitless !== !0 ? (s ||= a(t.shape), i = s(i, o), d ? Dr([], p, i, o, f, e, o?.abortEarly === !0) : i) : n(i, o) : (i.issues.push({
        expected: `object`,
        code: `invalid_type`,
        input: p,
        inst: e
      }), i)
    }
  });

function Ar(e, t, n, r) {
  for (let n of e)
    if (n.issues.length === 0) return t.value = n.value, t;
  let i = e.filter(e => !v(e));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: `invalid_union`,
    input: t.value,
    inst: n,
    errors: e.map(e => e.issues.map(e => ke(e, r, S())))
  }), t)
}
var jr = b(`$ZodUnion`, (e, t) => {
  w.init(e, t), y(e, `optin`, e => e.def.options.some(e => e._zod.optin === `defaulted`) ? `defaulted` : e.def.options.some(e => e._zod.optin !== void 0) ? `optional` : void 0), y(e, `optout`, e => e.def.options.some(e => e._zod.optout === `optional`) ? `optional` : void 0), y(e, `values`, e => {
    if (e.def.options.every(e => e._zod.values)) return new Set(e.def.options.flatMap(e => Array.from(e._zod.values)))
  }), y(e, `pattern`, e => {
    if (e.def.options.every(e => e._zod.pattern)) {
      let t = e.def.options.map(e => e._zod.pattern);
      return RegExp(`^(${t.map(e=>c(e.source)).join(`|`)})$`)
    }
  });
  let n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, i) => {
    if (n) return n(r, i);
    let a = !1,
      o = [];
    for (let e of t.options) {
      let t = e._zod.run({
        value: r.value,
        issues: []
      }, i);
      if (t instanceof Promise) o.push(t), a = !0;
      else {
        if (t.issues.length === 0) return t;
        o.push(t)
      }
    }
    return a ? Promise.all(o).then(t => Ar(t, r, e, i)) : Ar(o, r, e, i)
  }
});

function Mr(e) {
  let t = new Map;
  for (let n of e.options) {
    let r = n._zod.propValues?.[e.discriminator];
    if (!r || r.size === 0) throw Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
    for (let e of r)
      if (t.has(e)) {
        if (e !== void 0) throw Error(`Duplicate discriminator value "${String(e)}"`);
        t.set(e, null)
      } else t.set(e, n)
  }
  return t
}
var Nr = b(`$ZodDiscriminatedUnion`, (e, t) => {
    t.inclusive = !1, jr.init(e, t);
    let n = e._zod.parse;
    y(e, `propValues`, e => {
      let t = {},
        n = 0;
      for (let r of e.def.options) {
        let i = r._zod.propValues;
        if (!i || Object.keys(i).length === 0) throw Error(`Invalid discriminated union option at index "${e.def.options.indexOf(r)}"`);
        i[e.def.discriminator]?.has(void 0) && n++;
        for (let [e, n] of Object.entries(i)) {
          Object.prototype.hasOwnProperty.call(t, e) || u(t, e, new Set);
          for (let r of n) t[e].add(r)
        }
      }
      return !e.def.unionFallback && n > 1 && t[e.def.discriminator]?.delete(void 0), t
    }), t.options.forEach((e, n) => {
      let r = d(e._zod.def);
      if (r && !Object.prototype.hasOwnProperty.call(r, t.discriminator)) throw Error(`Invalid discriminated union option at index "${n}"`)
    });
    let r = o(() => Mr(t));
    e._zod.parse = (i, a) => {
      let o = i.value;
      if (!ie(o)) return i.issues.push({
        code: `invalid_type`,
        expected: `object`,
        input: o,
        inst: e
      }), i;
      let s = o?.[t.discriminator],
        c = r.value.get(s);
      return c && (s !== void 0 || a.direction !== `backward`) ? c._zod.run(i, a) : t.unionFallback || a.direction === `backward` ? n(i, a) : (i.issues.push({
        code: `invalid_union`,
        errors: [],
        note: `No matching discriminator`,
        discriminator: t.discriminator,
        options: Array.from(r.value.keys()).filter(e => r.value.get(e) !== null),
        input: o,
        path: [t.discriminator],
        inst: e
      }), i)
    }
  }),
  Pr = b(`$ZodIntersection`, (e, t) => {
    w.init(e, t), e._zod.parse = (e, n) => {
      let r = e.value,
        i = t.left._zod.run({
          value: r,
          issues: []
        }, n),
        a = t.right._zod.run({
          value: r,
          issues: []
        }, n);
      return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Ir(e, t, n)) : Ir(e, i, a)
    }
  });

function Fr(e, t) {
  if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (oe(e) && oe(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter(e => n.indexOf(e) !== -1),
      i = {
        ...e,
        ...t
      };
    Object.prototype.hasOwnProperty.call(i, `__proto__`) && delete i.__proto__;
    for (let n of r) {
      if (n === `__proto__`) continue;
      let r = Fr(e[n], t[n]);
      if (!r.valid) return {
        valid: !1,
        mergeErrorPath: [n, ...r.mergeErrorPath]
      };
      i[n] = r.data
    }
    return {
      valid: !0,
      data: i
    }
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return {
      valid: !1,
      mergeErrorPath: []
    };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = Fr(i, a);
      if (!o.valid) return {
        valid: !1,
        mergeErrorPath: [r, ...o.mergeErrorPath]
      };
      n.push(o.data)
    }
    return {
      valid: !0,
      data: n
    }
  }
  return {
    valid: !1,
    mergeErrorPath: []
  }
}

function Ir(e, t, n) {
  let r = new Map,
    i, a = new Map,
    o = (e, t) => {
      let n;
      if (e.code === `unrecognized_keys` && !e.path?.length) i ??= e, n = e.keys;
      else if (e.code === `invalid_key` && e.origin === `record` && e.path?.length === 1) {
        let t = String(e.path[0]);
        a.has(t) || a.set(t, e), n = [t]
      } else return !1;
      for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
      return !0
    };
  for (let n of t.issues) o(n, `l`) || e.issues.push(n);
  for (let t of n.issues) o(t, `r`) || e.issues.push(t);
  let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if (s.length) {
    let t = i ? s.filter(e => i.keys.includes(e)) : [];
    t.length && e.issues.push({
      ...i,
      keys: t
    });
    for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n))
  }
  let c = Fr(t.value, n.value);
  if (!c.valid) {
    if (v(e)) return e;
    throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)
  }
  return e.value = c.data, e
}
var Lr = b(`$ZodTuple`, (e, t) => {
  w.init(e, t);
  let n = t.items,
    r = x.memoizer;
  r?.attach(e), e._zod.parse = (i, a) => {
    let o = i.value;
    if (!Array.isArray(o)) return i.issues.push({
      input: o,
      inst: e,
      expected: `tuple`,
      code: `invalid_type`
    }), i;
    i.value = r ? r.alloc(e, i, [], a) : [];
    let s = [],
      c = Rr(n, `optin`),
      l = Rr(n, `optout`);
    if (!t.rest) {
      if (o.length < c) return i.issues.push({
        code: `too_small`,
        minimum: c,
        inclusive: !0,
        input: o,
        inst: e,
        origin: `array`
      }), i;
      o.length > n.length && i.issues.push({
        code: `too_big`,
        maximum: n.length,
        inclusive: !0,
        input: o,
        inst: e,
        origin: `array`
      })
    }
    let u = Array(n.length),
      d = t.rest ? a?.abortEarly : void 0,
      f = !1;
    for (let e = 0; e < n.length; e++) {
      let t = n[e]._zod.run({
        value: o[e],
        issues: []
      }, a);
      t instanceof Promise ? s.push(t.then(t => {
        u[e] = t
      })) : (u[e] = t, d && !f && t.issues.length && (f = v(t)))
    }
    if (t.rest && !f) {
      let e = n.length - 1,
        r = o.slice(n.length),
        c = i.issues.length;
      for (let n of r) {
        if (d && i.issues.length !== c) {
          if (v(i, c)) break;
          c = i.issues.length
        }
        e++;
        let r = t.rest._zod.run({
          value: n,
          issues: []
        }, a);
        r instanceof Promise ? s.push(r.then(t => zr(t, i, e))) : zr(r, i, e)
      }
    }
    return s.length ? Promise.all(s).then(() => Br(u, i, n, o, l)) : Br(u, i, n, o, l)
  }
});

function Rr(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    if (!(t === `optin` ? e[n]._zod.optin !== void 0 : e[n]._zod.optout === `optional`)) return n + 1;
  return 0
}

function zr(e, t, n) {
  e.issues.length && t.issues.push(...Te(n, e.issues)), t.value[n] = e.value
}

function Br(e, t, n, r, i) {
  for (let a = 0; a < n.length; a++) {
    let o = e[a],
      s = a < r.length;
    if (!s && a >= i && n[a]._zod.optin === `optional`) {
      t.value.length = a;
      break
    }
    if (o.issues.length) {
      if (!s && a >= i) {
        t.value.length = a;
        break
      }
      t.issues.push(...Te(a, o.issues))
    }
    t.value[a] = o.value
  }
  for (let e = t.value.length - 1; e >= r.length && n[e]._zod.optout === `optional` && t.value[e] === void 0; e--) t.value.length = e;
  return t
}
var Vr = b(`$ZodRecord`, (e, t) => {
    w.init(e, t);
    let n = x.memoizer;
    n?.attach(e), e._zod.parse = (r, i) => {
      let a = r.value;
      if (!oe(a)) return r.issues.push({
        expected: `record`,
        code: `invalid_type`,
        input: a,
        inst: e
      }), r;
      let o = [],
        s = t.keyType._zod.values;
      if (s && !t.partial) {
        r.value = n ? n.alloc(e, r, {}, i) : {};
        let c = new Set;
        for (let n of s)
          if (typeof n == `string` || typeof n == `number` || typeof n == `symbol`) {
            if (c.add(typeof n == `number` ? n.toString() : n), n === `__proto__`) continue;
            let s = t.keyType._zod.run({
              value: n,
              issues: []
            }, i);
            if (s instanceof Promise) throw Error(`Async schemas not supported in object keys currently`);
            if (s.issues.length) {
              r.issues.push({
                code: `invalid_key`,
                origin: `record`,
                issues: s.issues.map(e => ke(e, i, S())),
                input: n,
                path: [n],
                inst: e
              });
              continue
            }
            let l = s.value;
            if (l === `__proto__`) continue;
            let u = t.valueType._zod.run({
              value: a[n],
              issues: []
            }, i);
            u instanceof Promise ? o.push(u.then(e => {
              e.issues.length && r.issues.push(...Te(n, e.issues)), r.value[l] = e.value
            })) : (u.issues.length && r.issues.push(...Te(n, u.issues)), r.value[l] = u.value)
          } let l;
        for (let e in a)
          if (!c.has(e)) {
            if (t.mode === `loose`) {
              if (e === `__proto__`) continue;
              r.value[e] = a[e]
            } else l ??= [], l.push(e)
          } l && l.length > 0 && r.issues.push({
          code: `unrecognized_keys`,
          input: a,
          inst: e,
          keys: l,
          continue: !0
        })
      } else {
        r.value = n ? n.alloc(e, r, {}, i) : {};
        let c;
        for (let n of Reflect.ownKeys(a)) {
          if (n === `__proto__` || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
          let l = t.keyType._zod.run({
            value: n,
            issues: []
          }, i);
          if (l instanceof Promise) throw Error(`Async schemas not supported in object keys currently`);
          if (typeof n == `string` && rn.test(n) && l.issues.length) {
            let e = t.keyType._zod.run({
              value: Number(n),
              issues: []
            }, i);
            if (e instanceof Promise) throw Error(`Async schemas not supported in object keys currently`);
            e.issues.length === 0 && (l = e)
          }
          if (l.issues.length) {
            t.mode === `loose` ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
              code: `invalid_key`,
              origin: `record`,
              issues: l.issues.map(e => ke(e, i, S())),
              input: n,
              path: [n],
              inst: e
            });
            continue
          }
          let u = l.value;
          if (u === `__proto__`) continue;
          let d = t.valueType._zod.run({
            value: a[n],
            issues: []
          }, i);
          d instanceof Promise ? o.push(d.then(e => {
            e.issues.length && r.issues.push(...Te(n, e.issues)), r.value[u] = e.value
          })) : (d.issues.length && r.issues.push(...Te(n, d.issues)), r.value[u] = d.value)
        }
        c && c.length > 0 && r.issues.push({
          code: `unrecognized_keys`,
          input: a,
          inst: e,
          keys: c,
          continue: !0
        })
      }
      return o.length ? Promise.all(o).then(() => r) : r
    }
  }),
  Hr = b(`$ZodEnum`, (e, t) => {
    w.init(e, t);
    let r = n(t.entries),
      i = new Set(r);
    e._zod.values = i, y(e, `pattern`, e => {
      let t = n(e.def.entries).filter(e => ce.has(typeof e));
      return RegExp(t.length ? `^(${t.map(e=>le(e.toString())).join(`|`)})$` : `^[^\\s\\S]$`)
    }), e._zod.parse = (t, n) => {
      let a = t.value;
      return i.has(a) || t.issues.push({
        code: `invalid_value`,
        values: r,
        input: a,
        inst: e
      }), t
    }
  }),
  Ur = b(`$ZodLiteral`, (e, t) => {
    w.init(e, t);
    let n = new Set(t.values);
    e._zod.values = n, y(e, `pattern`, e => {
      let t = e.def.values;
      return RegExp(t.length ? `^(${t.map(e=>typeof e==`string`?le(e):e?le(e.toString()):String(e)).join(`|`)})$` : `^[^\\s\\S]$`)
    }), e._zod.parse = (r, i) => {
      let a = r.value;
      return n.has(a) || r.issues.push({
        code: `invalid_value`,
        values: t.values,
        input: a,
        inst: e
      }), r
    }
  }),
  Wr = b(`$ZodTransform`, (e, t) => {
    w.init(e, t), e._zod.optin = `optional`, x.memoizer?.guard(e), e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new Qe(e.constructor.name);
      let i = t.transform(n.value, n);
      if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then(e => (n.value = e, n));
      if (i instanceof Promise) throw new Ze;
      return n.value = i, n
    }
  });

function Gr(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e
}
var Kr = b(`$ZodOptional`, (e, t) => {
    w.init(e, t), y(e, `optin`, e => e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`), e._zod.optout = `optional`, y(e, `values`, e => {
      let t = e.def.innerType._zod.values;
      return t ? new Set([...t, void 0]) : void 0
    }), y(e, `pattern`, e => {
      let t = e.def.innerType._zod.pattern;
      return t ? RegExp(`^(${c(t.source)})?$`) : void 0
    }), e._zod.parse = (e, n) => {
      if (e.value === void 0) {
        if (t.innerType._zod.optin !== `defaulted`) return e;
        let r = t.innerType._zod.run({
          value: e.value,
          issues: []
        }, n);
        return r instanceof Promise ? r.then(t => Gr(e, t)) : Gr(e, r)
      }
      return t.innerType._zod.run(e, n)
    }
  }),
  qr = b(`$ZodExactOptional`, (e, t) => {
    Kr.init(e, t), y(e, `values`, e => e.def.innerType._zod.values), y(e, `pattern`, e => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n)
  }),
  Jr = b(`$ZodNullable`, (e, t) => {
    w.init(e, t), y(e, `optin`, e => e.def.innerType._zod.optin), y(e, `optout`, e => e.def.innerType._zod.optout), y(e, `pattern`, e => {
      let t = e.def.innerType._zod.pattern;
      return t ? RegExp(`^(${c(t.source)}|null)$`) : void 0
    }), y(e, `values`, e => e.def.innerType._zod.values ? new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n)
  }),
  Yr = b(`$ZodDefault`, (e, t) => {
    w.init(e, t), e._zod.optin = `defaulted`, y(e, `values`, e => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      if (e.value === void 0) return e.value = t.defaultValue, e;
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(e => Xr(e, t)) : Xr(r, t)
    }
  });

function Xr(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e
}
var Zr = b(`$ZodPrefault`, (e, t) => {
    w.init(e, t), e._zod.optin = `defaulted`, y(e, `values`, e => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === `backward` || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n))
  }),
  Qr = b(`$ZodNonOptional`, (e, t) => {
    w.init(e, t), y(e, `values`, e => {
      let t = e.def.innerType._zod.values;
      return t ? new Set([...t].filter(e => e !== void 0)) : void 0
    }), e._zod.parse = (n, r) => {
      let i = t.innerType._zod.run(n, r);
      return i instanceof Promise ? i.then(t => $r(t, e)) : $r(i, e)
    }
  });

function $r(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: `invalid_type`,
    expected: `nonoptional`,
    input: e.value,
    inst: t
  }), e
}

function ei(e, t, n, r) {
  return t.issues.length ? (e.value = n.catchValue({
    ...t,
    value: e.value,
    error: {
      issues: t.issues.map(e => ke(e, r, S()))
    },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e)
}
var ti = b(`$ZodCatch`, (e, t) => {
    w.init(e, t), y(e, `optin`, e => e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`), y(e, `optout`, e => e.def.innerType._zod.optout), y(e, `values`, e => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run({
        value: e.value,
        issues: []
      }, n);
      return r instanceof Promise ? r.then(r => ei(e, r, t, n)) : ei(e, r, t, n)
    }
  }),
  ni = b(`$ZodPipe`, (e, t) => {
    w.init(e, t), y(e, `values`, e => e.def.in._zod.values), y(e, `optin`, e => e.def.in._zod.optin), y(e, `optout`, e => e.def.out._zod.optout), y(e, `propValues`, e => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
      if (n.direction === `backward`) {
        let r = t.out._zod.run(e, n);
        return r instanceof Promise ? r.then(e => ri(e, t.in, n)) : ri(r, t.in, n)
      }
      let r = t.in._zod.run(e, n);
      return r instanceof Promise ? r.then(e => ri(e, t.out, n)) : ri(r, t.out, n)
    }
  });

function ri(e, t, n) {
  return e.issues.some(e => e.code !== `unrecognized_keys`) ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, n)
}
var ii = b(`$ZodReadonly`, (e, t) => {
  w.init(e, t), y(e, `propValues`, e => e.def.innerType._zod.propValues), y(e, `values`, e => e.def.innerType._zod.values), y(e, `optin`, e => e.def.innerType?._zod?.optin), y(e, `optout`, e => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
    if (n.direction === `backward`) return t.innerType._zod.run(e, n);
    let r = t.innerType._zod.run(e, n);
    return r instanceof Promise ? r.then(ai) : ai(r)
  }
});

function ai(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e
}
var oi = b(`$ZodCustom`, (e, t) => {
  C.init(e, t), w.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = n => {
    let r = n.value,
      i = t.fn(r);
    if (i instanceof Promise) return i.then(t => si(t, n, r, e));
    si(i, n, r, e)
  }
});

function si(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...r._zod.def.path ?? []],
      continue: !r._zod.def.abort
    };
    r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Pe(e))
  }
}
var ci = class extends Error {
    constructor() {
      super(`Cannot parse a reference cycle that closes through a transform`), this.name = `ZodCyclicError`
    }
  },
  li = `~memo`,
  ui = [];

function di(e) {
  return typeof e == `object` && !!e
}

function fi(e) {
  return e.map(e => e.path ? {
    ...e,
    path: e.path.slice()
  } : {
    ...e
  })
}
var pi = new WeakMap,
  mi = 0,
  hi = 1,
  gi = 2;

function _i(e, t, n) {
  let r = pi.get(e);
  if (r !== void 0) return r ? gi : mi;
  if (t.has(e)) return gi;
  t.add(e);
  let i = mi,
    a = e => {
      if (i !== gi && e?._zod) {
        let r = _i(e, t, n);
        r > i && (i = r)
      }
    },
    o = (e, r) => {
      let i = mi;
      for (let a of Reflect.ownKeys(e)) {
        let o = Object.getOwnPropertyDescriptor(e, a);
        if (r && !o.enumerable) continue;
        let s = o.get ? hi : o.value?._zod ? _i(o.value, t, n) : mi;
        s > i && (i = s)
      }
      return i
    },
    s = e => {
      e > i && (i = e)
    },
    c = e._zod.def;
  switch (c.type) {
    case `object`: {
      let e = d(c);
      s(e ? o(e, !0) : hi), a(c.catchall);
      break
    }
    case `array`:
      a(c.element);
      break;
    case `tuple`:
      for (let e of c.items) a(e);
      a(c.rest);
      break;
    case `record`:
    case `map`:
      a(c.keyType), a(c.valueType);
      break;
    case `set`:
      a(c.valueType);
      break;
    case `union`:
      for (let e of c.options) a(e);
      break;
    case `intersection`:
      a(c.left), a(c.right);
      break;
    case `optional`:
    case `nullable`:
    case `default`:
    case `prefault`:
    case `catch`:
    case `readonly`:
    case `nonoptional`:
    case `promise`:
    case `success`:
      a(c.innerType);
      break;
    case `pipe`:
      a(c.in), a(c.out);
      break;
    case `function`:
      a(c.input), a(c.output);
      break;
    case `lazy`: {
      let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
      s(r ? _i(r, t, !1) : hi);
      break
    }
    case `template_literal`:
    case `string`:
    case `number`:
    case `int`:
    case `boolean`:
    case `bigint`:
    case `symbol`:
    case `undefined`:
    case `null`:
    case `void`:
    case `never`:
    case `any`:
    case `unknown`:
    case `date`:
    case `nan`:
    case `enum`:
    case `literal`:
    case `file`:
    case `transform`:
    case `custom`:
      break;
    default:
      for (let e in c) {
        let t = Object.getOwnPropertyDescriptor(c, e);
        if (!t || t.get) continue;
        let n = t.value;
        if (n && typeof n == `object`) {
          if (n._zod) a(n);
          else if (Array.isArray(n))
            for (let e of n) a(e)
        }
      }
  }
  return t.delete(e), vi(e, i)
}

function vi(e, t) {
  return t !== hi && pi.set(e, t === gi), t
}

function yi(e, t) {
  let n = e.buckets.get(t);
  return n || (n = new WeakMap, e.buckets.set(t, n)), n
}
var bi, xi = [],
  Si = {
    alloc(e, t, n) {
      let r = bi;
      if (!r) return n;
      bi = void 0;
      let i = {
        value: n,
        issues: null
      };
      return r.set(t.value, i), xi.push(i), n
    },
    guard(e) {
      var t;
      (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
        let t = e._zod.parse,
          n = (e, n) => {
            if (n.direction !== `backward` && wi(n, e.value)) throw new ci;
            return t(e, n)
          };
        e._zod.parse = n, e._zod.run === t && (e._zod.run = n)
      })
    },
    attach(e) {
      var t;
      let n, r = !1,
        i, a;
      (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
        let t = e._zod.parse,
          o = (s, c) => {
            if (n === void 0) {
              let i = _i(e, new Set, !1);
              if (i === mi) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
              i === gi || r ? n = !0 : r = !0
            }
            let l = s.value;
            if (!di(l)) return t(s, c);
            let u = c[li];
            u || (u = {
              buckets: new WeakMap,
              backEdges: void 0
            }, c[li] = u);
            let d;
            i === c ? d = a : (d = yi(u, e), i = c, a = d);
            let f = d.get(l);
            if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...fi(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = new WeakSet), u.backEdges.add(f.value)), s;
            bi = d;
            let p = xi.length,
              m = t(s, c);
            bi = void 0;
            let h = xi.length > p ? xi.pop() : void 0;
            return m instanceof Promise ? m.then(e => (h && (h.issues = e.issues.length ? fi(e.issues) : ui), e)) : (h && (h.issues = m.issues.length ? fi(m.issues) : ui), m)
          };
        e._zod.parse = o, e._zod.run === t && (e._zod.run = o)
      })
    }
  };

function Ci() {
  return Si
}

function wi(e, t) {
  let n = e[li]?.backEdges;
  return n !== void 0 && di(t) && n.has(t)
}
var Ti = () => {
  let e = {
    string: {
      unit: `characters`,
      verb: `to have`
    },
    file: {
      unit: `bytes`,
      verb: `to have`
    },
    array: {
      unit: `items`,
      verb: `to have`
    },
    set: {
      unit: `items`,
      verb: `to have`
    },
    map: {
      unit: `entries`,
      verb: `to have`
    }
  };

  function t(t) {
    return e[t] ?? null
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      mac: `MAC address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      currency_code: `currency code`,
      credit_card: `credit card number`,
      iban: `IBAN`,
      jwt: `JWT`,
      template_literal: `input`
    },
    i = {
      nan: `NaN`
    };

  function a(e, t) {
    return e === `number` && typeof t == `number` && !Number.isFinite(t) ? String(t) : i[e] ?? e
  }
  return e => {
    switch (e.code) {
      case `invalid_type`:
        return `Invalid input: expected ${a(e.expected)}, received ${a(Ne(e.input),e.input)}`;
      case `invalid_value`:
        return e.values.length === 1 ? `Invalid input: expected ${de(e.values[0])}` : `Invalid option: expected one of ${r(e.values,`|`)}`;
      case `too_big`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r ? `Too big: expected ${e.origin??`value`} to have ${n}${e.maximum.toString()} ${r.unit??`elements`}` : `Too big: expected ${e.origin??`value`} to be ${n}${e.maximum.toString()}`
      }
      case `too_small`: {
        let n = e.exact ? `exactly ` : e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with` ? `Invalid string: must start with "${t.prefix}"` : t.format === `ends_with` ? `Invalid string: must end with "${t.suffix}"` : t.format === `includes` ? `Invalid string: must include "${t.includes}"` : t.format === `regex` ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format]??e.format}`
      }
      case `not_multiple_of`:
        return `Invalid number: must be a multiple of ${e.divisor}`;
      case `unrecognized_keys`:
        return `Unrecognized key${e.keys.length>1?`s`:``}: ${r(e.keys,`, `)}`;
      case `invalid_key`:
        return `Invalid key in ${e.origin}`;
      case `invalid_union`:
        return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map(e=>`'${e}'`).join(` | `)}` : e.inclusive === !1 ? `Invalid input: more than one option matched` : `Invalid input`;
      case `invalid_element`:
        return `Invalid value in ${e.origin}`;
      default:
        return `Invalid input`
    }
  }
};

function Ei() {
  return {
    localeError: Ti()
  }
}
var Di, Oi = class {
  constructor() {
    this._map = new WeakMap, this._idmap = new Map
  }
  add(e, ...t) {
    let n = t[0];
    return this._map.set(e, n), n && typeof n == `object` && `id` in n && this._idmap.set(n.id, e), this
  }
  clear() {
    return this._map = new WeakMap, this._idmap = new Map, this
  }
  remove(e) {
    let t = this._map.get(e);
    return t && typeof t == `object` && `id` in t && this._idmap.delete(t.id), this._map.delete(e), this
  }
  get(e) {
    let t = e._zod.parent;
    if (t) {
      let n = {
        ...this.get(t) ?? {}
      };
      delete n.id;
      let r = {
        ...n,
        ...this._map.get(e)
      };
      return Object.keys(r).length ? r : void 0
    }
    return this._map.get(e)
  }
  has(e) {
    return this._map.has(e)
  }
};

function ki() {
  return new Oi
}(Di = globalThis).__zod_globalRegistry ?? (Di.__zod_globalRegistry = ki());
var Ai = globalThis.__zod_globalRegistry;

function ji(e) {
  return e.checks &&= [...e.checks], e
}

function Mi(e, t) {
  return new e(ji({
    type: `string`,
    ..._(t)
  }))
}

function Ni(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Pi(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Fi(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Ii(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ..._(t)
  })
}

function Li(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ..._(t)
  })
}

function Ri(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ..._(t)
  })
}

function zi(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Bi(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Vi(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Hi(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Ui(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Wi(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Gi(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Ki(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function qi(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Ji(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Yi(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Xi(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Zi(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function Qi(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function $i(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function ea(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ..._(t)
  })
}

function ta(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ..._(t)
  })
}

function na(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ..._(t)
  })
}

function ra(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ..._(t)
  })
}

function ia(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ..._(t)
  })
}

function aa(e, t) {
  return new e(ji({
    type: `number`,
    checks: [],
    ..._(t)
  }))
}

function oa(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `safeint`,
    ..._(t)
  })
}

function sa(e, t) {
  return new e({
    type: `boolean`,
    ..._(t)
  })
}

function ca(e) {
  return new e({
    type: `unknown`
  })
}

function la(e, t) {
  return new e({
    type: `never`,
    ..._(t)
  })
}

function ua(e, t) {
  return new un({
    check: `less_than`,
    ..._(t),
    value: e,
    inclusive: !1
  })
}

function da(e, t) {
  return new un({
    check: `less_than`,
    ..._(t),
    value: e,
    inclusive: !0
  })
}

function fa(e, t) {
  return new dn({
    check: `greater_than`,
    ..._(t),
    value: e,
    inclusive: !1
  })
}

function pa(e, t) {
  return new dn({
    check: `greater_than`,
    ..._(t),
    value: e,
    inclusive: !0
  })
}

function ma(e, t) {
  return new fn({
    check: `multiple_of`,
    ..._(t),
    value: e
  })
}

function ha(e, t) {
  return new mn({
    check: `max_length`,
    ..._(t),
    maximum: e
  })
}

function ga(e, t) {
  return new hn({
    check: `min_length`,
    ..._(t),
    minimum: e
  })
}

function _a(e, t) {
  return new gn({
    check: `length_equals`,
    ..._(t),
    length: e
  })
}

function va(e, t) {
  return new vn({
    check: `string_format`,
    format: `regex`,
    ..._(t),
    pattern: e
  })
}

function ya(e) {
  return new yn({
    check: `string_format`,
    format: `lowercase`,
    ..._(e)
  })
}

function ba(e) {
  return new bn({
    check: `string_format`,
    format: `uppercase`,
    ..._(e)
  })
}

function xa(e, t) {
  return new xn({
    check: `string_format`,
    format: `includes`,
    ..._(t),
    includes: e
  })
}

function Sa(e, t) {
  return new Sn({
    check: `string_format`,
    format: `starts_with`,
    ..._(t),
    prefix: e
  })
}

function Ca(e, t) {
  return new Cn({
    check: `string_format`,
    format: `ends_with`,
    ..._(t),
    suffix: e
  })
}

function wa(e) {
  return new wn({
    check: `overwrite`,
    tx: e
  })
}

function Ta(e) {
  return wa(t => t.normalize(e))
}

function Ea() {
  return wa(e => e.trim())
}

function Da() {
  return wa(e => e.toLowerCase())
}

function Oa() {
  return wa(e => e.toUpperCase())
}

function ka() {
  return wa(e => ne(e))
}

function Aa(e, t, n) {
  return new e({
    type: `array`,
    element: t,
    ..._(n)
  })
}

function ja(e, t, n) {
  return new e({
    type: `custom`,
    check: `custom`,
    fn: t,
    ..._(n)
  })
}

function Ma(e, t) {
  let n = Na(t => (t.addIssue = e => {
    if (typeof e == `string`) t.issues.push(Pe(e, t.value, n._zod.def));
    else {
      let r = e;
      r.fatal && (r.continue = !1), r.code ??= `custom`, `input` in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(Pe(r))
    }
  }, e(t.value, t)), t);
  return n
}

function Na(e, t) {
  let n = new C({
    check: `custom`,
    ..._(t)
  });
  return n._zod.check = e, n
}

function Pa(e, ...t) {
  for (let n of t)
    for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && u(e, t, n[t]);
  return e
}

function Fa(e) {
  let t = e?.target ?? `draft-2020-12`;
  return t === `draft-4` && (t = `draft-04`), t === `draft-7` && (t = `draft-07`), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? Ai,
    target: t,
    unrepresentable: e?.unrepresentable ?? `throw`,
    override: e?.override ?? (() => {}),
    io: e?.io ?? `output`,
    counter: 0,
    seen: new Map,
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: e?.cycles ?? `ref`,
    reused: e?.reused ?? `inline`,
    intersections: [],
    deferred: [],
    external: e?.external ?? void 0
  }
}

function Ia(e, t, n, r, i) {
  let a = typeof t.unrepresentable == `function` ? t.unrepresentable({
    zodSchema: e,
    path: r.path,
    message: i
  }) : t.unrepresentable;
  if (a === `any`) return !1;
  if (a === void 0 || a === `throw`) throw Error(i);
  return Object.assign(n, a), !0
}

function E(e, t, n = {
  path: [],
  schemaPath: []
}) {
  var r;
  let i = e._zod.def,
    a = t.seen.get(e);
  if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
  let o = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: n.path
  };
  t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  let s = e._zod.toJSONSchema?.();
  if (s) o.schema = s;
  else {
    let r = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      a(e, t, n, r)
    }
    let a = e._zod.parent;
    a && (o.ref ||= a, E(a, t, r), t.seen.get(a).isParent = !0)
  }
  let c = t.metadataRegistry.get(e);
  return c && Pa(o.schema, c), t.io === `input` && D(e) && (delete o.schema.examples, delete o.schema.default), t.io === `input` && `_prefault` in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema
}

function La(e) {
  return e.replace(/~/g, `~0`).replace(/\//g, `~1`)
}

function Ra(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  if (e.external && e.sharedDefsExtractedFor === e.external) return;
  let r = new Map;
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(n, t[0])
    }
  }
  let i = t => {
      let r = e.target === `draft-2020-12` ? `$defs` : `definitions`;
      if (e.external) {
        let n = e.external.registry.get(t[0])?.id,
          i = e.external.uri ?? (e => e);
        if (n) return {
          ref: i(n)
        };
        let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
        return t[1].defId = a, {
          defId: a,
          ref: `${i(`__shared`)}#/${r}/${La(a)}`
        }
      }
      let i = `#/${r}/`;
      if (t[1] === n && !t[1].schema.id) return {
        ref: `#`
      };
      let a = t[1].schema.id ?? `__schema${e.counter++}`;
      return {
        defId: a,
        ref: i + La(a)
      }
    },
    a = e => {
      if (e[1].schema.$ref) return;
      let t = e[1],
        {
          ref: n,
          defId: r
        } = i(e);
      t.def = {
        ...t.schema
      }, r && (t.defId = r);
      let a = t.schema;
      for (let e in a) delete a[e];
      a.$ref = n
    };
  if (e.cycles === `throw`)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)
    }
  for (let n of e.seen.entries()) {
    let r = n[1];
    if (t === n[0]) a(n);
    else {
      if (e.external) {
        let r = e.external.registry.get(n[0])?.id;
        if (t !== n[0] && r) {
          a(n);
          continue
        }
      }(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === `ref`) && a(n)
    }
  }
  e.external && (e.sharedDefsExtractedFor = e.external)
}

function za(e) {
  let t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
  let n = [];
  for (let e of t) {
    if (!e || typeof e != `object`) return;
    za(e);
    let t = Object.keys(e);
    if (t.length !== 1 || t[0] !== `type`) return;
    let r = e.type;
    for (let e of Array.isArray(r) ? r : [r]) {
      if (typeof e != `string`) return;
      n.includes(e) || n.push(e)
    }
  }
  delete e.anyOf, e.type = n.length === 1 ? n[0] : n
}
var Ba = new Set([`type`, `properties`, `required`, `additionalProperties`]),
  Va = [`oneOf`, `anyOf`];

function Ha(e) {
  let t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != `object` || !t ? null : Object.keys(t).length ? t : null
}

function Ua(e) {
  let t = [];
  for (let n of e) {
    if (typeof n != `object` || n.type !== `object`) return null;
    for (let e in n)
      if (!Ba.has(e)) return null;
    t.push(n)
  }
  let n = {},
    r = new Set;
  for (let e of t) {
    for (let r in e.properties) {
      if (Object.prototype.hasOwnProperty.call(n, r)) continue;
      let e = [];
      for (let n of t) {
        let t = n.properties?.[r] ?? Ha(n);
        t != null && (e.some(e => JSON.stringify(e) === JSON.stringify(t)) || e.push(t))
      }
      u(n, r, e.length === 1 ? e[0] : Ua(e) ?? {
        allOf: e
      })
    }
    for (let t of e.required ?? []) r.add(t)
  }
  let i = {
    type: `object`,
    properties: n
  };
  if (r.size && (i.required = [...r]), t.every(e => e.additionalProperties === !1)) i.additionalProperties = !1;
  else {
    let e = [];
    for (let n of t) {
      let t = Ha(n);
      t && !e.some(e => JSON.stringify(e) === JSON.stringify(t)) && e.push(t)
    }
    e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = {
      allOf: e
    })
  }
  return i
}

function Wa(e) {
  let t = e.allOf;
  if (!Array.isArray(t) || t.length < 2) return;
  for (let t of Ba)
    if (t in e) return;
  let n = t.filter(e => Va.some(t => Array.isArray(e[t]))),
    r = null;
  if (!n.length) r = Ua(t);
  else {
    let e = n[0],
      i = Va.find(t => Array.isArray(e[t]));
    if (Object.keys(e).length !== 1) return;
    let a = t.filter(t => t !== e),
      o = e[i].map(e => Ua([...a, e]));
    if (o.some(e => !e)) return;
    r = {
      [i]: o
    }
  }
  r && (delete e.allOf, Pa(e, r))
}

function Ga(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = t => {
    let n = e.seen.get(t);
    if (n.ref === null) return;
    let i = n.def ?? n.schema,
      a = {
        ...i
      },
      o = n.ref;
    if (n.ref = null, o) {
      r(o);
      let n = e.seen.get(o),
        s = n.schema;
      if (s.$ref && (e.target === `draft-07` || e.target === `draft-04` || e.target === `openapi-3.0`) ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : Pa(i, s), Pa(i, a), t._zod.parent === o)
        for (let e in i) e !== `$ref` && e !== `allOf` && (e in a || delete i[e]);
      if (s.$ref && n.def)
        for (let e in i) e !== `$ref` && e !== `allOf` && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e]
    }
    let s = t._zod.parent;
    if (s && s !== o) {
      r(s);
      let t = e.seen.get(s);
      if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def))
        for (let e in i) e !== `$ref` && e !== `allOf` && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e]
    }
    e.override({
      zodSchema: t,
      jsonSchema: i,
      path: n.path ?? []
    })
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    if (e.target !== `openapi-3.0`)
      for (let t of e.seen.entries()) za(t[1].def ?? t[1].schema);
    for (let t of e.deferred) t();
    if (e.intersections.length) {
      let t = new Map;
      for (let n of e.seen.values())
        for (let e of [n.schema, n.def]) {
          let n = e?.allOf;
          if (!Array.isArray(n)) continue;
          let r = t.get(n);
          r ? r.push(e) : t.set(n, [e])
        }
      for (let n of e.intersections)
        for (let e of t.get(n) ?? []) Wa(e)
    }
  }
  let i = {};
  if (e.target === `draft-2020-12` ? i.$schema = `https://json-schema.org/draft/2020-12/schema` : e.target === `draft-07` ? i.$schema = `http://json-schema.org/draft-07/schema#` : e.target === `draft-04` ? i.$schema = `http://json-schema.org/draft-04/schema#` : e.target, e.external?.uri) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error("Schema is missing an `id` property");
    i.$id = e.external.uri(n)
  }
  Pa(i, n.defId ? n.schema : n.def ?? n.schema);
  let a = e.metadataRegistry.get(t)?.id;
  a !== void 0 && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def && e.defId && (e.def.id === e.defId && delete e.def.id, u(o, e.defId, e.def))
    }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === `draft-2020-12` ? i.$defs = o : i.definitions = o);
  try {
    let n = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(n, "~standard", {
      value: {
        ...t[`~standard`],
        jsonSchema: {
          input: qa(t, `input`, e.processors),
          output: qa(t, `output`, e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), n
  } catch {
    throw Error(`Error converting schema to JSON.`)
  }
}

function D(e, t) {
  let n = t ?? {
    seen: new Set
  };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return D(r.element, n);
  if (r.type === `set`) return D(r.valueType, n);
  if (r.type === `lazy`) return D(r.getter(), n);
  if (r.type === `promise` || r.type === `optional` || r.type === `nonoptional` || r.type === `nullable` || r.type === `readonly` || r.type === "default" || r.type === `prefault` || r.type === `catch`) return D(r.innerType, n);
  if (r.type === `intersection`) return D(r.left, n) || D(r.right, n);
  if (r.type === `record` || r.type === `map`) return D(r.keyType, n) || D(r.valueType, n);
  if (r.type === `pipe`) return e._zod.traits.has(`$ZodCodec`) ? !0 : D(r.in, n) || D(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape)
      if (D(r.shape[e], n)) return !0;
    return !1
  }
  if (r.type === `union`) {
    for (let e of r.options)
      if (D(e, n)) return !0;
    return !1
  }
  if (r.type === `tuple`) {
    for (let e of r.items)
      if (D(e, n)) return !0;
    return !!(r.rest && D(r.rest, n))
  }
  return !1
}
var Ka = (e, t = {}) => n => {
    let r = Fa({
      ...n,
      processors: t
    });
    return E(e, r), Ra(r, e), Ga(r, e)
  },
  qa = (e, t, n = {}) => r => {
    let {
      libraryOptions: i,
      target: a
    } = r ?? {}, o = Fa({
      ...i ?? {},
      target: a,
      io: t,
      processors: n
    });
    return E(e, o), Ra(o, e), Ga(o, e)
  },
  Ja = (e, t, n) => {
    (e[t] === void 0 || n > e[t]) && (e[t] = n)
  },
  Ya = (e, t, n) => {
    (e[t] === void 0 || n < e[t]) && (e[t] = n)
  },
  Xa = (e, t) => {
    Ja(e, `minimum`, t), Ya(e, `maximum`, t)
  },
  Za = (e, t) => {
    e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t)
  },
  Qa = (e, t) => {
    e.patterns ??= new Set, e.patterns.add(t)
  },
  $a = (e, t) => {
    e.mime = e.mime ? e.mime.filter(e => t.includes(e)) : [...t]
  },
  eo = (e, t) => {
    e.format = t, t.includes(`int`) && (e.isInt = !0)
  },
  to = (e, t) => Ja(e, `minimum`, t.minimum),
  no = (e, t) => Ya(e, `maximum`, t.maximum),
  ro = e => (t, n) => {
    eo(t, n.format);
    let [r, i] = e[n.format];
    Ja(t, `minimum`, r), Ya(t, `maximum`, i)
  },
  io = {
    greater_than: (e, t) => Ja(e, t.inclusive ? `minimum` : `exclusiveMinimum`, t.value),
    less_than: (e, t) => Ya(e, t.inclusive ? `maximum` : `exclusiveMaximum`, t.value),
    multiple_of: (e, t) => Za(e, t.value),
    number_format: ro(pe),
    bigint_format: ro(me),
    min_length: to,
    max_length: no,
    length_equals: (e, t) => Xa(e, t.length),
    min_size: to,
    max_size: no,
    size_equals: (e, t) => Xa(e, t.size),
    string_format: (e, t) => {
      eo(e, t.format), t.pattern && Qa(e, t.pattern), (t.format === `base64` || t.format === `base64url`) && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0)
    },
    mime_type: (e, t) => $a(e, t.mime)
  };

function O(e) {
  let t = {},
    n = e._zod.def,
    r = e._zod.traits.has(`$ZodCheck`) ? [e, ...n.checks ?? []] : n.checks ?? [];
  for (let e of r) io[e._zod.def.check]?.(t, e._zod.def);
  let i = e._zod.bag;
  i.minimum !== void 0 && Ja(t, `minimum`, i.minimum), i.exclusiveMinimum !== void 0 && Ja(t, `exclusiveMinimum`, i.exclusiveMinimum), i.maximum !== void 0 && Ya(t, `maximum`, i.maximum), i.exclusiveMaximum !== void 0 && Ya(t, `exclusiveMaximum`, i.exclusiveMaximum), i.multipleOf !== void 0 && Za(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes(`int`) && (t.isInt = !0)), i.mime && $a(t, i.mime);
  for (let e of i.patterns ?? []) Qa(t, e);
  return t
}
var ao = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``
  },
  oo = new Map([
    [sr, Gt],
    [lr, Kt]
  ]),
  so = e => oo.get(e) ?? e,
  co = (e, t, n, r) => {
    let i = n;
    i.type = `string`;
    let {
      minimum: a,
      maximum: o,
      format: s,
      patterns: c,
      contentEncoding: l,
      laxFormat: u
    } = O(e);
    if (typeof a == `number` && (i.minLength = a), typeof o == `number` && (i.maxLength = o), s && (i.format = ao[s] ?? s, i.format === `` && delete i.format, (s === `time` || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
      let e = [...c].map(so);
      e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map(e => ({
        ...t.target === `draft-07` || t.target === `draft-04` || t.target === `openapi-3.0` ? {
          type: `string`
        } : {},
        pattern: e.source
      }))])
    }
  },
  lo = (e, t, n, r) => {
    let i = n,
      {
        minimum: a,
        maximum: o,
        multipleOf: s,
        exclusiveMaximum: c,
        exclusiveMinimum: l,
        isInt: u
      } = O(e);
    i.type = u ? `integer` : `number`;
    let d = typeof l == `number` && l >= (a ?? -1 / 0),
      f = typeof c == `number` && c <= (o ?? 1 / 0),
      p = t.target === `draft-04` || t.target === `openapi-3.0`;
    if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == `number` && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == `number` && (i.maximum = o), s) {
      let n = new Set;
      for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : Ia(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
      let [a, ...o] = n;
      a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map(e => ({
        multipleOf: e
      }))])
    }
  },
  uo = (e, t, n, r) => {
    n.type = `boolean`
  },
  fo = (e, t, n, r) => {
    n.not = {}
  },
  po = (e, t, r, i) => {
    let a = e._zod.def,
      o = n(a.entries);
    o.length === 0 ? r.not = {} : (o.every(e => typeof e == `number`) && (r.type = `number`), o.every(e => typeof e == `string`) && (r.type = `string`), r.enum = o)
  },
  mo = (e, t, n, r) => {
    let i = e._zod.def;
    if (i.values.length === 0) {
      n.not = {};
      return
    }
    let a = [];
    for (let o of i.values)
      if (o === void 0) {
        if (Ia(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return
      } else if (typeof o == `bigint`) {
      if (Ia(e, t, n, r, `BigInt literals cannot be represented in JSON Schema`)) return;
      a.push(Number(o))
    } else a.push(o);
    if (a.length !== 0) {
      if (a.length === 1) {
        let e = a[0];
        n.type = e === null ? `null` : typeof e, t.target === `draft-04` || t.target === `openapi-3.0` ? n.enum = [e] : n.const = e
      } else a.every(e => typeof e == `number`) && (n.type = `number`), a.every(e => typeof e == `string`) && (n.type = `string`), a.every(e => typeof e == `boolean`) && (n.type = `boolean`), a.every(e => e === null) && (n.type = `null`), n.enum = a
    }
  },
  ho = (e, t, n, r) => {
    Ia(e, t, n, r, `Custom types cannot be represented in JSON Schema`)
  },
  go = (e, t, n, r) => {
    Ia(e, t, n, r, `Transforms cannot be represented in JSON Schema`)
  },
  _o = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      {
        minimum: o,
        maximum: s
      } = O(e);
    typeof o == `number` && (i.minItems = o), typeof s == `number` && (i.maxItems = s), i.type = `array`, i.items = E(a.element, t, {
      ...r,
      path: [...r.path, `items`]
    })
  };

function vo(e) {
  let t = e._zod.def;
  return t.type === `pipe` && t.in._zod.traits.has(`$ZodTransform`) ? vo(t.out) : t.type === `catch` ? vo(t.innerType) : e._zod.optin
}
var yo = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      o = a.shape;
    if (Object.getOwnPropertySymbols(o).length && Ia(e, t, i, r, `Symbol keys cannot be represented in JSON Schema`)) return;
    i.type = `object`, i.properties = {};
    for (let e in o) u(i.properties, e, E(o[e], t, {
      ...r,
      path: [...r.path, `properties`, e]
    }));
    let s = [];
    for (let e of Object.keys(o)) {
      let n = a.shape[e];
      (t.io === `input` ? vo(n) === void 0 : n._zod.optout === void 0) && s.push(e)
    }
    s.length > 0 && (i.required = s), a.catchall?._zod.def.type === `never` ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = E(a.catchall, t, {
      ...r,
      path: [...r.path, `additionalProperties`]
    })) : t.io === `output` && (i.additionalProperties = !1)
  },
  bo = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) => E(e, t, {
        ...r,
        path: [...r.path, a ? `oneOf` : `anyOf`, n]
      }));
    a ? n.oneOf = o : n.anyOf = o
  },
  xo = (e, t, n, r) => {
    let i = e._zod.def,
      a = E(i.left, t, {
        ...r,
        path: [...r.path, `allOf`, 0]
      }),
      o = E(i.right, t, {
        ...r,
        path: [...r.path, `allOf`, 1]
      }),
      s = e => `allOf` in e && Object.keys(e).length === 1,
      c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
    n.allOf = c, t.intersections.push(c)
  },
  So = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    i.type = `array`;
    let o = t.target === `draft-2020-12` ? `prefixItems` : `items`,
      s = t.target === `draft-2020-12` || t.target === `openapi-3.0` ? `items` : `additionalItems`,
      c = a.items.map((e, n) => E(e, t, {
        ...r,
        path: [...r.path, o, n]
      })),
      l = a.rest ? E(a.rest, t, {
        ...r,
        path: [...r.path, s, ...t.target === `openapi-3.0` ? [a.items.length] : []]
      }) : null,
      u = a.items.length;
    for (; u > 0;) {
      let e = a.items[u - 1];
      if (!(t.io === `input` ? vo(e) !== void 0 : e._zod.optout === `optional`)) break;
      u--
    }
    let d = a.items.length,
      f = !a.rest;
    t.target === `draft-2020-12` ? (i.prefixItems = c, f ? i.items = !1 : l && (i.items = l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : t.target === `openapi-3.0` ? (i.items = {
      anyOf: c
    }, l && i.items.anyOf.push(l), u > 0 && (i.minItems = u), f && (i.maxItems = d)) : (i.items = c, f ? i.additionalItems = !1 : l && (i.additionalItems = l), u > 0 && (i.minItems = u), f && (i.maxItems = d));
    let {
      minimum: p,
      maximum: m
    } = O(e);
    typeof p == `number` && (i.minItems = p), typeof m == `number` && (i.maxItems = m)
  };

function Co(e, t, n) {
  if (t.$ref) {
    if (n.has(t)) return t;
    n.add(t);
    let r = e.get(t)?.def;
    if (!r) return t;
    let i = Co(e, r, n);
    return i === r ? t : i
  }
  for (let r of [`anyOf`, `oneOf`]) {
    let i = t[r];
    if (!Array.isArray(i)) continue;
    let a = i.map(t => Co(e, t, n));
    a.some((e, t) => e !== i[t]) && (t = {
      ...t,
      [r]: a
    })
  }
  let r = Array.isArray(t.type) ? t.type : [t.type],
    i = !r.includes(`string`) && r.some(e => e === `number` || e === `integer`),
    a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
  if (!i && !a?.some(e => typeof e == `number`)) return t;
  let {
    minimum: o,
    maximum: s,
    exclusiveMinimum: c,
    exclusiveMaximum: l,
    multipleOf: u,
    format: d,
    id: f,
    ...p
  } = t;
  return p.enum ? p.enum = p.enum.map(e => typeof e == `number` ? String(e) : e) : typeof p.const == `number` && (p.const = String(p.const)), i && (p.type = `string`, a || (p.pattern = (r.includes(`number`) ? rn : nn).source)), p
}
var wo = new WeakMap;

function To(e) {
  let t = new Map;
  for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
  let n = new Map;
  for (let r of wo.get(e) ?? []) {
    let i = e.seen.get(r),
      a = (i?.def ?? i?.schema)?.propertyNames;
    if (!a || a === !0 || n.has(a)) continue;
    let o = Co(t, a, new Set);
    o !== a && n.set(a, o)
  }
  if (n.size)
    for (let t of e.seen.values())
      for (let e of [t.schema, t.def]) {
        let t = e && n.get(e.propertyNames);
        t && (e.propertyNames = t)
      }
}
var Eo = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    i.type = `object`;
    let o = a.keyType,
      s = O(o).patterns;
    if (a.mode === `loose` && s && s.size > 0) {
      let e = E(a.valueType, t, {
        ...r,
        path: [...r.path, `patternProperties`, `*`]
      });
      i.patternProperties = {};
      for (let t of s) u(i.patternProperties, so(t).source, e)
    } else {
      if (t.target === `draft-07` || t.target === `draft-2020-12`) {
        i.propertyNames = E(a.keyType, t, {
          ...r,
          path: [...r.path, `propertyNames`]
        });
        let n = wo.get(t);
        n || (n = [], wo.set(t, n), t.deferred.push(() => To(t))), n.push(e)
      }
      i.additionalProperties = E(a.valueType, t, {
        ...r,
        path: [...r.path, `additionalProperties`]
      })
    }
    let c = o._zod.values,
      l = t.io === `input` && vo(a.valueType) !== void 0;
    if (c && !a.partial && !l) {
      let e = [...c].filter(e => typeof e == `string` || typeof e == `number`);
      e.length > 0 && (i.required = e.map(String))
    }
  },
  Do = (e, t, n, r) => {
    let i = e._zod.def,
      a = E(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0` ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, {
      type: `null`
    }]
  },
  Oo = (e, t, n, r) => {
    let i = e._zod.def;
    E(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType
  },
  ko = Symbol();

function Ao(e, t, n, r, i) {
  let a = !1,
    o = JSON.stringify(e, (e, t) => typeof t == `bigint` ? (a = !0, null) : t);
  return a ? (Ia(t, n, r, i, `BigInt defaults cannot be represented in JSON Schema`), ko) : JSON.parse(o)
}
var jo = (e, t, n, r) => {
    let i = e._zod.def;
    E(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o = Ao(i.defaultValue, e, t, n, r);
    o !== ko && (n.default = o)
  },
  Mo = (e, t, n, r) => {
    let i = e._zod.def;
    E(i.innerType, t, r);
    let a = t.seen.get(e);
    if (a.ref = i.innerType, t.io !== `input`) return;
    let o = Ao(i.defaultValue, e, t, n, r);
    o !== ko && (n._prefault = o)
  },
  No = (e, t, n, r) => {
    let i = e._zod.def;
    E(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o;
    try {
      o = i.catchValue(void 0)
    } catch {
      Ia(e, t, n, r, `Dynamic catch values are not supported in JSON Schema`);
      return
    }
    n.default = o
  },
  Po = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? a ? i.out : i.in : i.out;
    E(o, t, r);
    let s = t.seen.get(e);
    s.ref = o
  },
  Fo = (e, t, n, r) => {
    let i = e._zod.def;
    E(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType, n.readOnly = !0
  },
  Io = (e, t, n, r) => {
    let i = e._zod.def;
    E(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType
  },
  Lo = new WeakSet([Object.prototype, Error.prototype]);

function Ro(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let e = n(this);
      return Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0
      }), e
    },
    set(e) {
      Object.defineProperty(this, t, {
        value: e,
        configurable: !0,
        writable: !0
      })
    }
  })
}
var k = b(`ZodError`, (e, t) => {
    at.init(e, t), e.name = `ZodError`;
    let n = Object.getPrototypeOf(e);
    Lo.has(n) || (Lo.add(n), Ro(n, `format`, e => t => ct(e, t)), Ro(n, `flatten`, e => t => st(e, t)), Ro(n, `addIssue`, e => t => {
      e.issues.push(t), e.message = JSON.stringify(e.issues, i, 2)
    }), Ro(n, `addIssues`, e => t => {
      e.issues.push(...t), e.message = JSON.stringify(e.issues, i, 2)
    }), Object.defineProperty(n, "isEmpty", {
      configurable: !0,
      enumerable: !1,
      get() {
        return this.issues.length === 0
      }
    }))
  }, void 0, {
    Parent: Error
  }),
  zo = ut(k),
  Bo = dt(k),
  Vo = ft(k),
  Ho = mt(k),
  Uo = bt(k),
  Wo = xt(k),
  Go = St(k),
  Ko = Ct(k),
  qo = wt(k),
  Jo = Tt(k),
  Yo = Et(k),
  Xo = Dt(k);

function Zo() {
  x.localeError || S(Ei())
}

function Qo() {
  x.memoizer || S({
    memoizer: Ci()
  })
}
var A = b(`ZodType`, (e, t) => (Zo(), w.init(e, t), e.def = t, e.type = t.type, e), {
    check(...e) {
      let t = this.def;
      return this.clone(g(t, {
        checks: [...t.checks ?? [], ...e.map(e => typeof e == `function` ? {
          _zod: {
            check: e,
            def: {
              check: `custom`
            },
            onattach: []
          }
        } : e)]
      }), {
        parent: !0
      })
    },
    with(...e) {
      return this.check(...e)
    },
    clone(e, t) {
      return ue(this, e, t)
    },
    brand() {
      return this
    },
    register(e, t) {
      return e.add(this, t), this
    },
    refine(e, t) {
      return this.check(gc(e, t))
    },
    superRefine(e, t) {
      return this.check(_c(e, t))
    },
    overwrite(e) {
      return this.check(wa(e))
    },
    optional() {
      return Qs(this)
    },
    exactOptional() {
      return ec(this)
    },
    nullable() {
      return nc(this)
    },
    nullish() {
      return Qs(nc(this))
    },
    nonoptional(e) {
      return cc(this, e)
    },
    array() {
      return P(this)
    },
    or(e) {
      return Ls([this, e])
    },
    and(e) {
      return Vs(this, e)
    },
    transform(e) {
      return fc(this, Xs(e))
    },
    default (e) {
      return ic(this, e)
    },
    prefault(e) {
      return oc(this, e)
    },
    catch (e) {
      return uc(this, e)
    },
    pipe(e) {
      return fc(this, e)
    },
    readonly() {
      return mc(this)
    },
    describe(e) {
      let t = this.clone();
      return Ai.add(t, {
        description: e
      }), t
    },
    meta(...e) {
      if (e.length === 0) return Ai.get(this);
      let t = this.clone();
      return Ai.add(t, e[0]), t
    },
    isOptional() {
      return this.safeParse(void 0).success
    },
    isNullable() {
      return this.safeParse(null).success
    },
    apply(e, ...t) {
      return t.length === 0 ? e(this) : e(this, ...t)
    },
    get "~standard"() {
      return Le(this, `~standard`, {
        ...kn(this),
        jsonSchema: {
          input: qa(this, `input`),
          output: qa(this, `output`)
        }
      })
    },
    set "~standard"(e) {
      Ie(this, `~standard`, e)
    },
    parse: function e(t, n) {
      return zo(this, t, n, {
        callee: e
      })
    },
    parseAsync: async function e(t, n) {
      return await Bo(this, t, n, {
        callee: e
      })
    },
    safeParse(e, t) {
      return Vo(this, e, t)
    },
    async safeParseAsync(e, t) {
      return Ho(this, e, t)
    },
    get spa() {
      return this?.safeParseAsync
    },
    set spa(e) {
      Ie(this, `spa`, e)
    },
    validate(e, t) {
      return _t(this, e, t)
    },
    validateAsync(e, t) {
      return yt(this, e, t)
    },
    encode: function e(t, n) {
      return Uo(this, t, n, {
        callee: e
      })
    },
    decode: function e(t, n) {
      return Wo(this, t, n, {
        callee: e
      })
    },
    encodeAsync: async function e(t, n) {
      return await Go(this, t, n, {
        callee: e
      })
    },
    decodeAsync: async function e(t, n) {
      return await Ko(this, t, n, {
        callee: e
      })
    },
    safeEncode(e, t) {
      return qo(this, e, t)
    },
    safeDecode(e, t) {
      return Jo(this, e, t)
    },
    async safeEncodeAsync(e, t) {
      return Yo(this, e, t)
    },
    async safeDecodeAsync(e, t) {
      return Xo(this, e, t)
    },
    toJSONSchema(e) {
      return Ka(this, {})(e)
    },
    get description() {
      return Ai.get(this)?.description
    },
    get _def() {
      return this._zod.def
    }
  }),
  $o = b(`_ZodString`, (e, t) => {
    An.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => co(e, t, n, r)
  }, Re({
    format: e => O(e).format ?? null,
    minLength: e => O(e).minimum ?? null,
    maxLength: e => O(e).maximum ?? null
  }, {
    regex(...e) {
      return this.check(va(...e))
    },
    includes(...e) {
      return this.check(xa(...e))
    },
    startsWith(...e) {
      return this.check(Sa(...e))
    },
    endsWith(...e) {
      return this.check(Ca(...e))
    },
    min(...e) {
      return this.check(ga(...e))
    },
    max(...e) {
      return this.check(ha(...e))
    },
    length(...e) {
      return this.check(_a(...e))
    },
    nonempty(...e) {
      return this.check(ga(1, ...e))
    },
    lowercase(e) {
      return this.check(ya(e))
    },
    uppercase(e) {
      return this.check(ba(e))
    },
    trim() {
      return this.check(Ea())
    },
    normalize(...e) {
      return this.check(Ta(...e))
    },
    toLowerCase() {
      return this.check(Da())
    },
    toUpperCase() {
      return this.check(Oa())
    },
    slugify() {
      return this.check(ka())
    }
  })),
  es = b(`ZodString`, (e, t) => {
    An.init(e, t), $o.init(e, t)
  }, {
    email(e) {
      return this.check(Ni(as, e))
    },
    url(e) {
      return this.check(zi(cs, e))
    },
    jwt(e) {
      return this.check(ea(Cs, e))
    },
    emoji(e) {
      return this.check(Bi(ls, e))
    },
    guid(e) {
      return this.check(Pi(os, e))
    },
    uuid(e) {
      return this.check(Fi(ss, e))
    },
    uuidv4(e) {
      return this.check(Ii(ss, e))
    },
    uuidv6(e) {
      return this.check(Li(ss, e))
    },
    uuidv7(e) {
      return this.check(Ri(ss, e))
    },
    nanoid(e) {
      return this.check(Vi(us, e))
    },
    cuid(e) {
      return this.check(Hi(ds, e))
    },
    cuid2(e) {
      return this.check(Ui(fs, e))
    },
    ulid(e) {
      return this.check(Wi(ps, e))
    },
    base64(e) {
      return this.check(Zi(bs, e))
    },
    base64url(e) {
      return this.check(Qi(xs, e))
    },
    xid(e) {
      return this.check(Gi(ms, e))
    },
    ksuid(e) {
      return this.check(Ki(hs, e))
    },
    ipv4(e) {
      return this.check(qi(gs, e))
    },
    ipv6(e) {
      return this.check(Ji(_s, e))
    },
    cidrv4(e) {
      return this.check(Yi(vs, e))
    },
    cidrv6(e) {
      return this.check(Xi(ys, e))
    },
    e164(e) {
      return this.check($i(Ss, e))
    },
    datetime(e) {
      return this.check(ta(ts, e))
    },
    date(e) {
      return this.check(na(ns, e))
    },
    time(e) {
      return this.check(ra(rs, e))
    },
    duration(e) {
      return this.check(ia(is, e))
    }
  });

function j(e) {
  return Mi(es, e)
}
var M = b(`ZodStringFormat`, (e, t) => {
    T.init(e, t), $o.init(e, t)
  }),
  ts = b(`ZodISODateTime`, (e, t) => {
    Yn.init(e, t), M.init(e, t)
  }),
  ns = b(`ZodISODate`, (e, t) => {
    Xn.init(e, t), M.init(e, t)
  }),
  rs = b(`ZodISOTime`, (e, t) => {
    Zn.init(e, t), M.init(e, t)
  }),
  is = b(`ZodISODuration`, (e, t) => {
    Qn.init(e, t), M.init(e, t)
  }),
  as = b(`ZodEmail`, (e, t) => {
    Nn.init(e, t), M.init(e, t)
  }),
  os = b(`ZodGUID`, (e, t) => {
    jn.init(e, t), M.init(e, t)
  }),
  ss = b(`ZodUUID`, (e, t) => {
    Mn.init(e, t), M.init(e, t)
  }),
  cs = b(`ZodURL`, (e, t) => {
    Vn.init(e, t), M.init(e, t)
  }),
  ls = b(`ZodEmoji`, (e, t) => {
    Hn.init(e, t), M.init(e, t)
  }),
  us = b(`ZodNanoID`, (e, t) => {
    Un.init(e, t), M.init(e, t)
  }),
  ds = b(`ZodCUID`, (e, t) => {
    Wn.init(e, t), M.init(e, t)
  }),
  fs = b(`ZodCUID2`, (e, t) => {
    Gn.init(e, t), M.init(e, t)
  }),
  ps = b(`ZodULID`, (e, t) => {
    Kn.init(e, t), M.init(e, t)
  }),
  ms = b(`ZodXID`, (e, t) => {
    qn.init(e, t), M.init(e, t)
  }),
  hs = b(`ZodKSUID`, (e, t) => {
    Jn.init(e, t), M.init(e, t)
  }),
  gs = b(`ZodIPv4`, (e, t) => {
    $n.init(e, t), M.init(e, t)
  }),
  _s = b(`ZodIPv6`, (e, t) => {
    nr.init(e, t), M.init(e, t)
  }),
  vs = b(`ZodCIDRv4`, (e, t) => {
    rr.init(e, t), M.init(e, t)
  }),
  ys = b(`ZodCIDRv6`, (e, t) => {
    ar.init(e, t), M.init(e, t)
  }),
  bs = b(`ZodBase64`, (e, t) => {
    cr.init(e, t), M.init(e, t)
  }),
  xs = b(`ZodBase64URL`, (e, t) => {
    dr.init(e, t), M.init(e, t)
  }),
  Ss = b(`ZodE164`, (e, t) => {
    fr.init(e, t), M.init(e, t)
  }),
  Cs = b(`ZodJWT`, (e, t) => {
    mr.init(e, t), M.init(e, t)
  }),
  ws = b(`ZodNumber`, (e, t) => {
    hr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => lo(e, t, n, r), e.isFinite = !0
  }, Re({
    minValue: e => {
      let {
        minimum: t,
        exclusiveMinimum: n
      } = O(e);
      return Math.max(t ?? -1 / 0, n ?? -1 / 0)
    },
    maxValue: e => {
      let {
        maximum: t,
        exclusiveMaximum: n
      } = O(e);
      return Math.min(t ?? 1 / 0, n ?? 1 / 0)
    },
    isInt: e => {
      let {
        isInt: t,
        multipleOf: n
      } = O(e);
      return !!t || !!n?.some(Number.isSafeInteger)
    },
    format: e => O(e).format ?? null
  }, {
    gt(e, t) {
      return this.check(fa(e, t))
    },
    gte(e, t) {
      return this.check(pa(e, t))
    },
    min(e, t) {
      return this.check(pa(e, t))
    },
    lt(e, t) {
      return this.check(ua(e, t))
    },
    lte(e, t) {
      return this.check(da(e, t))
    },
    max(e, t) {
      return this.check(da(e, t))
    },
    int(e) {
      return this.check(Ds(e))
    },
    safe(e) {
      return this.check(Ds(e))
    },
    positive(e) {
      return this.check(fa(0, e))
    },
    nonnegative(e) {
      return this.check(pa(0, e))
    },
    negative(e) {
      return this.check(ua(0, e))
    },
    nonpositive(e) {
      return this.check(da(0, e))
    },
    multipleOf(e, t) {
      return this.check(ma(e, t))
    },
    step(e, t) {
      return this.check(ma(e, t))
    },
    finite() {
      return this
    }
  }));

function Ts(e) {
  return aa(ws, e)
}
var Es = b(`ZodNumberFormat`, (e, t) => {
  gr.init(e, t), ws.init(e, t)
});

function Ds(e) {
  return oa(Es, e)
}
var Os = b(`ZodBoolean`, (e, t) => {
  _r.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => uo(e, t, n, r)
});

function N(e) {
  return sa(Os, e)
}
var ks = b(`ZodUnknown`, (e, t) => {
  vr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0
});

function As() {
  return ca(ks)
}
var js = b(`ZodNever`, (e, t) => {
  yr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => fo(e, t, n, r)
});

function Ms(e) {
  return la(js, e)
}
var Ns = b(`ZodArray`, (e, t) => {
  Qo(), Cr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => _o(e, t, n, r), e.element = t.element
}, {
  min(e, t) {
    return this.check(ga(e, t))
  },
  nonempty(e) {
    return this.check(ga(1, e))
  },
  max(e, t) {
    return this.check(ha(e, t))
  },
  length(e, t) {
    return this.check(_a(e, t))
  },
  unwrap() {
    return this.element
  }
});

function P(e, t) {
  return Aa(Ns, e, t)
}
var Ps = b(`ZodObject`, (e, t) => {
  Qo(), kr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => yo(e, t, n, r), We(e, `shape`, e => e._zod.def.shape, !1)
}, {
  keyof() {
    return I(Object.keys(this._zod.def.shape))
  },
  catchall(e) {
    return this.clone(g(this._zod.def, {
      catchall: e
    }))
  },
  passthrough() {
    return this.clone(g(this._zod.def, {
      catchall: As()
    }))
  },
  loose() {
    return this.clone(g(this._zod.def, {
      catchall: As()
    }))
  },
  strict() {
    return this.clone(g(this._zod.def, {
      catchall: Ms()
    }))
  },
  strip() {
    return this.clone(g(this._zod.def, {
      catchall: void 0
    }))
  },
  extend(e) {
    return ve(this, e)
  },
  safeExtend(e) {
    return be(this, e)
  },
  merge(e) {
    return xe(this, e)
  },
  pick(e) {
    return he(this, e)
  },
  omit(e) {
    return _e(this, e)
  },
  partial(...e) {
    return Se(Zs, this, e[0])
  },
  exactPartial(...e) {
    return Se($s, this, e[0], `exactPartial`)
  },
  required(...e) {
    return Ce(sc, this, e[0])
  }
});

function Fs(e, t) {
  return new Ps({
    type: `object`,
    shape: e ?? {},
    ..._(t)
  })
}

function F(e, t) {
  return new Ps({
    type: `object`,
    shape: e,
    catchall: Ms(),
    ..._(t)
  })
}
var Is = b(`ZodUnion`, (e, t) => {
  jr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => bo(e, t, n, r), e.options = t.options
});

function Ls(e, t) {
  return new Is({
    type: `union`,
    options: e,
    ..._(t)
  })
}
var Rs = b(`ZodDiscriminatedUnion`, (e, t) => {
  Is.init(e, t), Nr.init(e, t)
});

function zs(e, t, n) {
  return new Rs({
    type: `union`,
    options: t,
    discriminator: e,
    ..._(n)
  })
}
var Bs = b(`ZodIntersection`, (e, t) => {
  Pr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => xo(e, t, n, r)
});

function Vs(e, t) {
  return new Bs({
    type: `intersection`,
    left: e,
    right: t
  })
}
var Hs = b(`ZodTuple`, (e, t) => {
  Qo(), Lr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => So(e, t, n, r)
}, {
  rest(e) {
    return this.clone({
      ...this._zod.def,
      rest: e
    })
  },
  partial() {
    let e = this._zod.def;
    if (e.checks?.length) throw Error(`.partial() cannot be used on tuple schemas containing refinements`);
    return this.clone({
      ...e,
      items: e.items.map(e => new Zs({
        type: `optional`,
        innerType: e
      }))
    })
  }
});

function Us(e, t, n) {
  let r = t instanceof w;
  return new Hs({
    type: `tuple`,
    items: e,
    rest: r ? t : null,
    ..._(r ? n : t)
  })
}
var Ws = b(`ZodRecord`, (e, t) => {
  Qo(), Vr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Eo(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType
});

function Gs(e, t, n) {
  return !t || !t._zod ? new Ws({
    type: `record`,
    keyType: j(),
    valueType: e,
    ..._(t)
  }) : new Ws({
    type: `record`,
    keyType: e,
    valueType: t,
    ..._(n)
  })
}

function Ks(e, t, n) {
  return new Ws({
    type: `record`,
    keyType: e,
    valueType: t,
    ..._(n),
    partial: !0
  })
}
var qs = b(`ZodEnum`, (e, t) => {
  Hr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => po(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
  let n = new Set(Object.keys(t.entries));
  e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new qs({
      ...t,
      checks: [],
      ..._(r),
      entries: i
    })
  }, e.exclude = (e, r) => {
    let i = {
      ...t.entries
    };
    for (let t of e)
      if (n.has(t)) delete i[t];
      else throw Error(`Key ${t} not found in enum`);
    return new qs({
      ...t,
      checks: [],
      ..._(r),
      entries: i
    })
  }
});

function I(e, t) {
  return new qs({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e,
    ..._(t)
  })
}
var Js = b(`ZodLiteral`, (e, t) => {
  Ur.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => mo(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0]
    }
  })
});

function L(e, t) {
  return new Js({
    type: `literal`,
    values: Array.isArray(e) ? e : [e],
    ..._(t)
  })
}
var Ys = b(`ZodTransform`, (e, t) => {
  Qo(), Wr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => go(e, t, n, r), e._zod.parse = (n, r) => {
    if (r.direction === `backward`) throw new Qe(e.constructor.name);
    n.addIssue = r => {
      if (typeof r == `string`) n.issues.push(Pe(r, n.value, t));
      else {
        let t = r;
        t.fatal && (t.continue = !1), t.code ??= `custom`, `input` in t || (t.input = n.value), t.inst ??= e, n.issues.push(Pe(t))
      }
    };
    let i = t.transform(n.value, n);
    return i instanceof Promise ? i.then(e => (n.value = e, n)) : (n.value = i, n)
  }
});

function Xs(e) {
  return new Ys({
    type: `transform`,
    transform: e
  })
}
var Zs = b(`ZodOptional`, (e, t) => {
  Kr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Io(e, t, n, r), e.unwrap = () => e._zod.def.innerType
});

function Qs(e) {
  return new Zs({
    type: `optional`,
    innerType: e
  })
}
var $s = b(`ZodExactOptional`, (e, t) => {
  qr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Io(e, t, n, r), e.unwrap = () => e._zod.def.innerType
});

function ec(e) {
  return new $s({
    type: `optional`,
    innerType: e
  })
}
var tc = b(`ZodNullable`, (e, t) => {
  Jr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Do(e, t, n, r), e.unwrap = () => e._zod.def.innerType
});

function nc(e) {
  return new tc({
    type: `nullable`,
    innerType: e
  })
}
var rc = b(`ZodDefault`, (e, t) => {
  Yr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => jo(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap
});

function ic(e, t) {
  return new rc({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : se(t)
    }
  })
}
var ac = b(`ZodPrefault`, (e, t) => {
  Zr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Mo(e, t, n, r), e.unwrap = () => e._zod.def.innerType
});

function oc(e, t) {
  return new ac({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : se(t)
    }
  })
}
var sc = b(`ZodNonOptional`, (e, t) => {
  Qr.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Oo(e, t, n, r), e.unwrap = () => e._zod.def.innerType
});

function cc(e, t) {
  return new sc({
    type: `nonoptional`,
    innerType: e,
    ..._(t)
  })
}
var lc = b(`ZodCatch`, (e, t) => {
  ti.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => No(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap
});

function uc(e, t) {
  return new lc({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : Ke(t)
  })
}
var dc = b(`ZodPipe`, (e, t) => {
  ni.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Po(e, t, n, r), e.in = t.in, e.out = t.out
});

function fc(e, t) {
  return new dc({
    type: `pipe`,
    in: e,
    out: t
  })
}
var pc = b(`ZodReadonly`, (e, t) => {
  ii.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => Fo(e, t, n, r), e.unwrap = () => e._zod.def.innerType
});

function mc(e) {
  return new pc({
    type: `readonly`,
    innerType: e
  })
}
var hc = b(`ZodCustom`, (e, t) => {
  oi.init(e, t), A.init(e, t), e._zod.processJSONSchema = (t, n, r) => ho(e, t, n, r)
});

function gc(e, t = {}) {
  return ja(hc, e, t)
}

function _c(e, t) {
  return Ma(e, t)
}
var vc = {};

function yc(e) {
  vc = e
}

function bc(e) {
  return Object.hasOwn(vc, e) ? vc[e]?.tipos ?? [] : []
}

function xc(e) {
  return Object.hasOwn(vc, e) ? vc[e]?.dex : void 0
}
var R = (e, t) => Ds().min(e).max(t),
  Sc = e => new Set(e).size === e.length,
  z = {
    texto: 32,
    apodo: 16,
    equipo: 6,
    movimientos: 4,
    accionesPorIntencion: 4,
    espera: 4,
    coordenada: 2e3,
    tick: 216e3,
    esperaCargaMs: 3e4,
    token: 3500,
    amigos: 100,
    entrantes: 50,
    salientes: 20,
    bloqueados: 100,
    invitacion: 60,
    esquiva: 600,
    equiposGuardados: 6,
    miembrosGuardados: 3,
    idDeCatalogo: 32767,
    nombreDeEquipo: 24,
    favoritosDeEquipos: 2,
    lugaresDeCompetitivo: 3,
    lugarDeColeccion: 254,
    salasPublicas: 30
  },
  B = (e, t) => Ts().min(e).max(t),
  V = j().min(1).max(z.texto).regex(/^[A-Za-z0-9_-]+$/),
  H = j().min(1).max(z.texto).regex(/^[a-z0-9-]+$/),
  Cc = j().length(6).regex(/^[ABCDEFGHJKLMNPQRSTUVWXYZ]{6}$/),
  wc = j().min(2).max(z.apodo).regex(/^[\p{L}\p{N}_-]+(?: [\p{L}\p{N}_-]+)*$/u),
  U = R(0, 1),
  Tc = I([`facil`, `normal`, `dificil`]),
  Ec = I([`1v1`, `2v2`]),
  Dc = Ls([L(3), L(6)]),
  Oc = I([`competitivo`, `libre`]),
  kc = I([`estadio`, `roca`, `agua`, `electrica`, `planta`, `veneno`, `psiquica`, `fuego`, `tierra`, `hielo`, `dojo`, `cementerio`, `nido`, ...(window.__PR_ARENAS_NUEVAS?.ids ?? [])]),
  Ac = Ls([kc, L(`azar`)]),
  W = F({
    x: B(-z.coordenada, z.coordenada),
    z: B(-z.coordenada, z.coordenada)
  }),
  jc = j().min(20).max(z.token).regex(/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/),
  G = j().length(8).regex(/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/),
  Mc = j().min(3).max(z.apodo).regex(/^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ_-]+$/),
  Nc = I([`desconectado`, `conectado`, `enSala`, `enCombate`]),
  Pc = F({
    t: L(`renovar`),
    token: jc
  }),
  Fc = F({
    t: L(`elegirApodo`),
    apodo: Mc
  }),
  Ic = I([`prueba`, `comoSeJuega`]),
  Lc = F({
    t: L(`marcar`),
    marca: Ic
  }),
  Rc = F({
    t: L(`agregarAmigo`),
    codigo: G.optional(),
    apodo: Mc.optional()
  }).refine(e => e.codigo === void 0 != (e.apodo === void 0), { error: () => window.PR_CONSOLA.texto(`codigoOApodo`) }),
  zc = F({
    t: L(`responderAmistad`),
    codigo: G,
    aceptar: N()
  }),
  Bc = F({
    t: L(`quitarAmigo`),
    codigo: G
  }),
  Vc = F({
    t: L(`bloquear`),
    codigo: G
  }),
  Hc = F({
    t: L(`desbloquear`),
    codigo: G
  }),
  Uc = F({
    t: L(`invitar`),
    codigo: G
  }),
  Wc = F({
    t: L(`borrarCuenta`),
    confirmar: L(`BORRAR`)
  }),
  Gc = F({
    t: L(`cuenta`),
    apodo: Mc.nullable(),
    codigo: G,
    cambioDeApodoEn: R(0, 86400),
    marcas: P(Ic).max(Ic.options.length).optional()
  }),
  Kc = {
    codigo: G,
    apodo: Mc
  },
  qc = F({
    ...Kc,
    estado: Nc
  }),
  Jc = F(Kc),
  Yc = F({
    t: L(`amigos`),
    amigos: P(qc).max(z.amigos),
    entrantes: P(Jc).max(z.entrantes),
    salientes: P(Jc).max(z.salientes),
    bloqueados: P(Jc).max(z.bloqueados)
  }),
  Xc = F({
    t: L(`presencia`),
    codigo: G,
    estado: Nc
  }),
  Zc = F({
    t: L(`invitacion`),
    de: Jc,
    sala: Cc,
    modo: Ec,
    segundos: R(1, z.invitacion)
  }),
  Qc = F({
    t: L(`hecho`),
    accion: I([`invitacionEnviada`]),
    codigo: G
  }),
  $c = F({
    t: L(`cuentaBorrada`),
    completa: N()
  }),
  el = F({
    x: B(-1, 1),
    z: B(-1, 1)
  }),
  tl = zs(`a`, [F({
    a: L(`lanzar`),
    slot: R(0, z.movimientos - 1)
  }), F({
    a: L(`esquivar`)
  }), F({
    a: L(`saltar`)
  }), F({
    a: L(`descansar`)
  }), F({
    a: L(`salida`)
  }), F({
    a: L(`cambiar`),
    slot: R(0, z.equipo - 1),
    caida: W.optional()
  })]),
  nl = F({
    key: H,
    movimientos: P(H).max(z.movimientos)
  }),
  rl = j().length(64).regex(/^[0-9a-f]{64}$/),
  il = F({
    t: L(`hola`),
    version: R(0, 1e3),
    apodo: wc,
    reanudar: rl.optional(),
    token: jc.optional()
  }),
  al = F({
    t: L(`crearSala`),
    modo: Ec,
    titulares: Dc,
    nivelBot: Tc.nullable(),
    combate: Oc.optional(),
    publica: N().optional()
  }),
  ol = F({
    t: L(`entrarSala`),
    codigo: Cc,
    lado: U.optional()
  }),
  sl = F({
    t: L(`verSala`),
    codigo: Cc
  }),
  cl = F({
    t: L(`asiento`),
    lado: U
  }),
  ll = F({
    t: L(`esperar`)
  }),
  ul = F({
    t: L(`equipo`),
    miembros: P(nl).min(1).max(z.equipo).optional(),
    titulares: P(R(0, z.equipo - 1)).min(1).max(z.equipo).optional(),
    lugares: P(R(0, z.lugarDeColeccion)).length(z.lugaresDeCompetitivo).optional()
  }).refine(e => e.miembros !== void 0 && e.titulares !== void 0 && e.lugares === void 0 || e.miembros === void 0 && e.titulares === void 0 && e.lugares !== void 0, { error: () => window.PR_CONSOLA.texto(`libreOCompetitivo`) }),
  dl = F({
    t: L(`listo`),
    listo: N()
  }),
  fl = F({
    t: L(`empezar`)
  }),
  pl = F({
    t: L(`arena`),
    arena: Ac
  }),
  ml = F({
    t: L(`visibilidad`),
    publica: N()
  }),
  hl = F({
    t: L(`listarSalas`)
  }),
  gl = F({
    t: L(`echar`),
    jugadorId: V
  }),
  _l = F({
    t: L(`intencion`),
    tick: R(0, z.tick),
    mover: el,
    apuntar: W,
    acciones: P(tl).max(z.accionesPorIntencion),
    apuntaCaida: N().optional()
  }),
  vl = F({
    t: L(`ping`),
    n: R(0, 1e6)
  }),
  yl = F({
    t: L(`salir`)
  }),
  bl = R(0, 1e6),
  xl = R(0, z.equiposGuardados - 1),
  Sl = j().min(1).max(2 * z.nombreDeEquipo),
  Cl = R(1, z.idDeCatalogo),
  wl = F({
    nombre: Sl,
    miembros: P(F({
      dex: Cl,
      movimientos: P(Cl).max(z.movimientos)
    })).min(1).max(z.miembrosGuardados)
  }),
  Tl = F({
    t: L(`listarEquipos`),
    n: bl
  }),
  El = F({
    t: L(`guardarEquipo`),
    n: bl,
    slot: xl,
    equipo: wl
  }),
  Dl = F({
    t: L(`borrarEquipo`),
    n: bl,
    slot: xl
  }),
  Ol = F({
    t: L(`activarEquipo`),
    n: bl,
    slot: xl
  }),
  kl = P(xl).max(z.favoritosDeEquipos).refine(e => new Set(e).size === e.length, { error: () => window.PR_CONSOLA.texto(`favoritoRepetido`) }),
  Al = e => (e.favoritos ?? []).every(t => t < e.equipos.length),
  jl = F({
    t: L(`importarEquipos`),
    n: bl,
    equipos: P(wl).min(1).max(z.equiposGuardados),
    activo: xl,
    favoritos: kl.optional()
  }).refine(e => e.activo < e.equipos.length, { error: () => window.PR_CONSOLA.texto(`activoFuera`) }).refine(Al, { error: () => window.PR_CONSOLA.texto(`favoritoFuera`) }),
  Ml = F({
    t: L(`favoritosEquipos`),
    n: bl,
    favoritos: kl
  }),
  Nl = I([`nombre`, `miembros`, `especie`, `repetido`, `movimiento`, `movimientos`, `incompleto`, `lleno`, `hueco`, `noExiste`, `noVacia`, `demasiados`]),
  Pl = F({
    t: L(`equipos`),
    n: bl.optional(),
    equipos: P(wl).max(z.equiposGuardados),
    activo: xl.nullable(),
    favoritos: kl.optional(),
    rechazo: Nl.optional()
  }).refine(e => e.activo === null ? e.equipos.length === 0 : e.activo < e.equipos.length, { error: () => window.PR_CONSOLA.texto(`activoFuera`) }).refine(Al, { error: () => window.PR_CONSOLA.texto(`favoritoFuera`) }),
  K = {
    objeto: 255,
    entradas: 255,
    cantidad: 20,
    precio: 1e6,
    boletosComprados: 3e4,
    caramelosComprados: 3e4,
    caramelosPorPedido: 10
  },
  q = R(0, 1e6),
  Fl = R(0, 254),
  Il = R(1, K.objeto),
  Ll = F({
    t: L(`market`),
    n: q
  }),
  Rl = F({
    t: L(`comprarBoleto`),
    n: q,
    compras: R(0, K.boletosComprados)
  }),
  zl = F({
    t: L(`comprarCaramelo`),
    n: q,
    compras: R(0, K.caramelosComprados),
    cantidad: R(1, K.caramelosPorPedido)
  }),
  Bl = F({
    t: L(`comprar`),
    n: q,
    objeto: Il
  }),
  Vl = F({
    t: L(`equipar`),
    n: q,
    slot: Fl,
    objeto: Il.optional()
  }),
  Hl = F({
    t: L(`baya`),
    n: q,
    slot: Fl,
    baya: Il.optional()
  }),
  Ul = F({
    t: L(`usarPiedra`),
    n: q,
    slot: Fl,
    objeto: Il
  }),
  Wl = F({
    t: L(`volverShiny`),
    n: q,
    slot: Fl
  }),
  Gl = P(F({
    objeto: Il,
    cantidad: R(1, K.cantidad)
  })).max(K.entradas),
  Kl = F({
    t: L(`marketCatalogo`),
    n: q.optional(),
    objetos: P(F({
      objeto: Il,
      precio: R(0, K.precio),
      desde: R(0, 13)
    })).max(K.entradas),
    boleto: F({
      precio: R(0, K.precio),
      compras: R(0, K.boletosComprados)
    }).optional(),
    caramelo: F({
      precio: R(0, K.precio),
      compras: R(0, K.caramelosComprados)
    }).optional(),
    shiny: F({
      precio: R(0, K.precio)
    }).optional()
  }),
  J = {
    coleccion: 254,
    slot: 254,
    roster: 6,
    titulares: 3,
    starters: 3,
    equipos: 6,
    nombreDeEquipo: 24,
    etapas: 13,
    entrenadores: 29,
    niveles: 100,
    recurso: 1e6,
    pagadosPorDia: 1e3,
    rutas: 255,
    modos: 7
  },
  ql = I(`camper.hiker.brock.swimmer.picnicker.misty.sailor.rocker.ltsurge.beauty.lass.erika.juggler.tamer.koga.psychic.channeler.sabrina.supernerd.burglar.blaine.rocketgrunt.teamrocket.giovanni.lorelei.bruno.agatha.lance.azul`.split(`.`)),
  Jl = R(0, 1e6),
  Yl = R(0, J.slot),
  Xl = R(1, 9999),
  Zl = R(1, 255),
  Ql = F({
    t: L(`historiaEstado`),
    n: Jl
  }),
  $l = F({
    t: L(`historiaEmpezar`),
    n: Jl,
    starters: P(Xl).length(1).refine(Sc, { error: () => window.PR_CONSOLA.texto(`inicialRepetido`) })
  }),
  eu = F({
    t: L(`historiaPelear`),
    n: Jl,
    entrenador: ql,
    titulares: P(Yl).min(1).max(J.roster).refine(Sc, { error: () => window.PR_CONSOLA.texto(`titularRepetido`) }),
    roster: P(Yl).min(1).max(J.roster).refine(Sc, { error: () => window.PR_CONSOLA.texto(`repetidoPlantel`) }).optional(),
    modo: R(1, J.modos).optional()
  }).refine(e => !e.roster || e.titulares.every(t => e.roster?.includes(t)), { error: () => window.PR_CONSOLA.texto(`titularFueraPlantel`) }),
  tu = F({
    t: L(`historiaRuta`),
    n: Jl,
    titulares: P(Yl).min(1).max(J.roster).refine(Sc, { error: () => window.PR_CONSOLA.texto(`titularRepetido`) })
  }),
  nu = F({
    t: L(`historiaSubir`),
    n: Jl,
    slot: Yl,
    niveles: R(0, J.niveles),
    evolucionar: N().optional()
  }),
  ru = F({
    t: L(`historiaMovimientos`),
    n: Jl,
    slot: Yl,
    movimientos: P(Zl).min(1).max(4).refine(Sc, { error: () => window.PR_CONSOLA.texto(`movimientoRepetido`) })
  }),
  iu = R(0, J.equipos - 1),
  au = F({
    equipos: P(F({
      nombre: j().min(1).max(4 * J.nombreDeEquipo),
      lugares: P(Yl).min(1).max(J.roster).refine(Sc, { error: () => window.PR_CONSOLA.texto(`lugarRepetido`) })
    })).min(1).max(J.equipos),
    activo: iu,
    favoritos: P(iu).max(2).refine(Sc, { error: () => window.PR_CONSOLA.texto(`favoritoRepetido`) })
  }).refine(e => e.activo < e.equipos.length && e.favoritos.every(t => t < e.equipos.length), { error: () => window.PR_CONSOLA.texto(`indiceFuera`) }),
  ou = F({
    t: L(`historiaEquipos`),
    n: Jl,
    guardados: au
  }),
  su = R(0, J.recurso),
  cu = F({
    medallas: R(0, 2 ** J.etapas - 1),
    primerasVictorias: R(0, 2 ** J.entrenadores - 1),
    llegadas: R(0, 255),
    caramelos: su,
    oro: su,
    boletos: su,
    desafios: R(1, 2 ** J.modos - 1).optional(),
    pagadosHoy: R(1, J.pagadosPorDia).optional(),
    rutas: R(1, J.rutas).optional(),
    caramelosComprados: R(1, K.caramelosComprados).optional()
  }),
  lu = F({
    slot: Yl,
    dex: Xl,
    nivel: R(1, 100),
    movimientos: P(Zl).max(4),
    objeto: R(1, 255).optional(),
    baya: R(1, 255).optional(),
    evoluciono: L(!0).optional(),
    shiny: L(!0).optional()
  }),
  uu = F({
    etapa: R(1, J.etapas),
    paso: R(0, 2),
    roster: P(F({
      slot: Yl,
      ps: R(0, 100)
    })).min(1).max(J.roster),
    modo: R(1, J.modos).optional()
  }),
  du = I([`sinEmpezar`, `yaEmpezo`, `starters`, `bloqueado`, `fueraDeOrden`, `titulares`, `ocupado`, `sala`, `slot`, `nada`, `movimientos`, `oro`, `objeto`, `especie`, `desafio`, `equipos`]),
  fu = F({
    t: L(`historia`),
    n: Jl.optional(),
    progreso: cu.nullable(),
    coleccion: P(lu).max(J.coleccion),
    run: uu.nullable(),
    rechazo: du.optional(),
    equipos: au.nullable().optional(),
    inventario: Gl.optional(),
    rival: ql.optional()
  }),
  pu = F({
    caramelos: su,
    oro: su,
    boletos: su,
    medalla: N(),
    primeraVictoria: N(),
    llegoAlLider: N(),
    sinPago: I([`abandono`, `tope`, `base`]).nullable(),
    cinta: R(1, J.modos).optional()
  }),
  mu = zs(`tipo`, [F({
    tipo: L(`humano`),
    jugadorId: V,
    apodo: wc,
    listo: N(),
    equipoListo: N(),
    cuenta: L(!0).optional()
  }), F({
    tipo: L(`bot`),
    nivel: Tc
  })]),
  hu = F({
    lado: U,
    indice: R(0, 1),
    ocupante: mu.nullable()
  }),
  gu = I([`esperando`, `jugando`, `terminada`]),
  _u = F({
    jugadorId: V,
    apodo: wc,
    equipoListo: N(),
    cuenta: L(!0).optional()
  }),
  vu = F({
    t: L(`estadoSala`),
    codigo: Cc,
    modo: Ec,
    combate: Oc,
    titulares: Dc,
    nivelBot: Tc.nullable(),
    anfitrion: V,
    arena: Ac,
    fase: gu,
    publica: N(),
    asientos: P(hu).max(4),
    espera: P(_u).max(z.espera)
  }),
  yu = F({
    t: L(`infoSala`),
    codigo: Cc,
    modo: Ec,
    combate: Oc
  }),
  bu = F({
    codigo: Cc,
    modo: Ec,
    combate: Oc,
    arena: Ac,
    ocupados: R(0, 4),
    lugares: R(2, 4),
    fase: I([`esperando`, `jugando`]),
    dueno: wc
  }),
  xu = F({
    t: L(`salasPublicas`),
    salas: P(bu).max(z.salasPublicas)
  }),
  Su = [`rojo`, `azul`, `giovanni`],
  Cu = I(Su),
  wu = F({
    jugadorId: V,
    ladoId: U,
    apodo: wc,
    bot: N(),
    skin: Cu.optional(),
    shiny: R(1, 2 ** z.equipo - 1).optional()
  }),
  Tu = F({
    t: L(`inicio`),
    tick: R(0, z.tick),
    jugadorId: V,
    ladoId: U,
    jugadores: P(wu).min(2).max(4),
    arena: F({
      halfWidth: B(1, z.coordenada),
      depth: B(1, z.coordenada)
    }),
    mapa: kc,
    tickHz: R(1, 240).optional(),
    esperaCargaMs: R(0, z.esperaCargaMs).optional(),
    espectador: L(!0).optional()
  }).refine(e => e.jugadores.some(t => t.jugadorId === e.jugadorId) !== (e.espectador === !0), { error: () => window.PR_CONSOLA.texto(`jugadorYEspectador`) }),
  Eu = B(0, 1),
  Du = B(0, 3600),
  Ou = e => Gs(H, e).refine(e => Object.keys(e).length <= z.movimientos, { error: () => window.PR_CONSOLA.texto(`masDe4Movimientos`) }),
  ku = I([`ataque`, `defensa`, `ataqueEspecial`, `defensaEspecial`, `velocidad`]),
  Au = I([`suelo`, `aire`, `subsuelo`]),
  ju = I([`quemadura`, `congelado`, `veneno`, `veneno-grave`, `mofa`, `paralisis`, `confusion`, `sueno`]),
  Mu = I([`quemadura`, `veneno`, `venenoGrave`, `paralisis`, `sueno`, `congelado`, `confusion`]),
  Nu = R(1, 100),
  Pu = F({
    slot: R(0, z.equipo - 1),
    key: H,
    pos: W,
    mira: B(-10, 10),
    estados: P(Mu).max(8),
    altura: B(-1e3, 2e3).optional(),
    plano: Au.optional(),
    etapas: Ks(ku, R(-6, 6)).optional(),
    mofa: N().optional(),
    apunta: W.optional(),
    nivel: Nu.optional()
  }),
  Fu = F({
    key: H,
    nivel: Nu.optional(),
    hp: B(0, 1e5),
    maxHp: B(1, 1e5),
    pp: Ou(R(0, 1e3)),
    cooldowns: Ou(Du),
    ko: N()
  }),
  Iu = F({
    jugadorId: V,
    ladoId: U,
    activo: R(0, z.equipo - 1).nullable(),
    esperaCambio: Du,
    equipo: P(Fu).max(z.equipo),
    actor: Pu.extend({
      hp: B(0, 1e5),
      maxHp: B(1, 1e5),
      velocidad: B(0, 5e3).optional(),
      esquiva: R(0, z.esquiva).optional()
    }).nullable(),
    enCombate: N().optional(),
    cambiando: N().optional(),
    doble: Pu.extend({
      vida: Eu
    }).optional()
  }),
  Lu = zs(`visto`, [F({
    visto: L(!1)
  }), F({
    visto: L(!0),
    key: H,
    estado: I([`sano`, `herido`, `ko`]),
    activo: N()
  })]),
  Ru = F({
    slot: R(0, z.equipo - 1),
    key: H,
    pos: W,
    doble: L(!0).optional()
  }),
  zu = F({
    jugadorId: V,
    ladoId: U,
    slots: P(Lu).max(z.equipo),
    actor: Pu.extend({
      vida: Eu
    }).nullable(),
    doble: Pu.extend({
      vida: Eu
    }).optional(),
    siluetas: P(Ru).max(2).optional()
  }),
  Bu = F({
    t: L(`snapshot`),
    tick: R(0, z.tick),
    ack: R(-1, z.tick),
    propio: Iu,
    aliados: P(Iu).max(1),
    rivales: P(zu).max(2)
  }),
  Vu = F({
    t: L(`vistaEspectador`),
    tick: R(0, z.tick),
    jugadores: P(zu).max(4)
  }),
  Hu = F({
    t: L(`aviso`),
    aviso: I([`desconectado`, `volvio`, `bot`]),
    jugadorId: V,
    segundos: Du.optional()
  }),
  Uu = {
    jugadorId: V,
    ladoId: U
  },
  Y = {
    ...Uu,
    alDoble: N().optional()
  },
  Wu = zs(`e`, [F({
    e: L(`aviso`),
    tick: R(0, z.tick),
    ...Y,
    movimiento: H,
    segundos: Du,
    hacia: W
  }), F({
    e: L(`lanzo`),
    tick: R(0, z.tick),
    ...Y,
    movimiento: H,
    desde: W,
    hacia: W
  }), F({
    e: L(`pego`),
    tick: R(0, z.tick),
    ...Uu,
    movimiento: H,
    a: V,
    aLado: U,
    dano: R(0, 1e5).optional(),
    efectividad: B(0, 16).optional(),
    devolucion: N().optional(),
    alDoble: N().optional()
  }), F({
    e: L(`cambio`),
    tick: R(0, z.tick),
    ...Uu,
    de: R(0, z.equipo - 1).nullable(),
    a: R(0, z.equipo - 1),
    key: H,
    caida: W
  }), F({
    e: L(`ko`),
    tick: R(0, z.tick),
    ...Y,
    slot: R(0, z.equipo - 1),
    key: H
  }), F({
    e: L(`fin`),
    tick: R(0, z.tick),
    ganador: U.nullable(),
    motivo: I([`ko`, `abandono`, `tiempo`]),
    historia: pu.optional()
  }), F({
    e: L(`fase`),
    tick: R(0, z.tick),
    ...Y,
    movimiento: H,
    proceso: R(0, 2147483647),
    nombre: j().min(1).max(z.texto).regex(/^[A-Za-z0-9-]+$/),
    a: V.optional(),
    en: W.optional()
  }), F({
    e: L(`esquiva`),
    tick: R(0, z.tick),
    ...Y,
    desde: W,
    hasta: W
  }), F({
    e: L(`baldosa`),
    tick: R(0, z.tick),
    ...Y,
    desde: W,
    hasta: W
  }), F({
    e: L(`salto`),
    tick: R(0, z.tick),
    ...Y
  }), F({
    e: L(`estado`),
    tick: R(0, z.tick),
    ...Y,
    cual: ju,
    accion: I([`pone`, `renueva`, `quita`])
  }), F({
    e: L(`etapa`),
    tick: R(0, z.tick),
    ...Y,
    stat: ku,
    cambio: R(-12, 12)
  }), F({
    e: L(`cura`),
    tick: R(0, z.tick),
    ...Y,
    cuanto: R(0, 1e5)
  }), F({
    e: L(`danoEstado`),
    tick: R(0, z.tick),
    ...Y,
    cual: I([`quemadura`, `veneno`, `lava`, `cerco`]),
    dano: R(0, 1e5),
    n: R(0, 1e3)
  }), F({
    e: L(`marca`),
    tick: R(0, z.tick),
    ...Y,
    cual: I([`inmune`, `resiste`, `desperto`, `mofaBloquea`, `sinEfecto`, `impulso`])
  }), F({
    e: L(`objeto`),
    tick: R(0, z.tick),
    ...Y,
    objeto: Il
  })]),
  Gu = F({
    t: L(`eventos`),
    eventos: P(Wu).max(64)
  }),
  Ku = R(0, 1e6),
  qu = R(0, J.slot),
  Ju = R(1, 9999),
  Yu = j().regex(/^[A-Za-z0-9]{2,32}$/),
  Xu = [`articuno`, `zapdos`, `moltres`, `mewtwo`, `mew`, `scream-tail`, `sandy-shocks`],
  Zu = I(Xu),
  Qu = F({
    t: L(`verSafari`),
    n: Ku
  }),
  $u = F({
    t: L(`safari`),
    n: Ku,
    id: R(1, 2 ** 31 - 1),
    tiradas: Ls([L(1), L(10)])
  }),
  ed = F({
    t: L(`misiones`),
    n: Ku
  }),
  td = F({
    t: L(`reclamar`),
    n: Ku,
    id: Yu
  }),
  nd = F({
    t: L(`historiaLegendario`),
    n: Ku,
    legendario: Zu,
    titulares: P(qu).min(1).max(J.roster).refine(Sc, { error: () => window.PR_CONSOLA.texto(`titularRepetido`) })
  }),
  rd = I([`sinEmpezar`, `boletos`, `coleccion`, `incompleta`]),
  id = P(Ju).max(151),
  ad = F({
    dex: Ju,
    nivel: R(1, 100),
    intermedia: N(),
    repetido: N(),
    oro: R(0, 1e3),
    slot: qu.optional(),
    shiny: L(!0).optional()
  }),
  od = F({
    t: L(`estadoSafari`),
    n: Ku.optional(),
    pool: F({
      basicos: id,
      intermedias: id
    }),
    tasaIntermedia: R(0, 100),
    nivel: R(1, 100),
    costo: R(1, 100),
    canje: F({
      oroPorRepetido: R(0, 1e3)
    }),
    tirada: F({
      id: R(1, 2 ** 31 - 1),
      sacados: P(ad).min(1).max(10)
    }).optional(),
    rechazo: rd.optional()
  }),
  sd = F({
    id: Yu,
    progreso: R(0, 1e6),
    meta: R(1, 1e6),
    boletos: R(0, 1e3),
    oro: R(0, 1e6).optional(),
    reclamada: N()
  }),
  cd = F({
    id: Zu,
    estado: I([`bloqueado`, `disponible`, `vencido`]),
    nivel: R(1, 100),
    // Paradox Pokémon: their challenge is in MISSIONS, not in ACHIEVEMENTS; `titulares` = the 3 of their line (slots)
    paradoja: N().optional(),
    faltaEquipo: N().optional(),
    titulares: P(qu).max(3).optional()
  }),
  ld = F({
    t: L(`estadoMisiones`),
    n: Ku.optional(),
    renueva: R(0, 604800),
    tipo: j().regex(/^[a-z]{3,10}$/),
    misiones: P(sd).max(64),
    logros: P(sd).max(64),
    legendarios: P(cd).max(Xu.length),
    rechazo: rd.optional()
  }),
  X = {
    pasosDeDireccion: 16,
    ticks: 36e3,
    entradasPorTramo: 400,
    tramos: 128,
    bytesPorTramo: 3400
  };

function ud(e) {
  let t = X.pasosDeDireccion,
    n = e => Math.max(-t, Math.min(t, Math.round(e * t))) / t;
  return {
    x: n(e.x),
    z: n(e.z)
  }
}
var dd = e => ({
  x: Math.round(e.x),
  z: Math.round(e.z)
});

function fd(e) {
  let t = e.acciones.map(e => e.a === `cambiar` && e.caida ? {
    ...e,
    caida: dd(e.caida)
  } : e);
  return {
    mover: ud(e.mover),
    apuntar: dd(e.apuntar),
    acciones: t,
    ...e.apuntaCaida ? {
      apuntaCaida: !0
    } : {}
  }
}
var pd = class {
  entradas = [];
  ultimoTick = 0;
  mover = {
    x: 0,
    z: 0
  };
  apuntar = null;
  caida = !1;
  enCurso = null;
  tick(e, t) {
    this.enCurso = {
      tick: e,
      i: t
    }
  }
  cerrar(e) {
    let t = this.enCurso;
    if (this.enCurso = null, !t) return;
    let {
      i: n
    } = t, r = n.acciones.some(e => e.a === `lanzar`), i = n.apuntaCaida === !0, a = (e || r || i) && (this.apuntar === null || this.apuntar.x !== n.apuntar.x || this.apuntar.z !== n.apuntar.z);
    (n.mover.x !== this.mover.x || n.mover.z !== this.mover.z || a || i !== this.caida || n.acciones.length !== 0) && (this.entradas.push(md(t.tick - this.ultimoTick, n, a || i || n.acciones.length > 0 ? n.apuntar : null)), this.ultimoTick = t.tick, this.mover = n.mover, this.caida = i, (a || i || n.acciones.length > 0) && (this.apuntar = n.apuntar))
  }
  get registro() {
    return [...this.entradas]
  }
};

function md(e, t, n) {
  let r = X.pasosDeDireccion,
    i = Math.round(t.mover.x * r),
    a = Math.round(t.mover.z * r);
  if (!n) return [e, i, a];
  let o = +!!t.apuntaCaida;
  return t.acciones.length > 0 ? [e, i, a, n.x, n.z, o, [...t.acciones]] : o === 1 ? [e, i, a, n.x, n.z, 1] : [e, i, a, n.x, n.z]
}

function hd(e) {
  let t = [],
    n = [],
    r = 2;
  for (let i of e) {
    let e = JSON.stringify(i).length + 1;
    n.length > 0 && (r + e > X.bytesPorTramo || n.length >= X.entradasPorTramo) && (t.push(n), n = [], r = 2), n.push(i), r += e
  }
  return n.length > 0 && t.push(n), t.length <= X.tramos ? t : null
}
var gd = j().regex(/^[A-Za-z0-9_-]{22}$/),
  _d = j().min(40).max(3900),
  vd = F({
    ps: B(1, 20),
    dano: B(.1, 10),
    curas: R(0, 20).optional()
  }),
  yd = F({
    key: H,
    movimientos: P(H).min(1).max(z.movimientos),
    nivel: R(1, 100).optional(),
    hp: B(.001, 1).optional(),
    equipable: R(0, z.idDeCatalogo).optional(),
    baya: R(0, z.idDeCatalogo).optional(),
    shiny: N().optional(),
    refuerzo: vd.optional()
  }),
  bd = F({
    habilidad: B(1, 6),
    personalidad: I([`agresivo`, `defensivo`, `balanceado`]),
    combo: I([`erika`, `koga`, `sabrina`, `blaine`]).optional()
  }),
  xd = F({
    t: L(`historiaArranque`),
    pelea: gd,
    semilla: R(1, 2 ** 31 - 1),
    mapa: kc,
    ticks: R(1, X.ticks),
    plazoS: R(1, 86400),
    propio: P(yd).min(1).max(z.equipo),
    rival: F({
      equipo: P(yd).min(1).max(z.equipo),
      ia: bd,
      entrenador: ql,
      nombre: j().min(1).max(z.texto)
    }),
    firma: _d.optional()
  }),
  Sd = F({
    ganador: U.nullable(),
    motivo: I([`ko`, `abandono`, `tiempo`]),
    anulada: L(!0).optional(),
    noVerificada: L(!0).optional()
  }),
  Cd = I([`pelea`, `plazo`, `registro`, `base`]),
  wd = F({
    t: L(`historiaVerificada`),
    pelea: gd,
    fin: Sd.optional(),
    historia: pu.nullable().optional(),
    rechazo: Cd.optional()
  }),
  Td = R(0, X.ticks),
  Ed = R(-X.pasosDeDireccion, X.pasosDeDireccion),
  Dd = R(-z.coordenada, z.coordenada),
  Od = Ls([L(0), L(1)]),
  kd = Ls([Us([Td, Ed, Ed]), Us([Td, Ed, Ed, Dd, Dd]), Us([Td, Ed, Ed, Dd, Dd, Od]), Us([Td, Ed, Ed, Dd, Dd, Od, P(tl).min(1).max(z.accionesPorIntencion)])]),
  Ad = F({
    t: L(`historiaTramo`),
    pelea: gd,
    i: R(0, X.tramos - 1),
    e: P(kd).min(1).max(X.entradasPorTramo)
  }),
  jd = 99999,
  Md = F({
    t: L(`historiaEntrega`),
    pelea: gd,
    tramos: R(0, X.tramos),
    ticks: R(1, X.ticks),
    dice: F({
      ganador: U.nullable(),
      motivo: I([`ko`, `tiempo`])
    }),
    vista: R(0, jd).optional()
  }),
  Nd = F({
    t: L(`historiaAbandono`),
    pelea: gd
  }),
  Pd = F({
    t: L(`historiaRetomar`),
    pelea: gd,
    firma: _d
  }),
  Fd = I(`version.malformado.flood.orden.salaInexistente.salaLlena.asientoOcupado.equipoInvalido.noAnfitrion.echado.faltanListos.limiteSalas.limiteConexiones.inactivo.servidorLleno.reanudacion.reemplazado.token.sinCuenta.sesionVencida.cuentasNoDisponibles.sinApodo.apodoTomado.apodoInvalido.cambioDeApodo.noEncontrado.limiteAmigos.limiteSolicitudes.demasiadasSolicitudes.loBloqueaste.amigoNoDisponible.limiteInvitaciones`.split(`.`)),
  Id = F({
    t: L(`error`),
    codigo: Fd,
    detalle: j().max(64).optional()
  }),
  Ld = F({
    t: L(`bienvenida`),
    version: R(0, 1e3),
    jugadorId: V,
    tickHz: R(1, 240),
    snapshotHz: R(1, 240),
    reanudacion: rl.optional()
  }),
  Rd = zs(`t`, [il, al, ol, cl, ll, ul, dl, fl, pl, sl, gl, _l, vl, yl, ml, hl, Pc, Fc, Rc, zc, Bc, Vc, Hc, Uc, Wc, Lc, Tl, El, Dl, Ol, jl, Ml, Ql, $l, eu, tu, nu, ru, ou, Qu, $u, ed, td, nd, Ad, Md, Nd, Pd, Ll, Bl, Vl, Hl, Ul, Rl, zl, Wl]),
  zd = zs(`t`, [Id, Ld, vu, yu, xu, Tu, Bu, Vu, Gu, F({
    t: L(`pong`),
    n: R(0, 1e6),
    tick: R(0, z.tick)
  }), Hu, Gc, Yc, Xc, Zc, Qc, $c, Pl, fu, od, ld, Kl, xd, wd]);

function Bd(e) {
  let t;
  try {
    t = JSON.parse(e)
  } catch {
    return null
  }
  let n = zd.safeParse(t);
  return n.success ? n.data : null
}
var Vd = {
    melee: {
      distancia: 60,
      entraDesde: 100,
      frenaA: 0,
      escapaA: 0,
      sostenerBajo: .35,
      salida: 0,
      abreConControl: !1
    },
    rango: {
      distancia: 150,
      entraDesde: 0,
      frenaA: 120,
      escapaA: 70,
      sostenerBajo: .45,
      salida: 0,
      abreConControl: !1
    },
    bruiser: {
      distancia: 95,
      entraDesde: 130,
      frenaA: 0,
      escapaA: 0,
      sostenerBajo: .4,
      salida: 0,
      abreConControl: !1
    },
    controlador: {
      distancia: 135,
      entraDesde: 0,
      frenaA: 110,
      escapaA: 60,
      sostenerBajo: .45,
      salida: 0,
      abreConControl: !0
    },
    tanque: {
      distancia: 85,
      entraDesde: 0,
      frenaA: 70,
      escapaA: 0,
      sostenerBajo: .6,
      salida: 0,
      abreConControl: !1
    },
    speedster: {
      distancia: 70,
      entraDesde: 120,
      frenaA: 0,
      escapaA: 0,
      sostenerBajo: .4,
      salida: 1.1,
      abreConControl: !1
    }
  },
  Hd = 20,
  Ud = (e, ...t) => t.some(t => e.listo.has(t)),
  Wd = [{
    q: `escapar`,
    vale: (e, t) => e.escapaA > 0 && t.d < e.escapaA && Ud(t, `escape`, `peel`)
  }, {
    q: `frenar`,
    vale: (e, t, n) => e.frenaA > 0 && t.d < e.frenaA && n && !t.rivalControlado && Ud(t, `control`, `peel`)
  }, {
    q: `kitear`,
    vale: (e, t) => e.salida > 0 && t.saliendo
  }, {
    q: `retener`,
    vale: (e, t) => e.entraDesde > 0 && t.trasCarga && t.acercamiento < -20 && !t.rivalControlado && Ud(t, `control`)
  }, {
    q: `controlar`,
    vale: (e, t) => e.abreConControl && !t.abrio && !t.rivalControlado && Ud(t, `control`, `zona`)
  }, {
    q: `entrar`,
    vale: (e, t) => e.entraDesde > 0 && t.d >= e.entraDesde && Ud(t, `carga`)
  }, {
    q: `preparar`,
    vale: (e, t, n) => t.d > Math.max(e.distancia, 120) * 1.25 && !n && Ud(t, `potenciador`)
  }];

function Gd(e, t) {
  let n = t.acercamiento > Hd,
    r = e.distancia <= 100 ? [`pegar`, `kitear`] : [`kitear`, `pegar`];
  return [...Wd.filter(r => r.vale(e, t, n)).map(e => e.q), ...r]
}
var Kd = {
    agresivo: {
      intenciones: {
        entrar: 1.5,
        pegar: 1.4,
        retener: 1.2,
        frenar: .7,
        escapar: .6,
        kitear: .7
      },
      distancia: .85
    },
    defensivo: {
      intenciones: {
        entrar: .6,
        pegar: .8,
        frenar: 1.3,
        escapar: 1.4,
        kitear: 1.6,
        controlar: 1.2
      },
      distancia: 1.15
    },
    balanceado: {
      intenciones: {},
      distancia: 1
    }
  },
  qd = e => 1 - .1 * e;

function Jd(e, t, n = `balanceado`) {
  let r = Gd(e, t),
    i = Kd[n].intenciones,
    a = r[0] ?? `pegar`,
    o = -1 / 0;
  return r.forEach((e, t) => {
    let n = qd(t) * (i[e] ?? 1);
    n > o + 1e-9 && (a = e, o = n)
  }), a
}

function Yd(e, t) {
  let n = Kd[t].distancia;
  return n === 1 ? e : {
    ...e,
    distancia: e.distancia * n,
    frenaA: e.frenaA * n,
    escapaA: e.escapaA * n
  }
}
var Xd = {
  entrar: {
    carga: 5,
    contacto: 1,
    control: 1
  },
  pegar: {
    contacto: 4,
    carga: 2,
    area: 3,
    rayo: 2,
    proyectil: 2,
    control: 2,
    agarre: 2,
    zona: 1,
    potenciador: 1
  },
  frenar: {
    peel: 5,
    control: 4,
    agarre: 3,
    area: 2,
    escape: 1,
    zona: 2
  },
  retener: {
    control: 5,
    agarre: 3,
    carga: 2,
    contacto: 1
  },
  escapar: {
    escape: 5,
    peel: 4,
    control: 2
  },
  kitear: {
    proyectil: 4,
    rayo: 4,
    area: 3,
    zona: 2,
    control: 2,
    contacto: 1,
    potenciador: 1
  },
  controlar: {
    control: 5,
    zona: 4,
    peel: 1
  },
  preparar: {
    potenciador: 5,
    zona: 2,
    sosten: 2
  }
};

function Zd(e, t, n) {
  let r = Xd[t],
    i = 0;
  for (let t of e)(!n || t !== `control` && t !== `peel` && t !== `agarre`) && (i += r[t] ?? 0);
  let a = e.some(e => e === `contacto` || e === `proyectil` || e === `rayo` || e === `area`);
  return i > 0 ? i : a ? .5 : 0
}

function Qd(e, t) {
  let n = Math.max(0, ...e);
  if (!(n > 0)) return -1;
  let r = e.flatMap((e, t) => e >= n - 1e-9 ? [t] : []);
  return r[Math.min(r.length - 1, Math.floor(t * r.length))] ?? -1
}

function $d(e) {
  let {
    haciaRival: t,
    costado: n
  } = e;
  return e.cargaCaminando ? t : e.d > e.rango + e.tolerancia ? {
    x: n.x * e.rodeo + t.x,
    z: n.z * e.rodeo + t.z
  } : e.d < e.rango - e.tolerancia ? {
    x: n.x * .4 - t.x,
    z: n.z * .4 - t.z
  } : n
}

function ef(e, t) {
  if (!t) return null;
  let n = t.x - e.x,
    r = t.z - e.z;
  return Math.hypot(n, r) <= 20 ? null : {
    x: n,
    z: r
  }
}
var tf = [`facil`, `normal`, `dificil`],
  nf = .65,
  rf = {
    dificil: {
      reaccion: .2,
      ruidoReaccion: 0,
      esquiva: 1,
      reservaEsquiva: .15,
      saleDeAreas: .33,
      pesaTipos: .7,
      leeContacto: !0,
      protegeContacto: 1,
      errorPunteria: 0,
      tiroSinBlanco: 0,
      cadencia: 1,
      duda: 0,
      dudaSegundos: 0,
      eligeMejor: 1,
      movimiento: `kitea`,
      dashOut: !0,
      escapa: !0,
      descansa: !0,
      personalidad: `balanceado`,
      combos: [],
      sufreNiebla: !1,
      usaNiebla: !1,
      prefiereGas: !1,
      castigo: !1,
      quieto: 0,
      quietoSegundos: 0,
      cambios: [`estado`, `vidaBaja`, `desventaja`, `amenaza`],
      leeTipos: !0,
      apuntar: .3,
      pisoEntreTiros: .8,
      anticipa: .3,
      buscaLineaTras: 0,
      frenoHielo: .9,
      huyePorBaldosa: !0,
      acecho: 1
    },
    normal: {
      reaccion: .45,
      ruidoReaccion: 0,
      esquiva: .35,
      reservaEsquiva: .1,
      saleDeAreas: .1,
      pesaTipos: .35,
      leeContacto: !0,
      protegeContacto: 1,
      errorPunteria: 6,
      tiroSinBlanco: .1,
      cadencia: 1.8,
      duda: 0,
      dudaSegundos: 0,
      eligeMejor: .7,
      movimiento: `mantiene`,
      dashOut: !1,
      escapa: !1,
      descansa: !1,
      personalidad: `balanceado`,
      combos: [],
      sufreNiebla: !1,
      usaNiebla: !1,
      prefiereGas: !1,
      castigo: !1,
      quieto: 0,
      quietoSegundos: 0,
      cambios: [`vidaBaja`, `desventaja`],
      leeTipos: !0,
      apuntar: .5,
      pisoEntreTiros: 1.1,
      anticipa: .22,
      buscaLineaTras: .25,
      frenoHielo: .75,
      huyePorBaldosa: !1,
      acecho: .5
    },
    facil: {
      reaccion: .7,
      ruidoReaccion: 0,
      esquiva: .1,
      reservaEsquiva: 0,
      saleDeAreas: 0,
      pesaTipos: .05,
      leeContacto: !1,
      protegeContacto: .4,
      errorPunteria: 14,
      tiroSinBlanco: .15,
      cadencia: 1.8,
      duda: .1,
      dudaSegundos: .6,
      eligeMejor: .45,
      movimiento: `directo`,
      dashOut: !1,
      escapa: !1,
      descansa: !1,
      personalidad: `balanceado`,
      combos: [],
      sufreNiebla: !1,
      usaNiebla: !1,
      prefiereGas: !1,
      castigo: !1,
      quieto: .2,
      quietoSegundos: 1,
      cambios: [],
      leeTipos: !1,
      apuntar: .6,
      pisoEntreTiros: 1.2,
      anticipa: .15,
      buscaLineaTras: .5,
      frenoHielo: .6,
      huyePorBaldosa: !1,
      acecho: .2
    }
  },
  af = `dificil`;

function of(e = af) {
  return typeof e == `string` ? rf[e] : e
}

function sf(e, t, n) {
  let r = Math.min(1, Math.max(0, n)),
    i = {};
  for (let n of Object.keys(e)) {
    let a = e[n],
      o = t[n];
    i[n] = typeof a == `number` && typeof o == `number` ? a + (o - a) * r : r < .5 ? a : o
  }
  return i
}

function cf(e) {
  return typeof e == `string` && tf.includes(e)
}

function lf(e, t = af) {
  return cf(e) ? e : t
}

function uf(e, t) {
  if (t === `kitea` || e.cargaCaminando) return $d(e);
  let n = e.d > e.rango + e.tolerancia;
  return t === `mantiene` ? n ? $d(e) : e.costado : n ? e.haciaRival : {
    x: 0,
    z: 0
  }
}

function df(t, n, r) {
  if (r === 0) return n;
  let i = r * Math.PI / 180,
    a = n.x - t.x,
    o = n.z - t.z,
    s = e.cos(i),
    c = e.sin(i);
  return {
    x: t.x + a * s - o * c,
    z: t.z + a * c + o * s
  }
}

function ff(e, t) {
  return e * (2 * t - 1)
}
var pf = (() => {
    try {
      return window.localStorage
    } catch {
      return
    }
  })(),
  mf = {
    nivel: `arena.nivelBot`,
    ftue: `arena.comoSeJuegaVisto`,
    sala: `poketournament.sala`,
    combateSala: `poketournament.combateSala`,
    proveedor: `poketournament.proveedor`,
    sonido: `poketournament.sonido`,
    cafecito: `poketournament.cafecito`
  };

function hf(e) {
  try {
    return pf?.getItem(e) ?? ``
  } catch {
    return ``
  }
}

function gf(e, t) {
  try {
    pf?.setItem(e, t)
  } catch {}
}
var _f = `normal`,
  vf = () => lf(hf(mf.nivel), _f);

function yf() {
  let [e] = hf(mf.sala).split(`:`);
  return e === `2v2` ? `2v2` : `1v1`
}

function bf() {
  let e = hf(mf.proveedor);
  return e === `google` || e === `discord` ? e : null
}
var xf = {
    silencio: !1,
    volumen: .7,
    musica: .35,
    musicaMuda: !1,
    efectosMudos: !1
  },
  Sf = (e, t) => typeof e == `number` && Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : t;

function Cf(e) {
  try {
    let t = JSON.parse(e);
    if (typeof t != `object` || !t) return xf;
    let {
      s: n,
      v: r,
      m: i,
      mm: a,
      em: o
    } = t;
    return {
      silencio: n === !0,
      volumen: Sf(r, xf.volumen),
      musica: Sf(i, xf.musica),
      musicaMuda: a === !0,
      efectosMudos: o === !0
    }
  } catch {
    return xf
  }
}
var wf = e => Math.round(e * 100) / 100;

function Tf(e) {
  return JSON.stringify({
    s: e.silencio,
    v: wf(e.volumen),
    m: wf(e.musica),
    mm: e.musicaMuda,
    em: e.efectosMudos
  })
}
var Ef = class {
    ajustesActuales;
    oculta = !1;
    oyentes = new Set;
    almacen;
    constructor(e) {
      this.almacen = e, this.ajustesActuales = Cf(e.leer())
    }
    get ajustes() {
      return this.ajustesActuales
    }
    get audible() {
      return !this.ajustesActuales.silencio && !this.oculta
    }
    get ganancia() {
      return this.audible && !this.ajustesActuales.efectosMudos ? this.ajustesActuales.volumen : 0
    }
    alternarEfectos() {
      this.cambiar({
        ...this.ajustesActuales,
        efectosMudos: !this.ajustesActuales.efectosMudos
      })
    }
    get gananciaDeMusica() {
      return this.audible && !this.ajustesActuales.musicaMuda ? this.ajustesActuales.musica : 0
    }
    alternarSilencio() {
      this.cambiar({
        ...this.ajustesActuales,
        silencio: !this.ajustesActuales.silencio
      })
    }
    alternarMusica() {
      let e = this.ajustesActuales,
        t = !e.musicaMuda && e.musica > 0;
      this.cambiar({
        ...e,
        musicaMuda: t,
        musica: t || e.musica > 0 ? e.musica : xf.musica
      })
    }
    fijarVolumen(e) {
      this.mover(`volumen`, e)
    }
    fijarVolumenDeMusica(e) {
      this.mover(`musica`, e)
    }
    fijarOculta(e) {
      e !== this.oculta && (this.oculta = e, this.avisar())
    }
    escuchar(e) {
      return this.oyentes.add(e), () => this.oyentes.delete(e)
    }
    mover(e, t) {
      let n = Math.min(1, Math.max(0, t)),
        r = this.ajustesActuales,
        i = e === `musica` && n > 0 ? !1 : r.musicaMuda,
        a = e === `volumen` && n > 0 ? !1 : r.efectosMudos;
      this.cambiar({
        ...r,
        musicaMuda: i,
        efectosMudos: a,
        [e]: n
      })
    }
    cambiar(e) {
      this.ajustesActuales = e, this.almacen.guardar(Tf(e)), this.avisar()
    }
    avisar() {
      for (let e of [...this.oyentes]) e()
    }
  },
  Df = class {
    d;
    turno = 0;
    voz = null;
    constructor(e) {
      this.d = e
    }
    async pedir(e) {
      let t = ++this.turno,
        n = this.d.reloj();
      this.cortar();
      let r = await this.d.motor();
      if (!r || t !== this.turno) return;
      let i = await r.cargarGrito(e);
      !i || t !== this.turno || !this.d.audible() || this.d.reloj() - n > 1.5 || (this.voz = r.tocarGrito(i, !1, 0))
    }
    cortar() {
      this.voz?.cortar(), this.voz = null
    }
  },
  Of = .05,
  kf = class {
    fines = [];
    ultimo = new Map;
    maximas;
    constructor(e = 6) {
      this.maximas = e
    }
    pedir(e, t, n, r = Of) {
      let i = this.ultimo.get(e);
      return i !== void 0 && t - i < Math.max(r, .05) || (this.fines = this.fines.filter(e => e > t), this.fines.length >= this.maximas) ? !1 : (this.fines.push(t + n), this.ultimo.set(e, t), !0)
    }
  },
  Af = {
    pantalla: `lobby`,
    pelea: `arena`,
    resultado: `lobby`
  },
  jf = class {
    actual = null;
    get cancion() {
      return this.actual
    }
    pedir(e) {
      let t = Af[e];
      return t !== this.actual && (this.actual = t, !0)
    }
  },
  Mf = .6,
  Nf = [`pointerdown`, `pointerup`, `touchend`, `keydown`, `click`],
  Z = new Ef({
    leer: () => hf(mf.sonido),
    guardar: e => gf(mf.sonido, e)
  }),
  Pf = new kf,
  Ff = new jf,
  Q = null,
  If = null,
  Lf = null,
  $ = null,
  Rf = !1,
  zf = null,
  Bf = () => Q?.currentTime ?? 0;

function Vf(e) {}
var Hf = e => e.resume().catch(() => void 0);

function Uf() {
  Q && If && Lf && (If.gain.setTargetAtTime(Z.ganancia, Q.currentTime, .02), Lf.gain.setTargetAtTime(Z.gananciaDeMusica, Q.currentTime, .02), $?.musica.fijarActiva(Z.gananciaDeMusica > 0), Z.audible && Q.state === `suspended` && Hf(Q))
}

function Wf() {
  let e = new AudioContext;
  return If = e.createGain(), If.connect(e.destination), Lf = e.createGain(), Lf.connect(e.destination), Q = e, Uf(), e
}
var PRArchivos = {
    lobby: [`menu`],
    arena: [`combate`]
  },
  PRFundido = .6,
  PREspera = 8e3,
  PRDescargar = e => {
    e.pause(), e.removeAttribute(`src`), e.load()
  };
class PRMusica {
  actual = null;
  turno = 0;
  fuente = null;
  pistas = new Map;
  buffers = new Map;
  constructor(e, t, n) {
    this.ctx = e, this.salida = t, this.sint = n
  }
  cargar(e, t = !1) {
    if (!this.pistas.has(e)) {
      let n = new Audio(`/music/${e}.ogg`);
      n.loop = !0, n.preload = `auto`, this.pistas.set(e, new Promise(i => {
        let r = t ? null : setTimeout(() => {
          this.pistas.delete(e), PRDescargar(n), i(null)
        }, PREspera);
        n.addEventListener(`canplay`, () => {
          clearTimeout(r), i(n)
        }, {
          once: !0
        }), n.addEventListener(`error`, () => {
          clearTimeout(r), i(null)
        }, {
          once: !0
        })
      }))
    }
    return this.pistas.get(e)
  }
  async buscar(e, esperar) {
    for (let t of e) {
      if (this.buffers.has(t)) return {
        archivo: t,
        pista: null
      };
      let n = await this.cargar(t, esperar);
      if (n) return {
        archivo: t,
        pista: n
      }
    }
    return null
  }
  tocar(e) {
    this.actual = e;
    let o = ++this.turno,
      l = window.__PR_MUSICA?.archivos(e) ?? PRArchivos[e] ?? [];
    return this.buscar(l, e === `arena`).then(async a => {
      if (this.turno !== o) {
        a?.pista && this.fuente?.pista !== a.pista && this.olvidar(a.archivo);
        return
      }
      let t = a?.pista;
      if (!a) {
        window.PR_CONSOLA.warn(`sinPistaMusica`, null);
        this.soltar(), this.sint.tocar(e);
        await this.esperarSintetizador(o);
        return
      }
      if (this.fuente?.archivo === a.archivo && (this.fuente.nodoLoop || t && !t.paused)) return;
      this.sint.tocar(null), this.soltar();
      let n = this.ctx.createGain(),
        r = this.ctx.currentTime,
        loop = window.__PR_MUSICA?.loopDe?.(a.archivo);
      n.connect(this.salida), n.gain.setValueAtTime(1, r), this.fuente = {
        cancion: e,
        archivo: a.archivo,
        pista: t,
        ganancia: n
      };
      try {
        if (typeof loop == `number`) {
          await this.enganchar(a.archivo, loop, n, o);
          return
        }
        if (!t) {
          t = await this.cargar(a.archivo, e === `arena`);
          if (this.turno !== o || this.fuente?.ganancia !== n) return;
          if (!t) throw Error(window.PR_CONSOLA.texto(`noCargar`, [a.archivo]));
          this.fuente.pista = t
        }
        t.nodoPR || (t.nodoPR = this.ctx.createMediaElementSource(t)), t.nodoPR.connect(n), t.currentTime = 0, await t.play()
      } catch (error) {
        if (this.turno !== o) return;
        window.PR_CONSOLA.warn(`noReproducirMusica`, [a.archivo], error);
        this.soltar(), this.sint.tocar(e);
        await this.esperarSintetizador(o)
      }
    })
  }
  async esperarSintetizador(e) {
    while (this.turno === e && musicaActivada() && this.sint.pista && (!this.sint.pista.arranco || this.ctx.currentTime < this.sint.pista.inicio)) {
      await new Promise(t => setTimeout(t, 30))
    }
  }
  soltar() {
    let e = this.fuente;
    if (this.fuente = null, !e) return;
    let t = this.ctx.currentTime;
    e.ganancia.gain.cancelScheduledValues(t), e.ganancia.gain.setValueAtTime(e.ganancia.gain.value, t), e.ganancia.gain.linearRampToValueAtTime(0, t + PRFundido), setTimeout(() => {
      try {
        e.nodoLoop?.stop()
      } catch {}
      e.nodoLoop?.disconnect(), e.pista?.nodoPR?.disconnect(e.ganancia), e.ganancia.disconnect(), e.pista && this.fuente?.pista !== e.pista && this.olvidar(e.archivo)
    }, PRFundido * 1e3 + 50)
  }
  olvidar(e) {
    let t = this.pistas.get(e);
    this.pistas.delete(e), t?.then(e => e && PRDescargar(e))
  }
  fijarActiva(e) {
    this.sint.fijarActiva(e)
  }
  async enganchar(e, t, n, r) {
    try {
      let o = this.buffers.get(e);
      if (!o) {
        let i = await fetch(`/music/${e}.ogg`);
        if (!i.ok) throw Error(window.PR_CONSOLA.texto(`noCargarEstado`, [e, i.status]));
        let a = await i.arrayBuffer();
        o = await this.ctx.decodeAudioData(a), this.buffers.set(e, o)
      }
      if (this.turno !== r || this.fuente?.ganancia !== n) return;
      let s = this.ctx.createBufferSource(),
        inicio = this.ctx.currentTime;
      s.buffer = o, s.loop = !0, s.loopStart = t, s.loopEnd = o.duration, s.connect(n), s.start(), this.fuente.nodoLoop = s;
      while (this.turno === r && musicaActivada() && this.ctx.currentTime <= inicio) {
        await new Promise(e => setTimeout(e, 30))
      }
    } catch (error) {
      if (this.turno !== r || this.fuente?.ganancia !== n) return;
      window.PR_CONSOLA.warn(`noLoop`, [e], error);
      let i = this.fuente.pista;
      if (!i) {
        i = await this.cargar(e, this.actual === `arena`);
        if (this.turno !== r || this.fuente?.ganancia !== n) return;
        if (!i) throw Error(window.PR_CONSOLA.texto(`noAlternativa`, [e]));
        this.fuente.pista = i
      }
      i.loop = !1, i.nodoPR || (i.nodoPR = this.ctx.createMediaElementSource(i)), i.nodoPR.connect(n), i.addEventListener(`timeupdate`, () => {
        i.duration && i.currentTime > t && i.currentTime >= i.duration - .05 && (i.currentTime = t)
      }), i.currentTime = 0, await i.play()
    }
  }
}

function Gf() {
  try {
    let e = Q ?? Wf();
    e.state === `suspended` && !document.hidden && Hf(e)
  } catch (e) {
    window.PR_CONSOLA.error(`noContextoAudio`, null, e);
    return
  }
  if (Rf || !Q || !If || !Lf) return;
  Rf = !0;
  let e = Q,
    n = If,
    r = Lf;
  zf = t(() => import(`/js/game/engine.js`).then(t => {
    $ = t.crearMotor(e, n, r, Vf), $.musica = new PRMusica(e, r, $.musica), Uf();
    let i = $.musica.tocar(Ff.cancion);
    Ff.cancion === `arena` ? guardarMusicaDePelea(i) : conTopeMusica(i)
  }), __vite__mapDeps([0, 1])).catch(e => {
    Rf = !1, zf = null, window.PR_CONSOLA.error(`noMotorAudio`, null, e)
  })
}

var peleaMusicaLista = Promise.resolve(null);

function musicaActivada() {
  let e = Z.ajustes;
  return !e.silencio && !e.musicaMuda && e.musica > 0
}

function guardarMusicaDePelea(e) {
  return peleaMusicaLista = Promise.resolve(e).then(() => null, e => {
    window.PR_CONSOLA.error(`noPrepararMusica`, null, e);
    return { error: e }
  })
}

function conTopeMusica(e) {
  return Promise.race([Promise.resolve(e).catch(() => {}), new Promise(e => setTimeout(e, PREspera))])
}

function Kf(e) {
  if (!Ff.pedir(e)) return Promise.resolve();
  let t = Ff.cancion,
    n;
  if ($?.musica) {
    n = $.musica.tocar(t);
    return t === `arena` ? guardarMusicaDePelea(n) : conTopeMusica(n)
  }
  // No engine yet: Gf does a single tocar(Ff.cancion) on creation. Do not duplicate here
  // (archivos('arena') is consumed only once).
  n = (zf || Promise.resolve()).then(() => t === `arena` ? peleaMusicaLista : Promise.resolve());
  return t === `arena` ? n : conTopeMusica(n)
}

function esperarSiHayMusica(e) {
  if (!musicaActivada()) return Promise.resolve(null);
  return new Promise((t, n) => {
    let r = !1,
      i = Z.escuchar(() => {
        musicaActivada() || terminar(t, null)
      });
    function terminar(e, t) {
      r || (r = !0, i(), e(t))
    }
    Promise.resolve(e).then(e => terminar(t, e), e => terminar(n, e))
  })
}

function esperarContextoDeMusica() {
  return new Promise((e, t) => {
    let n = Z.escuchar(comprobar);
    Q.addEventListener(`statechange`, comprobar);
    function comprobar() {
      if (!musicaActivada() || Q.state === `running` && !document.hidden) {
        n(), Q.removeEventListener(`statechange`, comprobar), e()
      } else if (Q.state === `closed`) {
        n(), Q.removeEventListener(`statechange`, comprobar), t(Error(window.PR_CONSOLA.texto(`audioCerrado`)))
      }
    }
    comprobar()
  })
}

async function esperarMusicaDePelea() {
  if (!musicaActivada()) return;
  !$ && !zf && Gf();
  !$ && zf && await esperarSiHayMusica(zf);
  if (!musicaActivada()) return;
  if (!$?.musica || !Q) {
    let e = Error(window.PR_CONSOLA.texto(`noIniciarMusica`));
    window.PR_CONSOLA.error(null, null, e);
    throw e
  }
  let e = await esperarSiHayMusica(peleaMusicaLista);
  if (e?.error) throw e.error;
  if (musicaActivada()) await esperarContextoDeMusica()
}

function qf() {
  return $ && Q?.state === `running` && Z.audible ? $ : null
}
// Weather background sound (clima.js): same engine and same effects volume as the rest
window.__PR_SFX_FONDO = {
  motor: qf,
  ctx: () => Q,
  efectos: () => If
};

function Jf(e, t = 0, n) {
  let r = qf();
  r && Pf.pedir(e, Bf() + t, r.duracion(e), n) && r.tocar(e, t)
}

function Yf(e, t, n = 0) {
  let r = qf();
  if (!r) return;
  let i = Bf();
  r.cargarGrito(e).then(a => {
    let o = Bf() - i;
    if (!a || o > n + Mf || !qf()) return;
    let s = Math.max(0, n - o);
    Pf.pedir(`grito-${e}`, Bf() + s, a.duration) && r.tocarGrito(a, t, s)
  })
}
async function Xf() {
  return !$ && zf && await zf, Q?.state === `suspended` && Z.audible && !document.hidden && await Hf(Q), qf()
}

function Zf(e) {
  let t = t => {
    for (let n of new Set(e)) t.cargarGrito(n)
  };
  if ($) return t($);
  zf?.then(() => $ && t($))
}
var Qf = e => e.map(xc).filter(e => e !== void 0);

function $f(e) {
  Zf(Qf(e))
}
var ep = new Df({
  motor: Xf,
  reloj: () => performance.now() / 1e3,
  audible: () => qf() !== null
});

function tp(e) {
  let t = e === void 0 ? void 0 : xc(e);
  t !== void 0 && ep.pedir(t)
}

function np(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLSelectElement || e instanceof HTMLElement && e.isContentEditable
}

function rp(e) {
  e.defaultPrevented || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.key.toLowerCase() !== `m` || np(e.target) || Z.alternarSilencio()
}

function ip(e = window) {
  for (let t of Nf) e.addEventListener(t, Gf, {
    capture: !0,
    passive: !0
  });
  e.addEventListener(`keydown`, rp), e.document.addEventListener(`visibilitychange`, () => Z.fijarOculta(e.document.hidden)), Z.escuchar(Uf), Gf()
}
var ap = `camper.hiker.brock.swimmer.picnicker.misty.sailor.rocker.ltsurge.beauty.lass.erika.juggler.tamer.koga.psychic.channeler.sabrina.supernerd.burglar.blaine.rocketgrunt.teamrocket.lorelei.bruno.agatha.lance.jessie.james.karateka.bugcatcher.fisherman.engineer.birdkeeper.scientist.gentleman.pokemaniac.biker.youngster.oak`.split(`.`),
  op = {
    // Blue's title fight is in the new stadium (futbol). Keep estadio too so anything
    // that still looks up the old arena id finds him.
    estadio: [`azul`],
    futbol: [`azul`],
    roca: [`camper`, `hiker`, `brock`],
    agua: [`swimmer`, `picnicker`, `misty`],
    electrica: [`sailor`, `rocker`, `ltsurge`],
    planta: [`beauty`, `lass`, `erika`],
    veneno: [`juggler`, `tamer`, `koga`],
    psiquica: [`psychic`, `channeler`, `sabrina`],
    fuego: [`supernerd`, `burglar`, `blaine`],
    tierra: [`rocketgrunt`, `teamrocket`, `giovanni`],
    hielo: [`lorelei`],
    dojo: [`bruno`],
    cementerio: [`agatha`],
    nido: [`lance`]
  };
export {
  yc as $, Jd as A, Su as B, ff as C, Vd as D, uf as E, jd as F, Mc as G, tl as H, pd as I, jc as J, G as K, fd as L, ef as M, Rd as N, Yd as O, Bd as P, Sc as Q, hd as R, df as S, of as T, ul as U, J as V, _l as W, Cc as X, wc as Y, z as Z, hf as _, ip as a, S as at, af as b, $f as c, mf as d, bc as et, pf as f, bf as g, vf as h, tp as i, j as it, Zd as j, Qd as k, Jf as l, yf as m, esperarMusicaDePelea as mt, op as n, Fs as nt, Kf as o, gf as p, Ic as q, Z as r, Gs as rt, Zf as s, ap as t, Ts as tt, Yf as u, nf as v, sf as w, rf as x, tf as y, ku as z
};
