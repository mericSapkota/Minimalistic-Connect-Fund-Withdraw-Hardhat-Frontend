import { hmac as t } from "/npm/@noble/hashes@1.3.2/hmac/+esm";
import { pbkdf2 as e } from "/npm/@noble/hashes@1.3.2/pbkdf2/+esm";
import { sha256 as r } from "/npm/@noble/hashes@1.3.2/sha256/+esm";
import { sha512 as n } from "/npm/@noble/hashes@1.3.2/sha512/+esm";
import { keccak_256 as s } from "/npm/@noble/hashes@1.3.2/sha3/+esm";
import { ripemd160 as i } from "/npm/@noble/hashes@1.3.2/ripemd160/+esm";
import { scryptAsync as a, scrypt as o } from "/npm/@noble/hashes@1.3.2/scrypt/+esm";
import { secp256k1 as c } from "/npm/@noble/curves@1.2.0/secp256k1/+esm";
import { ens_normalize as l } from "/npm/@adraffy/ens-normalize@1.10.1/+esm";
import { CTR as u, CBC as h, pkcs7Strip as d } from "/npm/aes-js@4.0.0-beta.5/+esm";
const f = "6.15.0";
function p(t, e, r) {
  const n = e.split("|").map((t) => t.trim());
  for (let r = 0; r < n.length; r++)
    switch (e) {
      case "any":
        return;
      case "bigint":
      case "boolean":
      case "number":
      case "string":
        if (typeof t === e) return;
    }
  const s = new Error(`invalid value for type ${e}`);
  throw ((s.code = "INVALID_ARGUMENT"), (s.argument = `value.${r}`), (s.value = t), s);
}
async function g(t) {
  const e = Object.keys(t);
  return (await Promise.all(e.map((e) => Promise.resolve(t[e])))).reduce((t, r, n) => ((t[e[n]] = r), t), {});
}
function m(t, e, r) {
  for (let n in e) {
    let s = e[n];
    const i = r ? r[n] : null;
    i && p(s, i, n), Object.defineProperty(t, n, { enumerable: !0, value: s, writable: !1 });
  }
}
function y(t, e) {
  if (null == t) return "null";
  if ((null == e && (e = new Set()), "object" == typeof t)) {
    if (e.has(t)) return "[Circular]";
    e.add(t);
  }
  if (Array.isArray(t)) return "[ " + t.map((t) => y(t, e)).join(", ") + " ]";
  if (t instanceof Uint8Array) {
    const e = "0123456789abcdef";
    let r = "0x";
    for (let n = 0; n < t.length; n++) (r += e[t[n] >> 4]), (r += e[15 & t[n]]);
    return r;
  }
  if ("object" == typeof t && "function" == typeof t.toJSON) return y(t.toJSON(), e);
  switch (typeof t) {
    case "boolean":
    case "number":
    case "symbol":
      return t.toString();
    case "bigint":
      return BigInt(t).toString();
    case "string":
      return JSON.stringify(t);
    case "object": {
      const r = Object.keys(t);
      return r.sort(), "{ " + r.map((r) => `${y(r, e)}: ${y(t[r], e)}`).join(", ") + " }";
    }
  }
  return "[ COULD NOT SERIALIZE ]";
}
function b(t, e) {
  return t && t.code === e;
}
function w(t) {
  return b(t, "CALL_EXCEPTION");
}
function v(t, e, r) {
  let n,
    s = t;
  {
    const n = [];
    if (r) {
      if ("message" in r || "code" in r || "name" in r)
        throw new Error(`value will overwrite populated values: ${y(r)}`);
      for (const t in r) {
        if ("shortMessage" === t) continue;
        const e = r[t];
        n.push(t + "=" + y(e));
      }
    }
    n.push(`code=${e}`), n.push(`version=${f}`), n.length && (t += " (" + n.join(", ") + ")");
  }
  switch (e) {
    case "INVALID_ARGUMENT":
      n = new TypeError(t);
      break;
    case "NUMERIC_FAULT":
    case "BUFFER_OVERRUN":
      n = new RangeError(t);
      break;
    default:
      n = new Error(t);
  }
  return m(n, { code: e }), r && Object.assign(n, r), null == n.shortMessage && m(n, { shortMessage: s }), n;
}
function k(t, e, r, n) {
  if (!t) throw v(e, r, n);
}
function E(t, e, r, n) {
  k(t, e, "INVALID_ARGUMENT", { argument: r, value: n });
}
function P(t, e, r) {
  null == r && (r = ""),
    r && (r = ": " + r),
    k(t >= e, "missing argument" + r, "MISSING_ARGUMENT", { count: t, expectedCount: e }),
    k(t <= e, "too many arguments" + r, "UNEXPECTED_ARGUMENT", { count: t, expectedCount: e });
}
const N = ["NFD", "NFC", "NFKD", "NFKC"].reduce((t, e) => {
  try {
    if ("test" !== "test".normalize(e)) throw new Error("bad");
    if ("NFD" === e) {
      const t = String.fromCharCode(233).normalize("NFD");
      if (t !== String.fromCharCode(101, 769)) throw new Error("broken");
    }
    t.push(e);
  } catch (t) {}
  return t;
}, []);
function R(t) {
  k(N.indexOf(t) >= 0, "platform missing String.prototype.normalize", "UNSUPPORTED_OPERATION", {
    operation: "String.prototype.normalize",
    info: { form: t },
  });
}
function T(t, e, r) {
  if ((null == r && (r = ""), t !== e)) {
    let t = r,
      e = "new";
    r && ((t += "."), (e += " " + r)),
      k(!1, `private constructor; use ${t}from* methods`, "UNSUPPORTED_OPERATION", { operation: e });
  }
}
function O(t, e, r) {
  if (t instanceof Uint8Array) return r ? new Uint8Array(t) : t;
  if ("string" == typeof t && t.match(/^0x(?:[0-9a-f][0-9a-f])*$/i)) {
    const e = new Uint8Array((t.length - 2) / 2);
    let r = 2;
    for (let n = 0; n < e.length; n++) (e[n] = parseInt(t.substring(r, r + 2), 16)), (r += 2);
    return e;
  }
  E(!1, "invalid BytesLike value", e || "value", t);
}
function x(t, e) {
  return O(t, e, !1);
}
function I(t, e) {
  return O(t, e, !0);
}
function A(t, e) {
  return (
    !("string" != typeof t || !t.match(/^0x[0-9A-Fa-f]*$/)) &&
    ("number" != typeof e || t.length === 2 + 2 * e) &&
    (!0 !== e || t.length % 2 == 0)
  );
}
function S(t) {
  return A(t, !0) || t instanceof Uint8Array;
}
const C = "0123456789abcdef";
function _(t) {
  const e = x(t);
  let r = "0x";
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    r += C[(240 & n) >> 4] + C[15 & n];
  }
  return r;
}
function F(t) {
  return "0x" + t.map((t) => _(t).substring(2)).join("");
}
function U(t) {
  return A(t, !0) ? (t.length - 2) / 2 : x(t).length;
}
function L(t, e, r) {
  const n = x(t);
  return (
    null != r &&
      r > n.length &&
      k(!1, "cannot slice beyond data bounds", "BUFFER_OVERRUN", { buffer: n, length: n.length, offset: r }),
    _(n.slice(null == e ? 0 : e, null == r ? n.length : r))
  );
}
function B(t) {
  let e = _(t).substring(2);
  for (; e.startsWith("00"); ) e = e.substring(2);
  return "0x" + e;
}
function D(t, e, r) {
  const n = x(t);
  k(e >= n.length, "padding exceeds data length", "BUFFER_OVERRUN", {
    buffer: new Uint8Array(n),
    length: e,
    offset: e + 1,
  });
  const s = new Uint8Array(e);
  return s.fill(0), r ? s.set(n, e - n.length) : s.set(n, 0), _(s);
}
function G(t, e) {
  return D(t, e, !0);
}
function $(t, e) {
  return D(t, e, !1);
}
const M = BigInt(0),
  j = BigInt(1),
  z = 9007199254740991;
function V(t, e) {
  const r = J(t, "value"),
    n = BigInt(Z(e, "width"));
  if (
    (k(r >> n === M, "overflow", "NUMERIC_FAULT", { operation: "fromTwos", fault: "overflow", value: t }), r >> (n - j))
  ) {
    return -((~r & ((j << n) - j)) + j);
  }
  return r;
}
function K(t, e) {
  let r = q(t, "value");
  const n = BigInt(Z(e, "width")),
    s = j << (n - j);
  if (r < M) {
    (r = -r), k(r <= s, "too low", "NUMERIC_FAULT", { operation: "toTwos", fault: "overflow", value: t });
    return (~r & ((j << n) - j)) + j;
  }
  return k(r < s, "too high", "NUMERIC_FAULT", { operation: "toTwos", fault: "overflow", value: t }), r;
}
function H(t, e) {
  const r = J(t, "value"),
    n = BigInt(Z(e, "bits"));
  return r & ((j << n) - j);
}
function q(t, e) {
  switch (typeof t) {
    case "bigint":
      return t;
    case "number":
      return (
        E(Number.isInteger(t), "underflow", e || "value", t),
        E(t >= -z && t <= z, "overflow", e || "value", t),
        BigInt(t)
      );
    case "string":
      try {
        if ("" === t) throw new Error("empty string");
        return "-" === t[0] && "-" !== t[1] ? -BigInt(t.substring(1)) : BigInt(t);
      } catch (r) {
        E(!1, `invalid BigNumberish string: ${r.message}`, e || "value", t);
      }
  }
  E(!1, "invalid BigNumberish value", e || "value", t);
}
function J(t, e) {
  const r = q(t, e);
  return (
    k(r >= M, "unsigned value cannot be negative", "NUMERIC_FAULT", {
      fault: "overflow",
      operation: "getUint",
      value: t,
    }),
    r
  );
}
const W = "0123456789abcdef";
function Y(t) {
  if (t instanceof Uint8Array) {
    let e = "0x0";
    for (const r of t) (e += W[r >> 4]), (e += W[15 & r]);
    return BigInt(e);
  }
  return q(t);
}
function Z(t, e) {
  switch (typeof t) {
    case "bigint":
      return E(t >= -z && t <= z, "overflow", e || "value", t), Number(t);
    case "number":
      return E(Number.isInteger(t), "underflow", e || "value", t), E(t >= -z && t <= z, "overflow", e || "value", t), t;
    case "string":
      try {
        if ("" === t) throw new Error("empty string");
        return Z(BigInt(t), e);
      } catch (r) {
        E(!1, `invalid numeric string: ${r.message}`, e || "value", t);
      }
  }
  E(!1, "invalid numeric value", e || "value", t);
}
function X(t) {
  return Z(Y(t));
}
function Q(t, e) {
  let r = J(t, "value").toString(16);
  if (null == e) r.length % 2 && (r = "0" + r);
  else {
    const n = Z(e, "width");
    for (
      k(2 * n >= r.length, `value exceeds width (${n} bytes)`, "NUMERIC_FAULT", {
        operation: "toBeHex",
        fault: "overflow",
        value: t,
      });
      r.length < 2 * n;

    )
      r = "0" + r;
  }
  return "0x" + r;
}
function tt(t) {
  const e = J(t, "value");
  if (e === M) return new Uint8Array([]);
  let r = e.toString(16);
  r.length % 2 && (r = "0" + r);
  const n = new Uint8Array(r.length / 2);
  for (let t = 0; t < n.length; t++) {
    const e = 2 * t;
    n[t] = parseInt(r.substring(e, e + 2), 16);
  }
  return n;
}
function et(t) {
  let e = _(S(t) ? t : tt(t)).substring(2);
  for (; e.startsWith("0"); ) e = e.substring(1);
  return "" === e && (e = "0"), "0x" + e;
}
const rt = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
let nt = null;
function st(t) {
  if (null == nt) {
    nt = {};
    for (let t = 0; t < 58; t++) nt[rt[t]] = BigInt(t);
  }
  const e = nt[t];
  return E(null != e, "invalid base58 value", "letter", t), e;
}
const it = BigInt(0),
  at = BigInt(58);
function ot(t) {
  const e = x(t);
  let r = Y(e),
    n = "";
  for (; r; ) (n = rt[Number(r % at)] + n), (r /= at);
  for (let t = 0; t < e.length && !e[t]; t++) n = rt[0] + n;
  return n;
}
function ct(t) {
  let e = it;
  for (let r = 0; r < t.length; r++) (e *= at), (e += st(t[r]));
  return e;
}
function lt(t) {
  t = atob(t);
  const e = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++) e[r] = t.charCodeAt(r);
  return x(e);
}
function ut(t) {
  const e = x(t);
  let r = "";
  for (let t = 0; t < e.length; t++) r += String.fromCharCode(e[t]);
  return btoa(r);
}
class ht {
  filter;
  emitter;
  #t;
  constructor(t, e, r) {
    (this.#t = e), m(this, { emitter: t, filter: r });
  }
  async removeListener() {
    null != this.#t && (await this.emitter.off(this.filter, this.#t));
  }
}
function dt(t, e, r, n, s) {
  if ("BAD_PREFIX" === t || "UNEXPECTED_CONTINUE" === t) {
    let t = 0;
    for (let n = e + 1; n < r.length && r[n] >> 6 == 2; n++) t++;
    return t;
  }
  return "OVERRUN" === t ? r.length - e - 1 : 0;
}
const ft = Object.freeze({
  error: function (t, e, r, n, s) {
    E(!1, `invalid codepoint at offset ${e}; ${t}`, "bytes", r);
  },
  ignore: dt,
  replace: function (t, e, r, n, s) {
    return "OVERLONG" === t
      ? (E("number" == typeof s, "invalid bad code point for replacement", "badCodepoint", s), n.push(s), 0)
      : (n.push(65533), dt(t, e, r));
  },
});
function pt(t, e) {
  null == e && (e = ft.error);
  const r = x(t, "bytes"),
    n = [];
  let s = 0;
  for (; s < r.length; ) {
    const t = r[s++];
    if (!(t >> 7)) {
      n.push(t);
      continue;
    }
    let i = null,
      a = null;
    if (192 == (224 & t)) (i = 1), (a = 127);
    else if (224 == (240 & t)) (i = 2), (a = 2047);
    else {
      if (240 != (248 & t)) {
        s += e(128 == (192 & t) ? "UNEXPECTED_CONTINUE" : "BAD_PREFIX", s - 1, r, n);
        continue;
      }
      (i = 3), (a = 65535);
    }
    if (s - 1 + i >= r.length) {
      s += e("OVERRUN", s - 1, r, n);
      continue;
    }
    let o = t & ((1 << (8 - i - 1)) - 1);
    for (let t = 0; t < i; t++) {
      let t = r[s];
      if (128 != (192 & t)) {
        (s += e("MISSING_CONTINUE", s, r, n)), (o = null);
        break;
      }
      (o = (o << 6) | (63 & t)), s++;
    }
    null !== o &&
      (o > 1114111
        ? (s += e("OUT_OF_RANGE", s - 1 - i, r, n, o))
        : o >= 55296 && o <= 57343
        ? (s += e("UTF16_SURROGATE", s - 1 - i, r, n, o))
        : o <= a
        ? (s += e("OVERLONG", s - 1 - i, r, n, o))
        : n.push(o));
  }
  return n;
}
function gt(t, e) {
  E("string" == typeof t, "invalid string value", "str", t), null != e && (R(e), (t = t.normalize(e)));
  let r = [];
  for (let e = 0; e < t.length; e++) {
    const n = t.charCodeAt(e);
    if (n < 128) r.push(n);
    else if (n < 2048) r.push((n >> 6) | 192), r.push((63 & n) | 128);
    else if (55296 == (64512 & n)) {
      e++;
      const s = t.charCodeAt(e);
      E(e < t.length && 56320 == (64512 & s), "invalid surrogate pair", "str", t);
      const i = 65536 + ((1023 & n) << 10) + (1023 & s);
      r.push((i >> 18) | 240), r.push(((i >> 12) & 63) | 128), r.push(((i >> 6) & 63) | 128), r.push((63 & i) | 128);
    } else r.push((n >> 12) | 224), r.push(((n >> 6) & 63) | 128), r.push((63 & n) | 128);
  }
  return new Uint8Array(r);
}
function mt(t, e) {
  return pt(t, e)
    .map((t) =>
      t <= 65535
        ? String.fromCharCode(t)
        : ((t -= 65536), String.fromCharCode(55296 + ((t >> 10) & 1023), 56320 + (1023 & t)))
    )
    .join("");
}
function yt(t, e) {
  return pt(gt(t, e));
}
function bt(t) {
  return async function (e, r) {
    k(null == r || !r.cancelled, "request cancelled before sending", "CANCELLED");
    const n = e.url.split(":")[0].toLowerCase();
    k("http" === n || "https" === n, `unsupported protocol ${n}`, "UNSUPPORTED_OPERATION", {
      info: { protocol: n },
      operation: "request",
    }),
      k(
        "https" === n || !e.credentials || e.allowInsecureAuthentication,
        "insecure authorized connections unsupported",
        "UNSUPPORTED_OPERATION",
        { operation: "request" }
      );
    let s = null;
    const i = new AbortController(),
      a = setTimeout(() => {
        (s = v("request timeout", "TIMEOUT")), i.abort();
      }, e.timeout);
    r &&
      r.addListener(() => {
        (s = v("request cancelled", "CANCELLED")), i.abort();
      });
    const o = Object.assign({}, t, {
      method: e.method,
      headers: new Headers(Array.from(e)),
      body: e.body || void 0,
      signal: i.signal,
    });
    let c;
    try {
      c = await fetch(e.url, o);
    } catch (t) {
      if ((clearTimeout(a), s)) throw s;
      throw t;
    }
    clearTimeout(a);
    const l = {};
    c.headers.forEach((t, e) => {
      l[e.toLowerCase()] = t;
    });
    const u = await c.arrayBuffer(),
      h = null == u ? null : new Uint8Array(u);
    return { statusCode: c.status, statusMessage: c.statusText, headers: l, body: h };
  };
}
let wt = bt();
const vt = new RegExp("^data:([^;:]*)?(;base64)?,(.*)$", "i"),
  kt = new RegExp("^ipfs://(ipfs/)?(.*)$", "i");
let Et = !1;
async function Pt(t, e) {
  try {
    const e = t.match(vt);
    if (!e) throw new Error("invalid data");
    return new At(
      200,
      "OK",
      { "content-type": e[1] || "text/plain" },
      e[2] ? lt(e[3]) : gt(e[3].replace(/%([0-9a-f][0-9a-f])/gi, (t, e) => String.fromCharCode(parseInt(e, 16))))
    );
  } catch (e) {
    return new At(599, "BAD REQUEST (invalid data: URI)", {}, null, new It(t));
  }
}
function Nt(t) {
  return async function (e, r) {
    try {
      const r = e.match(kt);
      if (!r) throw new Error("invalid link");
      return new It(`${t}${r[2]}`);
    } catch (t) {
      return new At(599, "BAD REQUEST (invalid IPFS URI)", {}, null, new It(e));
    }
  };
}
const Rt = { data: Pt, ipfs: Nt("https://gateway.ipfs.io/ipfs/") },
  Tt = new WeakMap();
class Ot {
  #e;
  #r;
  constructor(t) {
    (this.#e = []),
      (this.#r = !1),
      Tt.set(t, () => {
        if (!this.#r) {
          this.#r = !0;
          for (const t of this.#e)
            setTimeout(() => {
              t();
            }, 0);
          this.#e = [];
        }
      });
  }
  addListener(t) {
    k(!this.#r, "singal already cancelled", "UNSUPPORTED_OPERATION", {
      operation: "fetchCancelSignal.addCancelListener",
    }),
      this.#e.push(t);
  }
  get cancelled() {
    return this.#r;
  }
  checkSignal() {
    k(!this.cancelled, "cancelled", "CANCELLED", {});
  }
}
function xt(t) {
  if (null == t) throw new Error("missing signal; should not happen");
  return t.checkSignal(), t;
}
class It {
  #n;
  #s;
  #i;
  #a;
  #o;
  #c;
  #l;
  #u;
  #h;
  #d;
  #f;
  #p;
  #g;
  #m;
  #y;
  get url() {
    return this.#c;
  }
  set url(t) {
    this.#c = String(t);
  }
  get body() {
    return null == this.#l ? null : new Uint8Array(this.#l);
  }
  set body(t) {
    if (null == t) (this.#l = void 0), (this.#u = void 0);
    else if ("string" == typeof t) (this.#l = gt(t)), (this.#u = "text/plain");
    else if (t instanceof Uint8Array) (this.#l = t), (this.#u = "application/octet-stream");
    else {
      if ("object" != typeof t) throw new Error("invalid body");
      (this.#l = gt(JSON.stringify(t))), (this.#u = "application/json");
    }
  }
  hasBody() {
    return null != this.#l;
  }
  get method() {
    return this.#a ? this.#a : this.hasBody() ? "POST" : "GET";
  }
  set method(t) {
    null == t && (t = ""), (this.#a = String(t).toUpperCase());
  }
  get headers() {
    const t = Object.assign({}, this.#i);
    return (
      this.#h && (t.authorization = `Basic ${ut(gt(this.#h))}`),
      this.allowGzip && (t["accept-encoding"] = "gzip"),
      null == t["content-type"] && this.#u && (t["content-type"] = this.#u),
      this.body && (t["content-length"] = String(this.body.length)),
      t
    );
  }
  getHeader(t) {
    return this.headers[t.toLowerCase()];
  }
  setHeader(t, e) {
    this.#i[String(t).toLowerCase()] = String(e);
  }
  clearHeaders() {
    this.#i = {};
  }
  [Symbol.iterator]() {
    const t = this.headers,
      e = Object.keys(t);
    let r = 0;
    return {
      next: () => {
        if (r < e.length) {
          const n = e[r++];
          return { value: [n, t[n]], done: !1 };
        }
        return { value: void 0, done: !0 };
      },
    };
  }
  get credentials() {
    return this.#h || null;
  }
  setCredentials(t, e) {
    E(!t.match(/:/), "invalid basic authentication username", "username", "[REDACTED]"), (this.#h = `${t}:${e}`);
  }
  get allowGzip() {
    return this.#s;
  }
  set allowGzip(t) {
    this.#s = !!t;
  }
  get allowInsecureAuthentication() {
    return !!this.#n;
  }
  set allowInsecureAuthentication(t) {
    this.#n = !!t;
  }
  get timeout() {
    return this.#o;
  }
  set timeout(t) {
    E(t >= 0, "timeout must be non-zero", "timeout", t), (this.#o = t);
  }
  get preflightFunc() {
    return this.#d || null;
  }
  set preflightFunc(t) {
    this.#d = t;
  }
  get processFunc() {
    return this.#f || null;
  }
  set processFunc(t) {
    this.#f = t;
  }
  get retryFunc() {
    return this.#p || null;
  }
  set retryFunc(t) {
    this.#p = t;
  }
  get getUrlFunc() {
    return this.#y || wt;
  }
  set getUrlFunc(t) {
    this.#y = t;
  }
  constructor(t) {
    (this.#c = String(t)),
      (this.#n = !1),
      (this.#s = !0),
      (this.#i = {}),
      (this.#a = ""),
      (this.#o = 3e5),
      (this.#m = { slotInterval: 250, maxAttempts: 12 }),
      (this.#y = null);
  }
  toString() {
    return `<FetchRequest method=${JSON.stringify(this.method)} url=${JSON.stringify(
      this.url
    )} headers=${JSON.stringify(this.headers)} body=${this.#l ? _(this.#l) : "null"}>`;
  }
  setThrottleParams(t) {
    null != t.slotInterval && (this.#m.slotInterval = t.slotInterval),
      null != t.maxAttempts && (this.#m.maxAttempts = t.maxAttempts);
  }
  async #b(t, e, r, n, s) {
    if (t >= this.#m.maxAttempts) return s.makeServerError("exceeded maximum retry limit");
    k(St() <= e, "timeout", "TIMEOUT", { operation: "request.send", reason: "timeout", request: n }),
      r > 0 &&
        (await (function (t) {
          return new Promise((e) => setTimeout(e, t));
        })(r));
    let i = this.clone();
    const a = (i.url.split(":")[0] || "").toLowerCase();
    if (a in Rt) {
      const t = await Rt[a](i.url, xt(n.#g));
      if (t instanceof At) {
        let e = t;
        if (this.processFunc) {
          xt(n.#g);
          try {
            e = await this.processFunc(i, e);
          } catch (t) {
            (null != t.throttle && "number" == typeof t.stall) ||
              e.makeServerError("error in post-processing function", t).assertOk();
          }
        }
        return e;
      }
      i = t;
    }
    this.preflightFunc && (i = await this.preflightFunc(i));
    const o = await this.getUrlFunc(i, xt(n.#g));
    let c = new At(o.statusCode, o.statusMessage, o.headers, o.body, n);
    if (301 === c.statusCode || 302 === c.statusCode) {
      try {
        const r = c.headers.location || "";
        return i.redirect(r).#b(t + 1, e, 0, n, c);
      } catch (t) {}
      return c;
    }
    if (429 === c.statusCode && (null == this.retryFunc || (await this.retryFunc(i, c, t)))) {
      const r = c.headers["retry-after"];
      let s = this.#m.slotInterval * Math.trunc(Math.random() * Math.pow(2, t));
      return "string" == typeof r && r.match(/^[1-9][0-9]*$/) && (s = parseInt(r)), i.clone().#b(t + 1, e, s, n, c);
    }
    if (this.processFunc) {
      xt(n.#g);
      try {
        c = await this.processFunc(i, c);
      } catch (r) {
        (null != r.throttle && "number" == typeof r.stall) ||
          c.makeServerError("error in post-processing function", r).assertOk();
        let s = this.#m.slotInterval * Math.trunc(Math.random() * Math.pow(2, t));
        return r.stall >= 0 && (s = r.stall), i.clone().#b(t + 1, e, s, n, c);
      }
    }
    return c;
  }
  send() {
    return (
      k(null == this.#g, "request already sent", "UNSUPPORTED_OPERATION", { operation: "fetchRequest.send" }),
      (this.#g = new Ot(this)),
      this.#b(0, St() + this.timeout, 0, this, new At(0, "", {}, null, this))
    );
  }
  cancel() {
    k(null != this.#g, "request has not been sent", "UNSUPPORTED_OPERATION", { operation: "fetchRequest.cancel" });
    const t = Tt.get(this);
    if (!t) throw new Error("missing signal; should not happen");
    t();
  }
  redirect(t) {
    const e = this.url.split(":")[0].toLowerCase(),
      r = t.split(":")[0].toLowerCase();
    k(
      "GET" === this.method && ("https" !== e || "http" !== r) && t.match(/^https?:/),
      "unsupported redirect",
      "UNSUPPORTED_OPERATION",
      { operation: `redirect(${this.method} ${JSON.stringify(this.url)} => ${JSON.stringify(t)})` }
    );
    const n = new It(t);
    return (
      (n.method = "GET"),
      (n.allowGzip = this.allowGzip),
      (n.timeout = this.timeout),
      (n.#i = Object.assign({}, this.#i)),
      this.#l && (n.#l = new Uint8Array(this.#l)),
      (n.#u = this.#u),
      n
    );
  }
  clone() {
    const t = new It(this.url);
    return (
      (t.#a = this.#a),
      this.#l && (t.#l = this.#l),
      (t.#u = this.#u),
      (t.#i = Object.assign({}, this.#i)),
      (t.#h = this.#h),
      this.allowGzip && (t.allowGzip = !0),
      (t.timeout = this.timeout),
      this.allowInsecureAuthentication && (t.allowInsecureAuthentication = !0),
      (t.#d = this.#d),
      (t.#f = this.#f),
      (t.#p = this.#p),
      (t.#m = Object.assign({}, this.#m)),
      (t.#y = this.#y),
      t
    );
  }
  static lockConfig() {
    Et = !0;
  }
  static getGateway(t) {
    return Rt[t.toLowerCase()] || null;
  }
  static registerGateway(t, e) {
    if ("http" === (t = t.toLowerCase()) || "https" === t) throw new Error(`cannot intercept ${t}; use registerGetUrl`);
    if (Et) throw new Error("gateways locked");
    Rt[t] = e;
  }
  static registerGetUrl(t) {
    if (Et) throw new Error("gateways locked");
    wt = t;
  }
  static createGetUrlFunc(t) {
    return bt(t);
  }
  static createDataGateway() {
    return Pt;
  }
  static createIpfsGatewayFunc(t) {
    return Nt(t);
  }
}
class At {
  #w;
  #v;
  #i;
  #l;
  #k;
  #E;
  toString() {
    return `<FetchResponse status=${this.statusCode} body=${this.#l ? _(this.#l) : "null"}>`;
  }
  get statusCode() {
    return this.#w;
  }
  get statusMessage() {
    return this.#v;
  }
  get headers() {
    return Object.assign({}, this.#i);
  }
  get body() {
    return null == this.#l ? null : new Uint8Array(this.#l);
  }
  get bodyText() {
    try {
      return null == this.#l ? "" : mt(this.#l);
    } catch (t) {
      k(!1, "response body is not valid UTF-8 data", "UNSUPPORTED_OPERATION", {
        operation: "bodyText",
        info: { response: this },
      });
    }
  }
  get bodyJson() {
    try {
      return JSON.parse(this.bodyText);
    } catch (t) {
      k(!1, "response body is not valid JSON", "UNSUPPORTED_OPERATION", {
        operation: "bodyJson",
        info: { response: this },
      });
    }
  }
  [Symbol.iterator]() {
    const t = this.headers,
      e = Object.keys(t);
    let r = 0;
    return {
      next: () => {
        if (r < e.length) {
          const n = e[r++];
          return { value: [n, t[n]], done: !1 };
        }
        return { value: void 0, done: !0 };
      },
    };
  }
  constructor(t, e, r, n, s) {
    (this.#w = t),
      (this.#v = e),
      (this.#i = Object.keys(r).reduce((t, e) => ((t[e.toLowerCase()] = String(r[e])), t), {})),
      (this.#l = null == n ? null : new Uint8Array(n)),
      (this.#k = s || null),
      (this.#E = { message: "" });
  }
  makeServerError(t, e) {
    let r;
    r = t
      ? `CLIENT ESCALATED SERVER ERROR (${this.statusCode} ${this.statusMessage}; ${t})`
      : `CLIENT ESCALATED SERVER ERROR (${(t = `${this.statusCode} ${this.statusMessage}`)})`;
    const n = new At(599, r, this.headers, this.body, this.#k || void 0);
    return (n.#E = { message: t, error: e }), n;
  }
  throwThrottleError(t, e) {
    null == e ? (e = -1) : E(Number.isInteger(e) && e >= 0, "invalid stall timeout", "stall", e);
    const r = new Error(t || "throttling requests");
    throw (m(r, { stall: e, throttle: !0 }), r);
  }
  getHeader(t) {
    return this.headers[t.toLowerCase()];
  }
  hasBody() {
    return null != this.#l;
  }
  get request() {
    return this.#k;
  }
  ok() {
    return "" === this.#E.message && this.statusCode >= 200 && this.statusCode < 300;
  }
  assertOk() {
    if (this.ok()) return;
    let { message: t, error: e } = this.#E;
    "" === t && (t = `server response ${this.statusCode} ${this.statusMessage}`);
    let r = null;
    this.request && (r = this.request.url);
    let n = null;
    try {
      this.#l && (n = mt(this.#l));
    } catch (t) {}
    k(!1, t, "SERVER_ERROR", {
      request: this.request || "unknown request",
      response: this,
      error: e,
      info: { requestUrl: r, responseBody: n, responseStatus: `${this.statusCode} ${this.statusMessage}` },
    });
  }
}
function St() {
  return new Date().getTime();
}
const Ct = BigInt(-1),
  _t = BigInt(0),
  Ft = BigInt(1),
  Ut = BigInt(5),
  Lt = {};
let Bt = "0000";
for (; Bt.length < 80; ) Bt += Bt;
function Dt(t) {
  let e = Bt;
  for (; e.length < t; ) e += e;
  return BigInt("1" + e.substring(0, t));
}
function Gt(t, e, r) {
  const n = BigInt(e.width);
  if (e.signed) {
    const e = Ft << (n - Ft);
    k(null == r || (t >= -e && t < e), "overflow", "NUMERIC_FAULT", { operation: r, fault: "overflow", value: t }),
      (t = t > _t ? V(H(t, n), n) : -V(H(-t, n), n));
  } else {
    const e = Ft << n;
    k(null == r || (t >= 0 && t < e), "overflow", "NUMERIC_FAULT", { operation: r, fault: "overflow", value: t }),
      (t = ((t % e) + e) % e & (e - Ft));
  }
  return t;
}
function $t(t) {
  "number" == typeof t && (t = `fixed128x${t}`);
  let e = !0,
    r = 128,
    n = 18;
  if ("string" == typeof t)
    if ("fixed" === t);
    else if ("ufixed" === t) e = !1;
    else {
      const s = t.match(/^(u?)fixed([0-9]+)x([0-9]+)$/);
      E(s, "invalid fixed format", "format", t), (e = "u" !== s[1]), (r = parseInt(s[2])), (n = parseInt(s[3]));
    }
  else if (t) {
    const s = t,
      i = (t, e, r) =>
        null == s[t]
          ? r
          : (E(typeof s[t] === e, "invalid fixed format (" + t + " not " + e + ")", "format." + t, s[t]), s[t]);
    (e = i("signed", "boolean", e)), (r = i("width", "number", r)), (n = i("decimals", "number", n));
  }
  E(r % 8 == 0, "invalid FixedNumber width (not byte aligned)", "format.width", r),
    E(n <= 80, "invalid FixedNumber decimals (too large)", "format.decimals", n);
  return { signed: e, width: r, decimals: n, name: (e ? "" : "u") + "fixed" + String(r) + "x" + String(n) };
}
class Mt {
  format;
  #P;
  #N;
  #R;
  _value;
  constructor(t, e, r) {
    T(t, Lt, "FixedNumber"), (this.#N = e), (this.#P = r);
    const n = (function (t, e) {
      let r = "";
      t < _t && ((r = "-"), (t *= Ct));
      let n = t.toString();
      if (0 === e) return r + n;
      for (; n.length <= e; ) n = Bt + n;
      const s = n.length - e;
      for (n = n.substring(0, s) + "." + n.substring(s); "0" === n[0] && "." !== n[1]; ) n = n.substring(1);
      for (; "0" === n[n.length - 1] && "." !== n[n.length - 2]; ) n = n.substring(0, n.length - 1);
      return r + n;
    })(e, r.decimals);
    m(this, { format: r.name, _value: n }), (this.#R = Dt(r.decimals));
  }
  get signed() {
    return this.#P.signed;
  }
  get width() {
    return this.#P.width;
  }
  get decimals() {
    return this.#P.decimals;
  }
  get value() {
    return this.#N;
  }
  #T(t) {
    E(this.format === t.format, "incompatible format; use fixedNumber.toFormat", "other", t);
  }
  #O(t, e) {
    return (t = Gt(t, this.#P, e)), new Mt(Lt, t, this.#P);
  }
  #x(t, e) {
    return this.#T(t), this.#O(this.#N + t.#N, e);
  }
  addUnsafe(t) {
    return this.#x(t);
  }
  add(t) {
    return this.#x(t, "add");
  }
  #I(t, e) {
    return this.#T(t), this.#O(this.#N - t.#N, e);
  }
  subUnsafe(t) {
    return this.#I(t);
  }
  sub(t) {
    return this.#I(t, "sub");
  }
  #A(t, e) {
    return this.#T(t), this.#O((this.#N * t.#N) / this.#R, e);
  }
  mulUnsafe(t) {
    return this.#A(t);
  }
  mul(t) {
    return this.#A(t, "mul");
  }
  mulSignal(t) {
    this.#T(t);
    const e = this.#N * t.#N;
    return (
      k(e % this.#R === _t, "precision lost during signalling mul", "NUMERIC_FAULT", {
        operation: "mulSignal",
        fault: "underflow",
        value: this,
      }),
      this.#O(e / this.#R, "mulSignal")
    );
  }
  #S(t, e) {
    return (
      k(t.#N !== _t, "division by zero", "NUMERIC_FAULT", { operation: "div", fault: "divide-by-zero", value: this }),
      this.#T(t),
      this.#O((this.#N * this.#R) / t.#N, e)
    );
  }
  divUnsafe(t) {
    return this.#S(t);
  }
  div(t) {
    return this.#S(t, "div");
  }
  divSignal(t) {
    k(t.#N !== _t, "division by zero", "NUMERIC_FAULT", { operation: "div", fault: "divide-by-zero", value: this }),
      this.#T(t);
    const e = this.#N * this.#R;
    return (
      k(e % t.#N === _t, "precision lost during signalling div", "NUMERIC_FAULT", {
        operation: "divSignal",
        fault: "underflow",
        value: this,
      }),
      this.#O(e / t.#N, "divSignal")
    );
  }
  cmp(t) {
    let e = this.value,
      r = t.value;
    const n = this.decimals - t.decimals;
    return n > 0 ? (r *= Dt(n)) : n < 0 && (e *= Dt(-n)), e < r ? -1 : e > r ? 1 : 0;
  }
  eq(t) {
    return 0 === this.cmp(t);
  }
  lt(t) {
    return this.cmp(t) < 0;
  }
  lte(t) {
    return this.cmp(t) <= 0;
  }
  gt(t) {
    return this.cmp(t) > 0;
  }
  gte(t) {
    return this.cmp(t) >= 0;
  }
  floor() {
    let t = this.#N;
    return this.#N < _t && (t -= this.#R - Ft), (t = (this.#N / this.#R) * this.#R), this.#O(t, "floor");
  }
  ceiling() {
    let t = this.#N;
    return this.#N > _t && (t += this.#R - Ft), (t = (this.#N / this.#R) * this.#R), this.#O(t, "ceiling");
  }
  round(t) {
    if ((null == t && (t = 0), t >= this.decimals)) return this;
    const e = this.decimals - t,
      r = Ut * Dt(e - 1);
    let n = this.value + r;
    const s = Dt(e);
    return (n = (n / s) * s), Gt(n, this.#P, "round"), new Mt(Lt, n, this.#P);
  }
  isZero() {
    return this.#N === _t;
  }
  isNegative() {
    return this.#N < _t;
  }
  toString() {
    return this._value;
  }
  toUnsafeFloat() {
    return parseFloat(this.toString());
  }
  toFormat(t) {
    return Mt.fromString(this.toString(), t);
  }
  static fromValue(t, e, r) {
    const n = null == e ? 0 : Z(e),
      s = $t(r);
    let i = q(t, "value");
    const a = n - s.decimals;
    if (a > 0) {
      const e = Dt(a);
      k(i % e === _t, "value loses precision for format", "NUMERIC_FAULT", {
        operation: "fromValue",
        fault: "underflow",
        value: t,
      }),
        (i /= e);
    } else a < 0 && (i *= Dt(-a));
    return Gt(i, s, "fromValue"), new Mt(Lt, i, s);
  }
  static fromString(t, e) {
    const r = t.match(/^(-?)([0-9]*)\.?([0-9]*)$/);
    E(r && r[2].length + r[3].length > 0, "invalid FixedNumber string value", "value", t);
    const n = $t(e);
    let s = r[2] || "0",
      i = r[3] || "";
    for (; i.length < n.decimals; ) i += Bt;
    k(i.substring(n.decimals).match(/^0*$/), "too many decimals for format", "NUMERIC_FAULT", {
      operation: "fromString",
      fault: "underflow",
      value: t,
    }),
      (i = i.substring(0, n.decimals));
    const a = BigInt(r[1] + s + i);
    return Gt(a, n, "fromString"), new Mt(Lt, a, n);
  }
  static fromBytes(t, e) {
    let r = Y(x(t, "value"));
    const n = $t(e);
    return n.signed && (r = V(r, n.width)), Gt(r, n, "fromBytes"), new Mt(Lt, r, n);
  }
}
function jt(t) {
  let e = t.toString(16);
  for (; e.length < 2; ) e = "0" + e;
  return "0x" + e;
}
function zt(t, e, r) {
  let n = 0;
  for (let s = 0; s < r; s++) n = 256 * n + t[e + s];
  return n;
}
function Vt(t, e, r, n) {
  const s = [];
  for (; r < e + 1 + n; ) {
    const i = Kt(t, r);
    s.push(i.result),
      k((r += i.consumed) <= e + 1 + n, "child data too short", "BUFFER_OVERRUN", { buffer: t, length: n, offset: e });
  }
  return { consumed: 1 + n, result: s };
}
function Kt(t, e) {
  k(0 !== t.length, "data too short", "BUFFER_OVERRUN", { buffer: t, length: 0, offset: 1 });
  const r = (e) => {
    k(e <= t.length, "data short segment too short", "BUFFER_OVERRUN", { buffer: t, length: t.length, offset: e });
  };
  if (t[e] >= 248) {
    const n = t[e] - 247;
    r(e + 1 + n);
    const s = zt(t, e + 1, n);
    return r(e + 1 + n + s), Vt(t, e, e + 1 + n, n + s);
  }
  if (t[e] >= 192) {
    const n = t[e] - 192;
    return r(e + 1 + n), Vt(t, e, e + 1, n);
  }
  if (t[e] >= 184) {
    const n = t[e] - 183;
    r(e + 1 + n);
    const s = zt(t, e + 1, n);
    r(e + 1 + n + s);
    return { consumed: 1 + n + s, result: _(t.slice(e + 1 + n, e + 1 + n + s)) };
  }
  if (t[e] >= 128) {
    const n = t[e] - 128;
    r(e + 1 + n);
    return { consumed: 1 + n, result: _(t.slice(e + 1, e + 1 + n)) };
  }
  return { consumed: 1, result: jt(t[e]) };
}
function Ht(t) {
  const e = x(t, "data"),
    r = Kt(e, 0);
  return E(r.consumed === e.length, "unexpected junk after rlp payload", "data", t), r.result;
}
function qt(t) {
  const e = [];
  for (; t; ) e.unshift(255 & t), (t >>= 8);
  return e;
}
function Jt(t) {
  if (Array.isArray(t)) {
    let e = [];
    if (
      (t.forEach(function (t) {
        e = e.concat(Jt(t));
      }),
      e.length <= 55)
    )
      return e.unshift(192 + e.length), e;
    const r = qt(e.length);
    return r.unshift(247 + r.length), r.concat(e);
  }
  const e = Array.prototype.slice.call(x(t, "object"));
  if (1 === e.length && e[0] <= 127) return e;
  if (e.length <= 55) return e.unshift(128 + e.length), e;
  const r = qt(e.length);
  return r.unshift(183 + r.length), r.concat(e);
}
const Wt = "0123456789abcdef";
function Yt(t) {
  let e = "0x";
  for (const r of Jt(t)) (e += Wt[r >> 4]), (e += Wt[15 & r]);
  return e;
}
const Zt = ["wei", "kwei", "mwei", "gwei", "szabo", "finney", "ether"];
function Xt(t, e) {
  let r = 18;
  if ("string" == typeof e) {
    const t = Zt.indexOf(e);
    E(t >= 0, "invalid unit", "unit", e), (r = 3 * t);
  } else null != e && (r = Z(e, "unit"));
  return Mt.fromValue(t, r, { decimals: r, width: 512 }).toString();
}
function Qt(t, e) {
  E("string" == typeof t, "value must be a string", "value", t);
  let r = 18;
  if ("string" == typeof e) {
    const t = Zt.indexOf(e);
    E(t >= 0, "invalid unit", "unit", e), (r = 3 * t);
  } else null != e && (r = Z(e, "unit"));
  return Mt.fromString(t, { decimals: r, width: 512 }).value;
}
function te(t) {
  return Xt(t, 18);
}
function ee(t) {
  return Qt(t, 18);
}
function re(t) {
  const e = x(t, "randomBytes");
  (e[6] = (15 & e[6]) | 64), (e[8] = (63 & e[8]) | 128);
  const r = _(e);
  return [r.substring(2, 10), r.substring(10, 14), r.substring(14, 18), r.substring(18, 22), r.substring(22, 34)].join(
    "-"
  );
}
const ne = 32,
  se = new Uint8Array(ne),
  ie = ["then"],
  ae = {},
  oe = new WeakMap();
function ce(t) {
  return oe.get(t);
}
function le(t, e) {
  oe.set(t, e);
}
function ue(t, e) {
  const r = new Error(`deferred error during ABI decoding triggered accessing ${t}`);
  throw ((r.error = e), r);
}
function he(t, e, r) {
  return t.indexOf(null) >= 0
    ? e.map((t, e) => (t instanceof de ? he(ce(t), t, r) : t))
    : t.reduce((t, n, s) => {
        let i = e.getValue(n);
        return n in t || (r && i instanceof de && (i = he(ce(i), i, r)), (t[n] = i)), t;
      }, {});
}
class de extends Array {
  #C;
  constructor(...t) {
    const e = t[0];
    let r = t[1],
      n = (t[2] || []).slice(),
      s = !0;
    e !== ae && ((r = t), (n = []), (s = !1)),
      super(r.length),
      r.forEach((t, e) => {
        this[e] = t;
      });
    const i = n.reduce((t, e) => ("string" == typeof e && t.set(e, (t.get(e) || 0) + 1), t), new Map());
    if (
      (le(
        this,
        Object.freeze(
          r.map((t, e) => {
            const r = n[e];
            return null != r && 1 === i.get(r) ? r : null;
          })
        )
      ),
      (this.#C = []),
      null == this.#C && this.#C,
      !s)
    )
      return;
    Object.freeze(this);
    const a = new Proxy(this, {
      get: (t, e, r) => {
        if ("string" == typeof e) {
          if (e.match(/^[0-9]+$/)) {
            const r = Z(e, "%index");
            if (r < 0 || r >= this.length) throw new RangeError("out of result range");
            const n = t[r];
            return n instanceof Error && ue(`index ${r}`, n), n;
          }
          if (ie.indexOf(e) >= 0) return Reflect.get(t, e, r);
          const n = t[e];
          if (n instanceof Function)
            return function (...e) {
              return n.apply(this === r ? t : this, e);
            };
          if (!(e in t)) return t.getValue.apply(this === r ? t : this, [e]);
        }
        return Reflect.get(t, e, r);
      },
    });
    return le(a, ce(this)), a;
  }
  toArray(t) {
    const e = [];
    return (
      this.forEach((r, n) => {
        r instanceof Error && ue(`index ${n}`, r), t && r instanceof de && (r = r.toArray(t)), e.push(r);
      }),
      e
    );
  }
  toObject(t) {
    const e = ce(this);
    return e.reduce(
      (r, n, s) => (
        k(null != n, `value at index ${s} unnamed`, "UNSUPPORTED_OPERATION", { operation: "toObject()" }),
        he(e, this, t)
      ),
      {}
    );
  }
  slice(t, e) {
    null == t && (t = 0),
      t < 0 && (t += this.length) < 0 && (t = 0),
      null == e && (e = this.length),
      e < 0 && (e += this.length) < 0 && (e = 0),
      e > this.length && (e = this.length);
    const r = ce(this),
      n = [],
      s = [];
    for (let i = t; i < e; i++) n.push(this[i]), s.push(r[i]);
    return new de(ae, n, s);
  }
  filter(t, e) {
    const r = ce(this),
      n = [],
      s = [];
    for (let i = 0; i < this.length; i++) {
      const a = this[i];
      a instanceof Error && ue(`index ${i}`, a), t.call(e, a, i, this) && (n.push(a), s.push(r[i]));
    }
    return new de(ae, n, s);
  }
  map(t, e) {
    const r = [];
    for (let n = 0; n < this.length; n++) {
      const s = this[n];
      s instanceof Error && ue(`index ${n}`, s), r.push(t.call(e, s, n, this));
    }
    return r;
  }
  getValue(t) {
    const e = ce(this).indexOf(t);
    if (-1 === e) return;
    const r = this[e];
    return r instanceof Error && ue(`property ${JSON.stringify(t)}`, r.error), r;
  }
  static fromItems(t, e) {
    return new de(ae, t, e);
  }
}
function fe(t) {
  const e = [],
    r = function (t, n) {
      if (Array.isArray(n))
        for (let s in n) {
          const i = t.slice();
          i.push(s);
          try {
            r(i, n[s]);
          } catch (t) {
            e.push({ path: i, error: t });
          }
        }
    };
  return r([], t), e;
}
function pe(t) {
  let e = tt(t);
  return (
    k(e.length <= ne, "value out-of-bounds", "BUFFER_OVERRUN", { buffer: e, length: ne, offset: e.length }),
    e.length !== ne && (e = I(F([se.slice(e.length % ne), e]))),
    e
  );
}
class ge {
  name;
  type;
  localName;
  dynamic;
  constructor(t, e, r, n) {
    m(
      this,
      { name: t, type: e, localName: r, dynamic: n },
      { name: "string", type: "string", localName: "string", dynamic: "boolean" }
    );
  }
  _throwError(t, e) {
    E(!1, t, this.localName, e);
  }
}
class me {
  #_;
  #F;
  constructor() {
    (this.#_ = []), (this.#F = 0);
  }
  get data() {
    return F(this.#_);
  }
  get length() {
    return this.#F;
  }
  #U(t) {
    return this.#_.push(t), (this.#F += t.length), t.length;
  }
  appendWriter(t) {
    return this.#U(I(t.data));
  }
  writeBytes(t) {
    let e = I(t);
    const r = e.length % ne;
    return r && (e = I(F([e, se.slice(r)]))), this.#U(e);
  }
  writeValue(t) {
    return this.#U(pe(t));
  }
  writeUpdatableValue() {
    const t = this.#_.length;
    return (
      this.#_.push(se),
      (this.#F += ne),
      (e) => {
        this.#_[t] = pe(e);
      }
    );
  }
}
class ye {
  allowLoose;
  #_;
  #L;
  #B;
  #D;
  #G;
  constructor(t, e, r) {
    m(this, { allowLoose: !!e }),
      (this.#_ = I(t)),
      (this.#B = 0),
      (this.#D = null),
      (this.#G = null != r ? r : 1024),
      (this.#L = 0);
  }
  get data() {
    return _(this.#_);
  }
  get dataLength() {
    return this.#_.length;
  }
  get consumed() {
    return this.#L;
  }
  get bytes() {
    return new Uint8Array(this.#_);
  }
  #$(t) {
    if (this.#D) return this.#D.#$(t);
    (this.#B += t),
      k(
        this.#G < 1 || this.#B <= this.#G * this.dataLength,
        `compressed ABI data exceeds inflation ratio of ${
          this.#G
        } ( see: https://github.com/ethers-io/ethers.js/issues/4537 )`,
        "BUFFER_OVERRUN",
        { buffer: I(this.#_), offset: this.#L, length: t, info: { bytesRead: this.#B, dataLength: this.dataLength } }
      );
  }
  #M(t, e, r) {
    let n = Math.ceil(e / ne) * ne;
    return (
      this.#L + n > this.#_.length &&
        (this.allowLoose && r && this.#L + e <= this.#_.length
          ? (n = e)
          : k(!1, "data out-of-bounds", "BUFFER_OVERRUN", {
              buffer: I(this.#_),
              length: this.#_.length,
              offset: this.#L + n,
            })),
      this.#_.slice(this.#L, this.#L + n)
    );
  }
  subReader(t) {
    const e = new ye(this.#_.slice(this.#L + t), this.allowLoose, this.#G);
    return (e.#D = this), e;
  }
  readBytes(t, e) {
    let r = this.#M(0, t, !!e);
    return this.#$(t), (this.#L += r.length), r.slice(0, t);
  }
  readValue() {
    return Y(this.readBytes(ne));
  }
  readIndex() {
    return X(this.readBytes(ne));
  }
}
var be =
  "undefined" != typeof global
    ? global
    : "undefined" != typeof self
    ? self
    : "undefined" != typeof window
    ? window
    : {};
const we = (function () {
    if ("undefined" != typeof self) return self;
    if ("undefined" != typeof window) return window;
    if (void 0 !== be) return be;
    throw new Error("unable to locate global object");
  })(),
  ve = we.crypto || we.msCrypto;
function ke(t) {
  switch (t) {
    case "sha256":
      return r.create();
    case "sha512":
      return n.create();
  }
  E(!1, "invalid hashing algorithm name", "algorithm", t);
}
let Ee = !1;
const Pe = function (e, s, i) {
  return (function (e, s) {
    const i = { sha256: r, sha512: n }[e];
    return E(null != i, "invalid hmac algorithm", "algorithm", e), t.create(i, s);
  })(e, s)
    .update(i)
    .digest();
};
let Ne = Pe;
function Re(t, e, r) {
  const n = x(e, "key"),
    s = x(r, "data");
  return _(Ne(t, n, s));
}
(Re._ = Pe),
  (Re.lock = function () {
    Ee = !0;
  }),
  (Re.register = function (t) {
    if (Ee) throw new Error("computeHmac is locked");
    Ne = t;
  }),
  Object.freeze(Re);
let Te = !1;
const Oe = function (t) {
  return s(t);
};
let xe = Oe;
function Ie(t) {
  const e = x(t, "data");
  return _(xe(e));
}
(Ie._ = Oe),
  (Ie.lock = function () {
    Te = !0;
  }),
  (Ie.register = function (t) {
    if (Te) throw new TypeError("keccak256 is locked");
    xe = t;
  }),
  Object.freeze(Ie);
let Ae = !1;
const Se = function (t) {
  return i(t);
};
let Ce = Se;
function _e(t) {
  const e = x(t, "data");
  return _(Ce(e));
}
(_e._ = Se),
  (_e.lock = function () {
    Ae = !0;
  }),
  (_e.register = function (t) {
    if (Ae) throw new TypeError("ripemd160 is locked");
    Ce = t;
  }),
  Object.freeze(_e);
let Fe = !1;
const Ue = function (t, s, i, a, o) {
  return (function (t, s, i, a, o) {
    const c = { sha256: r, sha512: n }[o];
    return E(null != c, "invalid pbkdf2 algorithm", "algorithm", o), e(c, t, s, { c: i, dkLen: a });
  })(t, s, i, a, o);
};
let Le = Ue;
function Be(t, e, r, n, s) {
  const i = x(t, "password"),
    a = x(e, "salt");
  return _(Le(i, a, r, n, s));
}
(Be._ = Ue),
  (Be.lock = function () {
    Fe = !0;
  }),
  (Be.register = function (t) {
    if (Fe) throw new Error("pbkdf2 is locked");
    Le = t;
  }),
  Object.freeze(Be);
let De = !1;
const Ge = function (t) {
  return new Uint8Array(
    (function (t) {
      k(null != ve, "platform does not support secure random numbers", "UNSUPPORTED_OPERATION", {
        operation: "randomBytes",
      }),
        E(Number.isInteger(t) && t > 0 && t <= 1024, "invalid length", "length", t);
      const e = new Uint8Array(t);
      return ve.getRandomValues(e), e;
    })(t)
  );
};
let $e = Ge;
function Me(t) {
  return $e(t);
}
(Me._ = Ge),
  (Me.lock = function () {
    De = !0;
  }),
  (Me.register = function (t) {
    if (De) throw new Error("randomBytes is locked");
    $e = t;
  }),
  Object.freeze(Me);
let je = !1,
  ze = !1;
const Ve = async function (t, e, r, n, s, i, o) {
    return await a(t, e, { N: r, r: n, p: s, dkLen: i, onProgress: o });
  },
  Ke = function (t, e, r, n, s, i) {
    return o(t, e, { N: r, r: n, p: s, dkLen: i });
  };
let He = Ve,
  qe = Ke;
async function Je(t, e, r, n, s, i, a) {
  const o = x(t, "passwd"),
    c = x(e, "salt");
  return _(await He(o, c, r, n, s, i, a));
}
function We(t, e, r, n, s, i) {
  const a = x(t, "passwd"),
    o = x(e, "salt");
  return _(qe(a, o, r, n, s, i));
}
(Je._ = Ve),
  (Je.lock = function () {
    ze = !0;
  }),
  (Je.register = function (t) {
    if (ze) throw new Error("scrypt is locked");
    He = t;
  }),
  Object.freeze(Je),
  (We._ = Ke),
  (We.lock = function () {
    je = !0;
  }),
  (We.register = function (t) {
    if (je) throw new Error("scryptSync is locked");
    qe = t;
  }),
  Object.freeze(We);
const Ye = function (t) {
    return ke("sha256").update(t).digest();
  },
  Ze = function (t) {
    return ke("sha512").update(t).digest();
  };
let Xe = Ye,
  Qe = Ze,
  tr = !1,
  er = !1;
function rr(t) {
  const e = x(t, "data");
  return _(Xe(e));
}
function nr(t) {
  const e = x(t, "data");
  return _(Qe(e));
}
(rr._ = Ye),
  (rr.lock = function () {
    tr = !0;
  }),
  (rr.register = function (t) {
    if (tr) throw new Error("sha256 is locked");
    Xe = t;
  }),
  Object.freeze(rr),
  (nr._ = Ze),
  (nr.lock = function () {
    er = !0;
  }),
  (nr.register = function (t) {
    if (er) throw new Error("sha512 is locked");
    Qe = t;
  }),
  Object.freeze(rr);
const sr = "0x0000000000000000000000000000000000000000",
  ir = "0x0000000000000000000000000000000000000000000000000000000000000000",
  ar = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  or = BigInt("1000000000000000000"),
  cr = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
  lr = BigInt("0x8000000000000000000000000000000000000000000000000000000000000000") * BigInt(-1),
  ur = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
  hr = "Ξ",
  dr = "Ethereum Signed Message:\n",
  fr = BigInt(0),
  pr = BigInt(1),
  gr = BigInt(2),
  mr = BigInt(27),
  yr = BigInt(28),
  br = BigInt(35),
  wr = {};
function vr(t) {
  return G(tt(t), 32);
}
class kr {
  #j;
  #z;
  #V;
  #K;
  get r() {
    return this.#j;
  }
  set r(t) {
    E(32 === U(t), "invalid r", "value", t), (this.#j = _(t));
  }
  get s() {
    return E(parseInt(this.#z.substring(0, 3)) < 8, "non-canonical s; use ._s", "s", this.#z), this.#z;
  }
  set s(t) {
    E(32 === U(t), "invalid s", "value", t), (this.#z = _(t));
  }
  get _s() {
    return this.#z;
  }
  isValid() {
    return parseInt(this.#z.substring(0, 3)) < 8;
  }
  get v() {
    return this.#V;
  }
  set v(t) {
    const e = Z(t, "value");
    E(27 === e || 28 === e, "invalid v", "v", t), (this.#V = e);
  }
  get networkV() {
    return this.#K;
  }
  get legacyChainId() {
    const t = this.networkV;
    return null == t ? null : kr.getChainId(t);
  }
  get yParity() {
    return 27 === this.v ? 0 : 1;
  }
  get yParityAndS() {
    const t = x(this.s);
    return this.yParity && (t[0] |= 128), _(t);
  }
  get compactSerialized() {
    return F([this.r, this.yParityAndS]);
  }
  get serialized() {
    return F([this.r, this.s, this.yParity ? "0x1c" : "0x1b"]);
  }
  constructor(t, e, r, n) {
    T(t, wr, "Signature"), (this.#j = e), (this.#z = r), (this.#V = n), (this.#K = null);
  }
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return `Signature { r: "${this.r}", s: "${this._s}"${this.isValid() ? "" : ', valid: "false"'}, yParity: ${
      this.yParity
    }, networkV: ${this.networkV} }`;
  }
  clone() {
    const t = new kr(wr, this.r, this._s, this.v);
    return this.networkV && (t.#K = this.networkV), t;
  }
  toJSON() {
    const t = this.networkV;
    return { _type: "signature", networkV: null != t ? t.toString() : null, r: this.r, s: this._s, v: this.v };
  }
  static getChainId(t) {
    const e = q(t, "v");
    return e == mr || e == yr ? fr : (E(e >= br, "invalid EIP-155 v", "v", t), (e - br) / gr);
  }
  static getChainIdV(t, e) {
    return q(t) * gr + BigInt(35 + e - 27);
  }
  static getNormalizedV(t) {
    const e = q(t);
    return e === fr || e === mr ? 27 : e === pr || e === yr ? 28 : (E(e >= br, "invalid v", "v", t), e & pr ? 27 : 28);
  }
  static from(t) {
    function e(e, r) {
      E(e, r, "signature", t);
    }
    if (null == t) return new kr(wr, ir, ir, 27);
    if ("string" == typeof t) {
      const r = x(t, "signature");
      if (64 === r.length) {
        const t = _(r.slice(0, 32)),
          e = r.slice(32, 64),
          n = 128 & e[0] ? 28 : 27;
        return (e[0] &= 127), new kr(wr, t, _(e), n);
      }
      if (65 === r.length) {
        const t = _(r.slice(0, 32)),
          e = _(r.slice(32, 64)),
          n = kr.getNormalizedV(r[64]);
        return new kr(wr, t, e, n);
      }
      e(!1, "invalid raw signature length");
    }
    if (t instanceof kr) return t.clone();
    const r = t.r;
    e(null != r, "missing r");
    const n = vr(r),
      s = (function (t, r) {
        if (null != t) return vr(t);
        if (null != r) {
          e(A(r, 32), "invalid yParityAndS");
          const t = x(r);
          return (t[0] &= 127), _(t);
        }
        e(!1, "missing s");
      })(t.s, t.yParityAndS),
      { networkV: i, v: a } = (function (t, r, n) {
        if (null != t) {
          const e = q(t);
          return { networkV: e >= br ? e : void 0, v: kr.getNormalizedV(e) };
        }
        if (null != r) return e(A(r, 32), "invalid yParityAndS"), { v: 128 & x(r)[0] ? 28 : 27 };
        if (null != n) {
          switch (Z(n, "sig.yParity")) {
            case 0:
              return { v: 27 };
            case 1:
              return { v: 28 };
          }
          e(!1, "invalid yParity");
        }
        e(!1, "missing v");
      })(t.v, t.yParityAndS, t.yParity),
      o = new kr(wr, n, s, a);
    return (
      i && (o.#K = i),
      e(null == t.yParity || Z(t.yParity, "sig.yParity") === o.yParity, "yParity mismatch"),
      e(null == t.yParityAndS || t.yParityAndS === o.yParityAndS, "yParityAndS mismatch"),
      o
    );
  }
}
class Er {
  #H;
  constructor(t) {
    E(32 === U(t), "invalid private key", "privateKey", "[REDACTED]"), (this.#H = _(t));
  }
  get privateKey() {
    return this.#H;
  }
  get publicKey() {
    return Er.computePublicKey(this.#H);
  }
  get compressedPublicKey() {
    return Er.computePublicKey(this.#H, !0);
  }
  sign(t) {
    E(32 === U(t), "invalid digest length", "digest", t);
    const e = c.sign(I(t), I(this.#H), { lowS: !0 });
    return kr.from({ r: Q(e.r, 32), s: Q(e.s, 32), v: e.recovery ? 28 : 27 });
  }
  computeSharedSecret(t) {
    const e = Er.computePublicKey(t);
    return _(c.getSharedSecret(I(this.#H), x(e), !1));
  }
  static computePublicKey(t, e) {
    let r = x(t, "key");
    if (32 === r.length) {
      return _(c.getPublicKey(r, !!e));
    }
    if (64 === r.length) {
      const t = new Uint8Array(65);
      (t[0] = 4), t.set(r, 1), (r = t);
    }
    return _(c.ProjectivePoint.fromHex(r).toRawBytes(e));
  }
  static recoverPublicKey(t, e) {
    E(32 === U(t), "invalid digest length", "digest", t);
    const r = kr.from(e);
    let n = c.Signature.fromCompact(I(F([r.r, r.s])));
    n = n.addRecoveryBit(r.yParity);
    const s = n.recoverPublicKey(I(t));
    return E(null != s, "invalid signature for digest", "signature", e), "0x" + s.toHex(!1);
  }
  static addPoints(t, e, r) {
    const n = c.ProjectivePoint.fromHex(Er.computePublicKey(t).substring(2)),
      s = c.ProjectivePoint.fromHex(Er.computePublicKey(e).substring(2));
    return "0x" + n.add(s).toHex(!!r);
  }
}
function Pr() {
  Re.lock(), Ie.lock(), Be.lock(), Me.lock(), _e.lock(), Je.lock(), We.lock(), rr.lock(), nr.lock(), Me.lock();
}
const Nr = BigInt(0),
  Rr = BigInt(36);
function Tr(t) {
  const e = (t = t.toLowerCase()).substring(2).split(""),
    r = new Uint8Array(40);
  for (let t = 0; t < 40; t++) r[t] = e[t].charCodeAt(0);
  const n = x(Ie(r));
  for (let t = 0; t < 40; t += 2)
    n[t >> 1] >> 4 >= 8 && (e[t] = e[t].toUpperCase()), (15 & n[t >> 1]) >= 8 && (e[t + 1] = e[t + 1].toUpperCase());
  return "0x" + e.join("");
}
const Or = {};
for (let t = 0; t < 10; t++) Or[String(t)] = String(t);
for (let t = 0; t < 26; t++) Or[String.fromCharCode(65 + t)] = String(10 + t);
function xr(t) {
  let e = (t = (t = t.toUpperCase()).substring(4) + t.substring(0, 2) + "00")
    .split("")
    .map((t) => Or[t])
    .join("");
  for (; e.length >= 15; ) {
    let t = e.substring(0, 15);
    e = (parseInt(t, 10) % 97) + e.substring(t.length);
  }
  let r = String(98 - (parseInt(e, 10) % 97));
  for (; r.length < 2; ) r = "0" + r;
  return r;
}
const Ir = (function () {
  const t = {};
  for (let e = 0; e < 36; e++) {
    t["0123456789abcdefghijklmnopqrstuvwxyz"[e]] = BigInt(e);
  }
  return t;
})();
function Ar(t) {
  if ((E("string" == typeof t, "invalid address", "address", t), t.match(/^(0x)?[0-9a-fA-F]{40}$/))) {
    t.startsWith("0x") || (t = "0x" + t);
    const e = Tr(t);
    return E(!t.match(/([A-F].*[a-f])|([a-f].*[A-F])/) || e === t, "bad address checksum", "address", t), e;
  }
  if (t.match(/^XE[0-9]{2}[0-9A-Za-z]{30,31}$/)) {
    E(t.substring(2, 4) === xr(t), "bad icap checksum", "address", t);
    let e = (function (t) {
      t = t.toLowerCase();
      let e = Nr;
      for (let r = 0; r < t.length; r++) e = e * Rr + Ir[t[r]];
      return e;
    })(t.substring(4)).toString(16);
    for (; e.length < 40; ) e = "0" + e;
    return Tr("0x" + e);
  }
  E(!1, "invalid address", "address", t);
}
function Sr(t) {
  let e = BigInt(Ar(t)).toString(36).toUpperCase();
  for (; e.length < 30; ) e = "0" + e;
  return "XE" + xr("XE00" + e) + e;
}
function Cr(t) {
  const e = Ar(t.from);
  let r = q(t.nonce, "tx.nonce").toString(16);
  return (r = "0" === r ? "0x" : r.length % 2 ? "0x0" + r : "0x" + r), Ar(L(Ie(Yt([e, r])), 12));
}
function _r(t, e, r) {
  const n = Ar(t),
    s = x(e, "salt"),
    i = x(r, "initCodeHash");
  return (
    E(32 === s.length, "salt must be 32 bytes", "salt", e),
    E(32 === i.length, "initCodeHash must be 32 bytes", "initCodeHash", r),
    Ar(L(Ie(F(["0xff", n, s, i])), 12))
  );
}
function Fr(t) {
  return t && "function" == typeof t.getAddress;
}
function Ur(t) {
  try {
    return Ar(t), !0;
  } catch (t) {}
  return !1;
}
async function Lr(t, e) {
  const r = await e;
  return (
    (null != r && "0x0000000000000000000000000000000000000000" !== r) ||
      (k("string" != typeof t, "unconfigured name", "UNCONFIGURED_NAME", { value: t }),
      E(!1, "invalid AddressLike value; did not resolve to a value address", "target", t)),
    Ar(r)
  );
}
function Br(t, e) {
  return "string" == typeof t
    ? t.match(/^0x[0-9a-f]{40}$/i)
      ? Ar(t)
      : (k(null != e, "ENS resolution requires a provider", "UNSUPPORTED_OPERATION", { operation: "resolveName" }),
        Lr(t, e.resolveName(t)))
    : Fr(t)
    ? Lr(t, t.getAddress())
    : t && "function" == typeof t.then
    ? Lr(t, t)
    : void E(!1, "unsupported addressable value", "target", t);
}
const Dr = {};
function Gr(t, e) {
  let r = !1;
  return e < 0 && ((r = !0), (e *= -1)), new jr(Dr, `${r ? "" : "u"}int${e}`, t, { signed: r, width: e });
}
function $r(t, e) {
  return new jr(Dr, `bytes${e || ""}`, t, { size: e });
}
const Mr = Symbol.for("_ethers_typed");
class jr {
  type;
  value;
  #q;
  _typedSymbol;
  constructor(t, e, r, n) {
    null == n && (n = null),
      T(Dr, t, "Typed"),
      m(this, { _typedSymbol: Mr, type: e, value: r }),
      (this.#q = n),
      this.format();
  }
  format() {
    if ("array" === this.type) throw new Error("");
    if ("dynamicArray" === this.type) throw new Error("");
    return "tuple" === this.type ? `tuple(${this.value.map((t) => t.format()).join(",")})` : this.type;
  }
  defaultValue() {
    return 0;
  }
  minValue() {
    return 0;
  }
  maxValue() {
    return 0;
  }
  isBigInt() {
    return !!this.type.match(/^u?int[0-9]+$/);
  }
  isData() {
    return this.type.startsWith("bytes");
  }
  isString() {
    return "string" === this.type;
  }
  get tupleName() {
    if ("tuple" !== this.type) throw TypeError("not a tuple");
    return this.#q;
  }
  get arrayLength() {
    if ("array" !== this.type) throw TypeError("not an array");
    return !0 === this.#q ? -1 : !1 === this.#q ? this.value.length : null;
  }
  static from(t, e) {
    return new jr(Dr, t, e);
  }
  static uint8(t) {
    return Gr(t, 8);
  }
  static uint16(t) {
    return Gr(t, 16);
  }
  static uint24(t) {
    return Gr(t, 24);
  }
  static uint32(t) {
    return Gr(t, 32);
  }
  static uint40(t) {
    return Gr(t, 40);
  }
  static uint48(t) {
    return Gr(t, 48);
  }
  static uint56(t) {
    return Gr(t, 56);
  }
  static uint64(t) {
    return Gr(t, 64);
  }
  static uint72(t) {
    return Gr(t, 72);
  }
  static uint80(t) {
    return Gr(t, 80);
  }
  static uint88(t) {
    return Gr(t, 88);
  }
  static uint96(t) {
    return Gr(t, 96);
  }
  static uint104(t) {
    return Gr(t, 104);
  }
  static uint112(t) {
    return Gr(t, 112);
  }
  static uint120(t) {
    return Gr(t, 120);
  }
  static uint128(t) {
    return Gr(t, 128);
  }
  static uint136(t) {
    return Gr(t, 136);
  }
  static uint144(t) {
    return Gr(t, 144);
  }
  static uint152(t) {
    return Gr(t, 152);
  }
  static uint160(t) {
    return Gr(t, 160);
  }
  static uint168(t) {
    return Gr(t, 168);
  }
  static uint176(t) {
    return Gr(t, 176);
  }
  static uint184(t) {
    return Gr(t, 184);
  }
  static uint192(t) {
    return Gr(t, 192);
  }
  static uint200(t) {
    return Gr(t, 200);
  }
  static uint208(t) {
    return Gr(t, 208);
  }
  static uint216(t) {
    return Gr(t, 216);
  }
  static uint224(t) {
    return Gr(t, 224);
  }
  static uint232(t) {
    return Gr(t, 232);
  }
  static uint240(t) {
    return Gr(t, 240);
  }
  static uint248(t) {
    return Gr(t, 248);
  }
  static uint256(t) {
    return Gr(t, 256);
  }
  static uint(t) {
    return Gr(t, 256);
  }
  static int8(t) {
    return Gr(t, -8);
  }
  static int16(t) {
    return Gr(t, -16);
  }
  static int24(t) {
    return Gr(t, -24);
  }
  static int32(t) {
    return Gr(t, -32);
  }
  static int40(t) {
    return Gr(t, -40);
  }
  static int48(t) {
    return Gr(t, -48);
  }
  static int56(t) {
    return Gr(t, -56);
  }
  static int64(t) {
    return Gr(t, -64);
  }
  static int72(t) {
    return Gr(t, -72);
  }
  static int80(t) {
    return Gr(t, -80);
  }
  static int88(t) {
    return Gr(t, -88);
  }
  static int96(t) {
    return Gr(t, -96);
  }
  static int104(t) {
    return Gr(t, -104);
  }
  static int112(t) {
    return Gr(t, -112);
  }
  static int120(t) {
    return Gr(t, -120);
  }
  static int128(t) {
    return Gr(t, -128);
  }
  static int136(t) {
    return Gr(t, -136);
  }
  static int144(t) {
    return Gr(t, -144);
  }
  static int152(t) {
    return Gr(t, -152);
  }
  static int160(t) {
    return Gr(t, -160);
  }
  static int168(t) {
    return Gr(t, -168);
  }
  static int176(t) {
    return Gr(t, -176);
  }
  static int184(t) {
    return Gr(t, -184);
  }
  static int192(t) {
    return Gr(t, -192);
  }
  static int200(t) {
    return Gr(t, -200);
  }
  static int208(t) {
    return Gr(t, -208);
  }
  static int216(t) {
    return Gr(t, -216);
  }
  static int224(t) {
    return Gr(t, -224);
  }
  static int232(t) {
    return Gr(t, -232);
  }
  static int240(t) {
    return Gr(t, -240);
  }
  static int248(t) {
    return Gr(t, -248);
  }
  static int256(t) {
    return Gr(t, -256);
  }
  static int(t) {
    return Gr(t, -256);
  }
  static bytes1(t) {
    return $r(t, 1);
  }
  static bytes2(t) {
    return $r(t, 2);
  }
  static bytes3(t) {
    return $r(t, 3);
  }
  static bytes4(t) {
    return $r(t, 4);
  }
  static bytes5(t) {
    return $r(t, 5);
  }
  static bytes6(t) {
    return $r(t, 6);
  }
  static bytes7(t) {
    return $r(t, 7);
  }
  static bytes8(t) {
    return $r(t, 8);
  }
  static bytes9(t) {
    return $r(t, 9);
  }
  static bytes10(t) {
    return $r(t, 10);
  }
  static bytes11(t) {
    return $r(t, 11);
  }
  static bytes12(t) {
    return $r(t, 12);
  }
  static bytes13(t) {
    return $r(t, 13);
  }
  static bytes14(t) {
    return $r(t, 14);
  }
  static bytes15(t) {
    return $r(t, 15);
  }
  static bytes16(t) {
    return $r(t, 16);
  }
  static bytes17(t) {
    return $r(t, 17);
  }
  static bytes18(t) {
    return $r(t, 18);
  }
  static bytes19(t) {
    return $r(t, 19);
  }
  static bytes20(t) {
    return $r(t, 20);
  }
  static bytes21(t) {
    return $r(t, 21);
  }
  static bytes22(t) {
    return $r(t, 22);
  }
  static bytes23(t) {
    return $r(t, 23);
  }
  static bytes24(t) {
    return $r(t, 24);
  }
  static bytes25(t) {
    return $r(t, 25);
  }
  static bytes26(t) {
    return $r(t, 26);
  }
  static bytes27(t) {
    return $r(t, 27);
  }
  static bytes28(t) {
    return $r(t, 28);
  }
  static bytes29(t) {
    return $r(t, 29);
  }
  static bytes30(t) {
    return $r(t, 30);
  }
  static bytes31(t) {
    return $r(t, 31);
  }
  static bytes32(t) {
    return $r(t, 32);
  }
  static address(t) {
    return new jr(Dr, "address", t);
  }
  static bool(t) {
    return new jr(Dr, "bool", !!t);
  }
  static bytes(t) {
    return new jr(Dr, "bytes", t);
  }
  static string(t) {
    return new jr(Dr, "string", t);
  }
  static array(t, e) {
    throw new Error("not implemented yet");
  }
  static tuple(t, e) {
    throw new Error("not implemented yet");
  }
  static overrides(t) {
    return new jr(Dr, "overrides", Object.assign({}, t));
  }
  static isTyped(t) {
    return t && "object" == typeof t && "_typedSymbol" in t && t._typedSymbol === Mr;
  }
  static dereference(t, e) {
    if (jr.isTyped(t)) {
      if (t.type !== e) throw new Error(`invalid type: expecetd ${e}, got ${t.type}`);
      return t.value;
    }
    return t;
  }
}
class zr extends ge {
  constructor(t) {
    super("address", "address", t, !1);
  }
  defaultValue() {
    return "0x0000000000000000000000000000000000000000";
  }
  encode(t, e) {
    let r = jr.dereference(e, "string");
    try {
      r = Ar(r);
    } catch (t) {
      return this._throwError(t.message, e);
    }
    return t.writeValue(r);
  }
  decode(t) {
    return Ar(Q(t.readValue(), 20));
  }
}
class Vr extends ge {
  coder;
  constructor(t) {
    super(t.name, t.type, "_", t.dynamic), (this.coder = t);
  }
  defaultValue() {
    return this.coder.defaultValue();
  }
  encode(t, e) {
    return this.coder.encode(t, e);
  }
  decode(t) {
    return this.coder.decode(t);
  }
}
function Kr(t, e, r) {
  let n = [];
  if (Array.isArray(r)) n = r;
  else if (r && "object" == typeof r) {
    let t = {};
    n = e.map((e) => {
      const n = e.localName;
      return (
        k(n, "cannot encode object for signature with missing names", "INVALID_ARGUMENT", {
          argument: "values",
          info: { coder: e },
          value: r,
        }),
        k(!t[n], "cannot encode object for signature with duplicate names", "INVALID_ARGUMENT", {
          argument: "values",
          info: { coder: e },
          value: r,
        }),
        (t[n] = !0),
        r[n]
      );
    });
  } else E(!1, "invalid tuple value", "tuple", r);
  E(e.length === n.length, "types/value length mismatch", "tuple", r);
  let s = new me(),
    i = new me(),
    a = [];
  e.forEach((t, e) => {
    let r = n[e];
    if (t.dynamic) {
      let e = i.length;
      t.encode(i, r);
      let n = s.writeUpdatableValue();
      a.push((t) => {
        n(t + e);
      });
    } else t.encode(s, r);
  }),
    a.forEach((t) => {
      t(s.length);
    });
  let o = t.appendWriter(s);
  return (o += t.appendWriter(i)), o;
}
function Hr(t, e) {
  let r = [],
    n = [],
    s = t.subReader(0);
  return (
    e.forEach((e) => {
      let i = null;
      if (e.dynamic) {
        let r = t.readIndex(),
          n = s.subReader(r);
        try {
          i = e.decode(n);
        } catch (t) {
          if (b(t, "BUFFER_OVERRUN")) throw t;
          (i = t), (i.baseType = e.name), (i.name = e.localName), (i.type = e.type);
        }
      } else
        try {
          i = e.decode(t);
        } catch (t) {
          if (b(t, "BUFFER_OVERRUN")) throw t;
          (i = t), (i.baseType = e.name), (i.name = e.localName), (i.type = e.type);
        }
      if (null == i) throw new Error("investigate");
      r.push(i), n.push(e.localName || null);
    }),
    de.fromItems(r, n)
  );
}
class qr extends ge {
  coder;
  length;
  constructor(t, e, r) {
    super("array", t.type + "[" + (e >= 0 ? e : "") + "]", r, -1 === e || t.dynamic), m(this, { coder: t, length: e });
  }
  defaultValue() {
    const t = this.coder.defaultValue(),
      e = [];
    for (let r = 0; r < this.length; r++) e.push(t);
    return e;
  }
  encode(t, e) {
    const r = jr.dereference(e, "array");
    Array.isArray(r) || this._throwError("expected array value", r);
    let n = this.length;
    -1 === n && ((n = r.length), t.writeValue(r.length)),
      P(r.length, n, "coder array" + (this.localName ? " " + this.localName : ""));
    let s = [];
    for (let t = 0; t < r.length; t++) s.push(this.coder);
    return Kr(t, s, r);
  }
  decode(t) {
    let e = this.length;
    -1 === e &&
      ((e = t.readIndex()),
      k(e * ne <= t.dataLength, "insufficient data length", "BUFFER_OVERRUN", {
        buffer: t.bytes,
        offset: e * ne,
        length: t.dataLength,
      }));
    let r = [];
    for (let t = 0; t < e; t++) r.push(new Vr(this.coder));
    return Hr(t, r);
  }
}
class Jr extends ge {
  constructor(t) {
    super("bool", "bool", t, !1);
  }
  defaultValue() {
    return !1;
  }
  encode(t, e) {
    const r = jr.dereference(e, "bool");
    return t.writeValue(r ? 1 : 0);
  }
  decode(t) {
    return !!t.readValue();
  }
}
class Wr extends ge {
  constructor(t, e) {
    super(t, t, e, !0);
  }
  defaultValue() {
    return "0x";
  }
  encode(t, e) {
    e = I(e);
    let r = t.writeValue(e.length);
    return (r += t.writeBytes(e)), r;
  }
  decode(t) {
    return t.readBytes(t.readIndex(), !0);
  }
}
class Yr extends Wr {
  constructor(t) {
    super("bytes", t);
  }
  decode(t) {
    return _(super.decode(t));
  }
}
class Zr extends ge {
  size;
  constructor(t, e) {
    let r = "bytes" + String(t);
    super(r, r, e, !1), m(this, { size: t }, { size: "number" });
  }
  defaultValue() {
    return "0x0000000000000000000000000000000000000000000000000000000000000000".substring(0, 2 + 2 * this.size);
  }
  encode(t, e) {
    let r = I(jr.dereference(e, this.type));
    return r.length !== this.size && this._throwError("incorrect data length", e), t.writeBytes(r);
  }
  decode(t) {
    return _(t.readBytes(this.size));
  }
}
const Xr = new Uint8Array([]);
class Qr extends ge {
  constructor(t) {
    super("null", "", t, !1);
  }
  defaultValue() {
    return null;
  }
  encode(t, e) {
    return null != e && this._throwError("not null", e), t.writeBytes(Xr);
  }
  decode(t) {
    return t.readBytes(0), null;
  }
}
const tn = BigInt(0),
  en = BigInt(1),
  rn = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff");
class nn extends ge {
  size;
  signed;
  constructor(t, e, r) {
    const n = (e ? "int" : "uint") + 8 * t;
    super(n, n, r, !1), m(this, { size: t, signed: e }, { size: "number", signed: "boolean" });
  }
  defaultValue() {
    return 0;
  }
  encode(t, e) {
    let r = q(jr.dereference(e, this.type)),
      n = H(rn, 256);
    if (this.signed) {
      let t = H(n, 8 * this.size - 1);
      (r > t || r < -(t + en)) && this._throwError("value out-of-bounds", e), (r = K(r, 256));
    } else (r < tn || r > H(n, 8 * this.size)) && this._throwError("value out-of-bounds", e);
    return t.writeValue(r);
  }
  decode(t) {
    let e = H(t.readValue(), 8 * this.size);
    return this.signed && (e = V(e, 8 * this.size)), e;
  }
}
class sn extends Wr {
  constructor(t) {
    super("string", t);
  }
  defaultValue() {
    return "";
  }
  encode(t, e) {
    return super.encode(t, gt(jr.dereference(e, "string")));
  }
  decode(t) {
    return mt(super.decode(t));
  }
}
class an extends ge {
  coders;
  constructor(t, e) {
    let r = !1;
    const n = [];
    t.forEach((t) => {
      t.dynamic && (r = !0), n.push(t.type);
    });
    super("tuple", "tuple(" + n.join(",") + ")", e, r), m(this, { coders: Object.freeze(t.slice()) });
  }
  defaultValue() {
    const t = [];
    this.coders.forEach((e) => {
      t.push(e.defaultValue());
    });
    const e = this.coders.reduce((t, e) => {
      const r = e.localName;
      return r && (t[r] || (t[r] = 0), t[r]++), t;
    }, {});
    return (
      this.coders.forEach((r, n) => {
        let s = r.localName;
        s && 1 === e[s] && ("length" === s && (s = "_length"), null == t[s] && (t[s] = t[n]));
      }),
      Object.freeze(t)
    );
  }
  encode(t, e) {
    const r = jr.dereference(e, "tuple");
    return Kr(t, this.coders, r);
  }
  decode(t) {
    return Hr(t, this.coders);
  }
}
function on(t, e) {
  return {
    address: Ar(t),
    storageKeys: e.map((t, e) => (E(A(t, 32), "invalid slot", `storageKeys[${e}]`, t), t.toLowerCase())),
  };
}
function cn(t) {
  if (Array.isArray(t))
    return t.map((e, r) =>
      Array.isArray(e)
        ? (E(2 === e.length, "invalid slot set", `value[${r}]`, e), on(e[0], e[1]))
        : (E(null != e && "object" == typeof e, "invalid address-slot set", "value", t), on(e.address, e.storageKeys))
    );
  E(null != t && "object" == typeof t, "invalid access list", "value", t);
  const e = Object.keys(t).map((e) => {
    const r = t[e].reduce((t, e) => ((t[e] = !0), t), {});
    return on(e, Object.keys(r).sort());
  });
  return e.sort((t, e) => t.address.localeCompare(e.address)), e;
}
function ln(t) {
  return {
    address: Ar(t.address),
    nonce: q(null != t.nonce ? t.nonce : 0),
    chainId: q(null != t.chainId ? t.chainId : 0),
    signature: kr.from(t.signature),
  };
}
function un(t) {
  let e;
  return (
    (e = "string" == typeof t ? Er.computePublicKey(t, !1) : t.publicKey), Ar(Ie("0x" + e.substring(4)).substring(26))
  );
}
function hn(t, e) {
  return un(Er.recoverPublicKey(t, e));
}
const dn = BigInt(0),
  fn = BigInt(2),
  pn = BigInt(27),
  gn = BigInt(28),
  mn = BigInt(35),
  yn = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
  bn = 131072;
function wn(t, e) {
  let r = t.toString(16);
  for (; r.length < 2; ) r = "0" + r;
  return (r += rr(e).substring(4)), "0x" + r;
}
function vn(t) {
  return "0x" === t ? null : Ar(t);
}
function kn(t, e) {
  try {
    return cn(t);
  } catch (r) {
    E(!1, r.message, e, t);
  }
}
function En(t, e) {
  try {
    if (!Array.isArray(t)) throw new Error("authorizationList: invalid array");
    const e = [];
    for (let r = 0; r < t.length; r++) {
      const n = t[r];
      if (!Array.isArray(n)) throw new Error(`authorization[${r}]: invalid array`);
      if (6 !== n.length) throw new Error(`authorization[${r}]: wrong length`);
      if (!n[1]) throw new Error(`authorization[${r}]: null address`);
      e.push({
        address: vn(n[1]),
        nonce: Nn(n[2], "nonce"),
        chainId: Nn(n[0], "chainId"),
        signature: kr.from({ yParity: Pn(n[3], "yParity"), r: G(n[4], 32), s: G(n[5], 32) }),
      });
    }
    return e;
  } catch (r) {
    E(!1, r.message, e, t);
  }
}
function Pn(t, e) {
  return "0x" === t ? 0 : Z(t, e);
}
function Nn(t, e) {
  if ("0x" === t) return dn;
  const r = q(t, e);
  return E(r <= yn, "value exceeds uint size", e, r), r;
}
function Rn(t, e) {
  const r = q(t, "value"),
    n = tt(r);
  return E(n.length <= 32, "value too large", `tx.${e}`, r), n;
}
function Tn(t) {
  return cn(t).map((t) => [t.address, t.storageKeys]);
}
function On(t, e) {
  E(Array.isArray(t), `invalid ${e}`, "value", t);
  for (let e = 0; e < t.length; e++) E(A(t[e], 32), "invalid ${ param } hash", `value[${e}]`, t[e]);
  return t;
}
function xn(t, e) {
  let r;
  try {
    if (((r = Pn(e[0], "yParity")), 0 !== r && 1 !== r)) throw new Error("bad yParity");
  } catch (t) {
    E(!1, "invalid yParity", "yParity", e[0]);
  }
  const n = G(e[1], 32),
    s = G(e[2], 32),
    i = kr.from({ r: n, s: s, yParity: r });
  t.signature = i;
}
class In {
  #J;
  #W;
  #_;
  #Y;
  #Z;
  #X;
  #Q;
  #tt;
  #et;
  #rt;
  #nt;
  #st;
  #it;
  #at;
  #ot;
  #ct;
  #lt;
  get type() {
    return this.#J;
  }
  set type(t) {
    switch (t) {
      case null:
        this.#J = null;
        break;
      case 0:
      case "legacy":
        this.#J = 0;
        break;
      case 1:
      case "berlin":
      case "eip-2930":
        this.#J = 1;
        break;
      case 2:
      case "london":
      case "eip-1559":
        this.#J = 2;
        break;
      case 3:
      case "cancun":
      case "eip-4844":
        this.#J = 3;
        break;
      case 4:
      case "pectra":
      case "eip-7702":
        this.#J = 4;
        break;
      default:
        E(!1, "unsupported transaction type", "type", t);
    }
  }
  get typeName() {
    switch (this.type) {
      case 0:
        return "legacy";
      case 1:
        return "eip-2930";
      case 2:
        return "eip-1559";
      case 3:
        return "eip-4844";
      case 4:
        return "eip-7702";
    }
    return null;
  }
  get to() {
    const t = this.#W;
    return null == t && 3 === this.type ? sr : t;
  }
  set to(t) {
    this.#W = null == t ? null : Ar(t);
  }
  get nonce() {
    return this.#Y;
  }
  set nonce(t) {
    this.#Y = Z(t, "value");
  }
  get gasLimit() {
    return this.#Z;
  }
  set gasLimit(t) {
    this.#Z = q(t);
  }
  get gasPrice() {
    const t = this.#X;
    return null != t || (0 !== this.type && 1 !== this.type) ? t : dn;
  }
  set gasPrice(t) {
    this.#X = null == t ? null : q(t, "gasPrice");
  }
  get maxPriorityFeePerGas() {
    const t = this.#Q;
    return null == t ? (2 === this.type || 3 === this.type ? dn : null) : t;
  }
  set maxPriorityFeePerGas(t) {
    this.#Q = null == t ? null : q(t, "maxPriorityFeePerGas");
  }
  get maxFeePerGas() {
    const t = this.#tt;
    return null == t ? (2 === this.type || 3 === this.type ? dn : null) : t;
  }
  set maxFeePerGas(t) {
    this.#tt = null == t ? null : q(t, "maxFeePerGas");
  }
  get data() {
    return this.#_;
  }
  set data(t) {
    this.#_ = _(t);
  }
  get value() {
    return this.#et;
  }
  set value(t) {
    this.#et = q(t, "value");
  }
  get chainId() {
    return this.#rt;
  }
  set chainId(t) {
    this.#rt = q(t);
  }
  get signature() {
    return this.#nt || null;
  }
  set signature(t) {
    this.#nt = null == t ? null : kr.from(t);
  }
  get accessList() {
    const t = this.#st || null;
    return null == t ? (1 === this.type || 2 === this.type || 3 === this.type ? [] : null) : t;
  }
  set accessList(t) {
    this.#st = null == t ? null : cn(t);
  }
  get authorizationList() {
    const t = this.#lt || null;
    return null == t && 4 === this.type ? [] : t;
  }
  set authorizationList(t) {
    this.#lt = null == t ? null : t.map((t) => ln(t));
  }
  get maxFeePerBlobGas() {
    const t = this.#it;
    return null == t && 3 === this.type ? dn : t;
  }
  set maxFeePerBlobGas(t) {
    this.#it = null == t ? null : q(t, "maxFeePerBlobGas");
  }
  get blobVersionedHashes() {
    let t = this.#at;
    return null == t && 3 === this.type ? [] : t;
  }
  set blobVersionedHashes(t) {
    if (null != t) {
      E(Array.isArray(t), "blobVersionedHashes must be an Array", "value", t), (t = t.slice());
      for (let e = 0; e < t.length; e++) E(A(t[e], 32), "invalid blobVersionedHash", `value[${e}]`, t[e]);
    }
    this.#at = t;
  }
  get blobs() {
    return null == this.#ct ? null : this.#ct.map((t) => Object.assign({}, t));
  }
  set blobs(t) {
    if (null == t) return void (this.#ct = null);
    const e = [],
      r = [];
    for (let n = 0; n < t.length; n++) {
      const s = t[n];
      if (S(s)) {
        k(this.#ot, "adding a raw blob requires a KZG library", "UNSUPPORTED_OPERATION", { operation: "set blobs()" });
        let t = x(s);
        if ((E(t.length <= bn, "blob is too large", `blobs[${n}]`, s), t.length !== bn)) {
          const e = new Uint8Array(bn);
          e.set(t), (t = e);
        }
        const i = this.#ot.blobToKzgCommitment(t),
          a = _(this.#ot.computeBlobKzgProof(t, i));
        e.push({ data: _(t), commitment: _(i), proof: a }), r.push(wn(1, i));
      } else {
        const t = _(s.commitment);
        e.push({ data: _(s.data), commitment: t, proof: _(s.proof) }), r.push(wn(1, t));
      }
    }
    (this.#ct = e), (this.#at = r);
  }
  get kzg() {
    return this.#ot;
  }
  set kzg(t) {
    this.#ot =
      null == t
        ? null
        : (function (t) {
            return {
              blobToKzgCommitment: (e) => {
                if ("computeBlobProof" in t) {
                  if ("blobToKzgCommitment" in t && "function" == typeof t.blobToKzgCommitment)
                    return x(t.blobToKzgCommitment(_(e)));
                } else if ("blobToKzgCommitment" in t && "function" == typeof t.blobToKzgCommitment)
                  return x(t.blobToKzgCommitment(e));
                if ("blobToKZGCommitment" in t && "function" == typeof t.blobToKZGCommitment)
                  return x(t.blobToKZGCommitment(_(e)));
                E(!1, "unsupported KZG library", "kzg", t);
              },
              computeBlobKzgProof: (e, r) =>
                "computeBlobProof" in t && "function" == typeof t.computeBlobProof
                  ? x(t.computeBlobProof(_(e), _(r)))
                  : "computeBlobKzgProof" in t && "function" == typeof t.computeBlobKzgProof
                  ? t.computeBlobKzgProof(e, r)
                  : "computeBlobKZGProof" in t && "function" == typeof t.computeBlobKZGProof
                  ? x(t.computeBlobKZGProof(_(e), _(r)))
                  : void E(!1, "unsupported KZG library", "kzg", t),
            };
          })(t);
  }
  constructor() {
    (this.#J = null),
      (this.#W = null),
      (this.#Y = 0),
      (this.#Z = dn),
      (this.#X = null),
      (this.#Q = null),
      (this.#tt = null),
      (this.#_ = "0x"),
      (this.#et = dn),
      (this.#rt = dn),
      (this.#nt = null),
      (this.#st = null),
      (this.#it = null),
      (this.#at = null),
      (this.#ot = null),
      (this.#ct = null),
      (this.#lt = null);
  }
  get hash() {
    return null == this.signature ? null : Ie(this.#ut(!0, !1));
  }
  get unsignedHash() {
    return Ie(this.unsignedSerialized);
  }
  get from() {
    return null == this.signature ? null : hn(this.unsignedHash, this.signature);
  }
  get fromPublicKey() {
    return null == this.signature ? null : Er.recoverPublicKey(this.unsignedHash, this.signature);
  }
  isSigned() {
    return null != this.signature;
  }
  #ut(t, e) {
    k(
      !t || null != this.signature,
      "cannot serialize unsigned transaction; maybe you meant .unsignedSerialized",
      "UNSUPPORTED_OPERATION",
      { operation: ".serialized" }
    );
    const r = t ? this.signature : null;
    switch (this.inferType()) {
      case 0:
        return (function (t, e) {
          const r = [
            Rn(t.nonce, "nonce"),
            Rn(t.gasPrice || 0, "gasPrice"),
            Rn(t.gasLimit, "gasLimit"),
            t.to || "0x",
            Rn(t.value, "value"),
            t.data,
          ];
          let n = dn;
          if (t.chainId != dn)
            (n = q(t.chainId, "tx.chainId")),
              E(!e || null == e.networkV || e.legacyChainId === n, "tx.chainId/sig.v mismatch", "sig", e);
          else if (t.signature) {
            const e = t.signature.legacyChainId;
            null != e && (n = e);
          }
          if (!e) return n !== dn && (r.push(tt(n)), r.push("0x"), r.push("0x")), Yt(r);
          let s = BigInt(27 + e.yParity);
          return (
            n !== dn ? (s = kr.getChainIdV(n, e.v)) : BigInt(e.v) !== s && E(!1, "tx.chainId/sig.v mismatch", "sig", e),
            r.push(tt(s)),
            r.push(tt(e.r)),
            r.push(tt(e.s)),
            Yt(r)
          );
        })(this, r);
      case 1:
        return (function (t, e) {
          const r = [
            Rn(t.chainId, "chainId"),
            Rn(t.nonce, "nonce"),
            Rn(t.gasPrice || 0, "gasPrice"),
            Rn(t.gasLimit, "gasLimit"),
            t.to || "0x",
            Rn(t.value, "value"),
            t.data,
            Tn(t.accessList || []),
          ];
          return e && (r.push(Rn(e.yParity, "recoveryParam")), r.push(tt(e.r)), r.push(tt(e.s))), F(["0x01", Yt(r)]);
        })(this, r);
      case 2:
        return (function (t, e) {
          const r = [
            Rn(t.chainId, "chainId"),
            Rn(t.nonce, "nonce"),
            Rn(t.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
            Rn(t.maxFeePerGas || 0, "maxFeePerGas"),
            Rn(t.gasLimit, "gasLimit"),
            t.to || "0x",
            Rn(t.value, "value"),
            t.data,
            Tn(t.accessList || []),
          ];
          return e && (r.push(Rn(e.yParity, "yParity")), r.push(tt(e.r)), r.push(tt(e.s))), F(["0x02", Yt(r)]);
        })(this, r);
      case 3:
        return (function (t, e, r) {
          const n = [
            Rn(t.chainId, "chainId"),
            Rn(t.nonce, "nonce"),
            Rn(t.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
            Rn(t.maxFeePerGas || 0, "maxFeePerGas"),
            Rn(t.gasLimit, "gasLimit"),
            t.to || sr,
            Rn(t.value, "value"),
            t.data,
            Tn(t.accessList || []),
            Rn(t.maxFeePerBlobGas || 0, "maxFeePerBlobGas"),
            On(t.blobVersionedHashes || [], "blobVersionedHashes"),
          ];
          return e && (n.push(Rn(e.yParity, "yParity")), n.push(tt(e.r)), n.push(tt(e.s)), r)
            ? F(["0x03", Yt([n, r.map((t) => t.data), r.map((t) => t.commitment), r.map((t) => t.proof)])])
            : F(["0x03", Yt(n)]);
        })(this, r, e ? this.blobs : null);
      case 4:
        return (function (t, e) {
          const r = [
            Rn(t.chainId, "chainId"),
            Rn(t.nonce, "nonce"),
            Rn(t.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
            Rn(t.maxFeePerGas || 0, "maxFeePerGas"),
            Rn(t.gasLimit, "gasLimit"),
            t.to || "0x",
            Rn(t.value, "value"),
            t.data,
            Tn(t.accessList || []),
            ((n = t.authorizationList || []),
            n.map((t) => [
              Rn(t.chainId, "chainId"),
              t.address,
              Rn(t.nonce, "nonce"),
              Rn(t.signature.yParity, "yParity"),
              tt(t.signature.r),
              tt(t.signature.s),
            ])),
          ];
          var n;
          return e && (r.push(Rn(e.yParity, "yParity")), r.push(tt(e.r)), r.push(tt(e.s))), F(["0x04", Yt(r)]);
        })(this, r);
    }
    k(!1, "unsupported transaction type", "UNSUPPORTED_OPERATION", { operation: ".serialized" });
  }
  get serialized() {
    return this.#ut(!0, !0);
  }
  get unsignedSerialized() {
    return this.#ut(!1, !1);
  }
  inferType() {
    const t = this.inferTypes();
    return t.indexOf(2) >= 0 ? 2 : t.pop();
  }
  inferTypes() {
    const t = null != this.gasPrice,
      e = null != this.maxFeePerGas || null != this.maxPriorityFeePerGas,
      r = null != this.accessList,
      n = null != this.#it || this.#at;
    null != this.maxFeePerGas &&
      null != this.maxPriorityFeePerGas &&
      k(this.maxFeePerGas >= this.maxPriorityFeePerGas, "priorityFee cannot be more than maxFee", "BAD_DATA", {
        value: this,
      }),
      k(
        !e || (0 !== this.type && 1 !== this.type),
        "transaction type cannot have maxFeePerGas or maxPriorityFeePerGas",
        "BAD_DATA",
        { value: this }
      ),
      k(0 !== this.type || !r, "legacy transaction cannot have accessList", "BAD_DATA", { value: this });
    const s = [];
    return (
      null != this.type
        ? s.push(this.type)
        : this.authorizationList && this.authorizationList.length
        ? s.push(4)
        : e
        ? s.push(2)
        : t
        ? (s.push(1), r || s.push(0))
        : r
        ? (s.push(1), s.push(2))
        : ((n && this.to) || (s.push(0), s.push(1), s.push(2)), s.push(3)),
      s.sort(),
      s
    );
  }
  isLegacy() {
    return 0 === this.type;
  }
  isBerlin() {
    return 1 === this.type;
  }
  isLondon() {
    return 2 === this.type;
  }
  isCancun() {
    return 3 === this.type;
  }
  clone() {
    return In.from(this);
  }
  toJSON() {
    const t = (t) => (null == t ? null : t.toString());
    return {
      type: this.type,
      to: this.to,
      data: this.data,
      nonce: this.nonce,
      gasLimit: t(this.gasLimit),
      gasPrice: t(this.gasPrice),
      maxPriorityFeePerGas: t(this.maxPriorityFeePerGas),
      maxFeePerGas: t(this.maxFeePerGas),
      value: t(this.value),
      chainId: t(this.chainId),
      sig: this.signature ? this.signature.toJSON() : null,
      accessList: this.accessList,
    };
  }
  static from(t) {
    if (null == t) return new In();
    if ("string" == typeof t) {
      const e = x(t);
      if (e[0] >= 127)
        return In.from(
          (function (t) {
            const e = Ht(t);
            E(
              Array.isArray(e) && (9 === e.length || 6 === e.length),
              "invalid field count for legacy transaction",
              "data",
              t
            );
            const r = {
              type: 0,
              nonce: Pn(e[0], "nonce"),
              gasPrice: Nn(e[1], "gasPrice"),
              gasLimit: Nn(e[2], "gasLimit"),
              to: vn(e[3]),
              value: Nn(e[4], "value"),
              data: _(e[5]),
              chainId: dn,
            };
            if (6 === e.length) return r;
            const n = Nn(e[6], "v"),
              s = Nn(e[7], "r"),
              i = Nn(e[8], "s");
            if (s === dn && i === dn) r.chainId = n;
            else {
              let t = (n - mn) / fn;
              t < dn && (t = dn),
                (r.chainId = t),
                E(t !== dn || n === pn || n === gn, "non-canonical legacy v", "v", e[6]),
                (r.signature = kr.from({ r: G(e[7], 32), s: G(e[8], 32), v: n }));
            }
            return r;
          })(e)
        );
      switch (e[0]) {
        case 1:
          return In.from(
            (function (t) {
              const e = Ht(x(t).slice(1));
              E(
                Array.isArray(e) && (8 === e.length || 11 === e.length),
                "invalid field count for transaction type: 1",
                "data",
                _(t)
              );
              const r = {
                type: 1,
                chainId: Nn(e[0], "chainId"),
                nonce: Pn(e[1], "nonce"),
                gasPrice: Nn(e[2], "gasPrice"),
                gasLimit: Nn(e[3], "gasLimit"),
                to: vn(e[4]),
                value: Nn(e[5], "value"),
                data: _(e[6]),
                accessList: kn(e[7], "accessList"),
              };
              return 8 === e.length || xn(r, e.slice(8)), r;
            })(e)
          );
        case 2:
          return In.from(
            (function (t) {
              const e = Ht(x(t).slice(1));
              E(
                Array.isArray(e) && (9 === e.length || 12 === e.length),
                "invalid field count for transaction type: 2",
                "data",
                _(t)
              );
              const r = {
                type: 2,
                chainId: Nn(e[0], "chainId"),
                nonce: Pn(e[1], "nonce"),
                maxPriorityFeePerGas: Nn(e[2], "maxPriorityFeePerGas"),
                maxFeePerGas: Nn(e[3], "maxFeePerGas"),
                gasPrice: null,
                gasLimit: Nn(e[4], "gasLimit"),
                to: vn(e[5]),
                value: Nn(e[6], "value"),
                data: _(e[7]),
                accessList: kn(e[8], "accessList"),
              };
              return 9 === e.length || xn(r, e.slice(9)), r;
            })(e)
          );
        case 3:
          return In.from(
            (function (t) {
              let e = Ht(x(t).slice(1)),
                r = "3",
                n = null;
              if (4 === e.length && Array.isArray(e[0])) {
                r = "3 (network format)";
                const t = e[1],
                  s = e[2],
                  i = e[3];
                E(Array.isArray(t), "invalid network format: blobs not an array", "fields[1]", t),
                  E(Array.isArray(s), "invalid network format: commitments not an array", "fields[2]", s),
                  E(Array.isArray(i), "invalid network format: proofs not an array", "fields[3]", i),
                  E(t.length === s.length, "invalid network format: blobs/commitments length mismatch", "fields", e),
                  E(t.length === i.length, "invalid network format: blobs/proofs length mismatch", "fields", e),
                  (n = []);
                for (let r = 0; r < e[1].length; r++) n.push({ data: t[r], commitment: s[r], proof: i[r] });
                e = e[0];
              }
              E(
                Array.isArray(e) && (11 === e.length || 14 === e.length),
                `invalid field count for transaction type: ${r}`,
                "data",
                _(t)
              );
              const s = {
                type: 3,
                chainId: Nn(e[0], "chainId"),
                nonce: Pn(e[1], "nonce"),
                maxPriorityFeePerGas: Nn(e[2], "maxPriorityFeePerGas"),
                maxFeePerGas: Nn(e[3], "maxFeePerGas"),
                gasPrice: null,
                gasLimit: Nn(e[4], "gasLimit"),
                to: vn(e[5]),
                value: Nn(e[6], "value"),
                data: _(e[7]),
                accessList: kn(e[8], "accessList"),
                maxFeePerBlobGas: Nn(e[9], "maxFeePerBlobGas"),
                blobVersionedHashes: e[10],
              };
              n && (s.blobs = n),
                E(null != s.to, `invalid address for transaction type: ${r}`, "data", t),
                E(Array.isArray(s.blobVersionedHashes), "invalid blobVersionedHashes: must be an array", "data", t);
              for (let e = 0; e < s.blobVersionedHashes.length; e++)
                E(
                  A(s.blobVersionedHashes[e], 32),
                  `invalid blobVersionedHash at index ${e}: must be length 32`,
                  "data",
                  t
                );
              return 11 === e.length || xn(s, e.slice(11)), s;
            })(e)
          );
        case 4:
          return In.from(
            (function (t) {
              const e = Ht(x(t).slice(1));
              E(
                Array.isArray(e) && (10 === e.length || 13 === e.length),
                "invalid field count for transaction type: 4",
                "data",
                _(t)
              );
              const r = {
                type: 4,
                chainId: Nn(e[0], "chainId"),
                nonce: Pn(e[1], "nonce"),
                maxPriorityFeePerGas: Nn(e[2], "maxPriorityFeePerGas"),
                maxFeePerGas: Nn(e[3], "maxFeePerGas"),
                gasPrice: null,
                gasLimit: Nn(e[4], "gasLimit"),
                to: vn(e[5]),
                value: Nn(e[6], "value"),
                data: _(e[7]),
                accessList: kn(e[8], "accessList"),
                authorizationList: En(e[9], "authorizationList"),
              };
              return 10 === e.length || xn(r, e.slice(10)), r;
            })(e)
          );
      }
      k(!1, "unsupported transaction type", "UNSUPPORTED_OPERATION", { operation: "from" });
    }
    const e = new In();
    return (
      null != t.type && (e.type = t.type),
      null != t.to && (e.to = t.to),
      null != t.nonce && (e.nonce = t.nonce),
      null != t.gasLimit && (e.gasLimit = t.gasLimit),
      null != t.gasPrice && (e.gasPrice = t.gasPrice),
      null != t.maxPriorityFeePerGas && (e.maxPriorityFeePerGas = t.maxPriorityFeePerGas),
      null != t.maxFeePerGas && (e.maxFeePerGas = t.maxFeePerGas),
      null != t.maxFeePerBlobGas && (e.maxFeePerBlobGas = t.maxFeePerBlobGas),
      null != t.data && (e.data = t.data),
      null != t.value && (e.value = t.value),
      null != t.chainId && (e.chainId = t.chainId),
      null != t.signature && (e.signature = kr.from(t.signature)),
      null != t.accessList && (e.accessList = t.accessList),
      null != t.authorizationList && (e.authorizationList = t.authorizationList),
      null != t.blobVersionedHashes && (e.blobVersionedHashes = t.blobVersionedHashes),
      null != t.kzg && (e.kzg = t.kzg),
      null != t.blobs && (e.blobs = t.blobs),
      null != t.hash &&
        (E(e.isSigned(), "unsigned transaction cannot define '.hash'", "tx", t),
        E(e.hash === t.hash, "hash mismatch", "tx", t)),
      null != t.from &&
        (E(e.isSigned(), "unsigned transaction cannot define '.from'", "tx", t),
        E(e.from.toLowerCase() === (t.from || "").toLowerCase(), "from mismatch", "tx", t)),
      e
    );
  }
}
function An(t) {
  return (
    E("string" == typeof t.address, "invalid address for hashAuthorization", "auth.address", t),
    Ie(F(["0x05", Yt([null != t.chainId ? tt(t.chainId) : "0x", Ar(t.address), null != t.nonce ? tt(t.nonce) : "0x"])]))
  );
}
function Sn(t, e) {
  return hn(An(t), e);
}
function Cn(t) {
  return Ie(gt(t));
}
const _n = new Uint8Array(32);
function Fn(t) {
  return E(0 !== t.length, "invalid ENS name; empty component", "comp", t), t;
}
function Un(t) {
  const e = gt(Ln(t)),
    r = [];
  if (0 === t.length) return r;
  let n = 0;
  for (let t = 0; t < e.length; t++) {
    46 === e[t] && (r.push(Fn(e.slice(n, t))), (n = t + 1));
  }
  return E(n < e.length, "invalid ENS name; empty component", "name", t), r.push(Fn(e.slice(n))), r;
}
function Ln(t) {
  try {
    if (0 === t.length) throw new Error("empty label");
    return l(t);
  } catch (e) {
    E(!1, `invalid ENS name (${e.message})`, "name", t);
  }
}
function Bn(t) {
  try {
    return 0 !== Un(t).length;
  } catch (t) {}
  return !1;
}
function Dn(t) {
  E("string" == typeof t, "invalid ENS name; not a string", "name", t),
    E(t.length, "invalid ENS name (empty label)", "name", t);
  let e = _n;
  const r = Un(t);
  for (; r.length; ) e = Ie(F([e, Ie(r.pop())]));
  return _(e);
}
function Gn(t, e) {
  const r = null != e ? e : 63;
  return (
    E(r <= 255, "DNS encoded label cannot exceed 255", "length", r),
    _(
      F(
        Un(t).map((e) => {
          E(e.length <= r, `label ${JSON.stringify(t)} exceeds ${r} bytes`, "name", t);
          const n = new Uint8Array(e.length + 1);
          return n.set(e, 1), (n[0] = n.length - 1), n;
        })
      )
    ) + "00"
  );
}
function $n(t) {
  return "string" == typeof t && (t = gt(t)), Ie(F([gt(dr), gt(String(t.length)), t]));
}
function Mn(t, e) {
  return hn($n(t), e);
}
_n.fill(0);
const jn = new RegExp("^bytes([0-9]+)$"),
  zn = new RegExp("^(u?int)([0-9]*)$"),
  Vn = new RegExp("^(.*)\\[([0-9]*)\\]$");
function Kn(t, e, r) {
  switch (t) {
    case "address":
      return x(r ? G(e, 32) : Ar(e));
    case "string":
      return gt(e);
    case "bytes":
      return x(e);
    case "bool":
      return (e = e ? "0x01" : "0x00"), x(r ? G(e, 32) : e);
  }
  let n = t.match(zn);
  if (n) {
    let s = "int" === n[1],
      i = parseInt(n[2] || "256");
    return (
      E((!n[2] || n[2] === String(i)) && i % 8 == 0 && 0 !== i && i <= 256, "invalid number type", "type", t),
      r && (i = 256),
      s && (e = K(e, i)),
      x(G(tt(e), i / 8))
    );
  }
  if (((n = t.match(jn)), n)) {
    const s = parseInt(n[1]);
    return (
      E(String(s) === n[1] && 0 !== s && s <= 32, "invalid bytes type", "type", t),
      E(U(e) === s, `invalid value for ${t}`, "value", e),
      r ? x($(e, 32)) : e
    );
  }
  if (((n = t.match(Vn)), n && Array.isArray(e))) {
    const r = n[1];
    E(parseInt(n[2] || String(e.length)) === e.length, `invalid array length for ${t}`, "value", e);
    const s = [];
    return (
      e.forEach(function (t) {
        s.push(Kn(r, t, !0));
      }),
      x(F(s))
    );
  }
  E(!1, "invalid type", "type", t);
}
function Hn(t, e) {
  E(t.length === e.length, "wrong number of values; expected ${ types.length }", "values", e);
  const r = [];
  return (
    t.forEach(function (t, n) {
      r.push(Kn(t, e[n]));
    }),
    _(F(r))
  );
}
function qn(t, e) {
  return Ie(Hn(t, e));
}
function Jn(t, e) {
  return rr(Hn(t, e));
}
const Wn = new Uint8Array(32);
Wn.fill(0);
const Yn = BigInt(-1),
  Zn = BigInt(0),
  Xn = BigInt(1),
  Qn = BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff");
const ts = Q(Xn, 32),
  es = Q(Zn, 32),
  rs = { name: "string", version: "string", chainId: "uint256", verifyingContract: "address", salt: "bytes32" },
  ns = ["name", "version", "chainId", "verifyingContract", "salt"];
function ss(t) {
  return function (e) {
    return E("string" == typeof e, `invalid domain value for ${JSON.stringify(t)}`, `domain.${t}`, e), e;
  };
}
const is = {
  name: ss("name"),
  version: ss("version"),
  chainId: function (t) {
    const e = q(t, "domain.chainId");
    return E(e >= 0, "invalid chain ID", "domain.chainId", t), Number.isSafeInteger(e) ? Number(e) : et(e);
  },
  verifyingContract: function (t) {
    try {
      return Ar(t).toLowerCase();
    } catch (t) {}
    E(!1, 'invalid domain value "verifyingContract"', "domain.verifyingContract", t);
  },
  salt: function (t) {
    const e = x(t, "domain.salt");
    return E(32 === e.length, 'invalid domain value "salt"', "domain.salt", t), _(e);
  },
};
function as(t) {
  {
    const e = t.match(/^(u?)int(\d+)$/);
    if (e) {
      const r = "" === e[1],
        n = parseInt(e[2]);
      E(n % 8 == 0 && 0 !== n && n <= 256 && e[2] === String(n), "invalid numeric width", "type", t);
      const s = H(Qn, r ? n - 1 : n),
        i = r ? (s + Xn) * Yn : Zn;
      return function (e) {
        const n = q(e, "value");
        return E(n >= i && n <= s, `value out-of-bounds for ${t}`, "value", n), Q(r ? K(n, 256) : n, 32);
      };
    }
  }
  {
    const e = t.match(/^bytes(\d+)$/);
    if (e) {
      const r = parseInt(e[1]);
      return (
        E(0 !== r && r <= 32 && e[1] === String(r), "invalid bytes width", "type", t),
        function (e) {
          return (
            E(x(e).length === r, `invalid length for ${t}`, "value", e),
            (function (t) {
              const e = x(t),
                r = e.length % 32;
              return r ? F([e, Wn.slice(r)]) : _(e);
            })(e)
          );
        }
      );
    }
  }
  switch (t) {
    case "address":
      return function (t) {
        return G(Ar(t), 32);
      };
    case "bool":
      return function (t) {
        return t ? ts : es;
      };
    case "bytes":
      return function (t) {
        return Ie(t);
      };
    case "string":
      return function (t) {
        return Cn(t);
      };
  }
  return null;
}
function os(t, e) {
  return `${t}(${e.map(({ name: t, type: e }) => e + " " + t).join(",")})`;
}
function cs(t) {
  const e = t.match(/^([^\x5b]*)((\x5b\d*\x5d)*)(\x5b(\d*)\x5d)$/);
  return e
    ? { base: e[1], index: e[2] + e[4], array: { base: e[1], prefix: e[1] + e[2], count: e[5] ? parseInt(e[5]) : -1 } }
    : { base: t };
}
class ls {
  primaryType;
  #ht;
  get types() {
    return JSON.parse(this.#ht);
  }
  #dt;
  #ft;
  constructor(t) {
    (this.#dt = new Map()), (this.#ft = new Map());
    const e = new Map(),
      r = new Map(),
      n = new Map(),
      s = {};
    Object.keys(t).forEach((i) => {
      (s[i] = t[i].map(({ name: e, type: r }) => {
        let { base: n, index: s } = cs(r);
        return (
          "int" !== n || t.int || (n = "int256"),
          "uint" !== n || t.uint || (n = "uint256"),
          { name: e, type: n + (s || "") }
        );
      })),
        e.set(i, new Set()),
        r.set(i, []),
        n.set(i, new Set());
    }),
      (this.#ht = JSON.stringify(s));
    for (const n in s) {
      const i = new Set();
      for (const a of s[n]) {
        E(!i.has(a.name), `duplicate variable name ${JSON.stringify(a.name)} in ${JSON.stringify(n)}`, "types", t),
          i.add(a.name);
        const s = cs(a.type).base;
        E(s !== n, `circular type reference to ${JSON.stringify(s)}`, "types", t);
        as(s) || (E(r.has(s), `unknown type ${JSON.stringify(s)}`, "types", t), r.get(s).push(n), e.get(n).add(s));
      }
    }
    const i = Array.from(r.keys()).filter((t) => 0 === r.get(t).length);
    E(0 !== i.length, "missing primary type", "types", t),
      E(
        1 === i.length,
        `ambiguous primary types or unused types: ${i.map((t) => JSON.stringify(t)).join(", ")}`,
        "types",
        t
      ),
      m(this, { primaryType: i[0] }),
      (function s(i, a) {
        E(!a.has(i), `circular type reference to ${JSON.stringify(i)}`, "types", t), a.add(i);
        for (const t of e.get(i))
          if (r.has(t)) {
            s(t, a);
            for (const e of a) n.get(e).add(t);
          }
        a.delete(i);
      })(this.primaryType, new Set());
    for (const [t, e] of n) {
      const r = Array.from(e);
      r.sort(), this.#dt.set(t, os(t, s[t]) + r.map((t) => os(t, s[t])).join(""));
    }
  }
  getEncoder(t) {
    let e = this.#ft.get(t);
    return e || ((e = this.#pt(t)), this.#ft.set(t, e)), e;
  }
  #pt(t) {
    {
      const e = as(t);
      if (e) return e;
    }
    const e = cs(t).array;
    if (e) {
      const t = e.prefix,
        r = this.getEncoder(t);
      return (n) => {
        E(-1 === e.count || e.count === n.length, `array length mismatch; expected length ${e.count}`, "value", n);
        let s = n.map(r);
        return this.#dt.has(t) && (s = s.map(Ie)), Ie(F(s));
      };
    }
    const r = this.types[t];
    if (r) {
      const e = Cn(this.#dt.get(t));
      return (t) => {
        const n = r.map(({ name: e, type: r }) => {
          const n = this.getEncoder(r)(t[e]);
          return this.#dt.has(r) ? Ie(n) : n;
        });
        return n.unshift(e), F(n);
      };
    }
    E(!1, `unknown type: ${t}`, "type", t);
  }
  encodeType(t) {
    const e = this.#dt.get(t);
    return E(e, `unknown type: ${JSON.stringify(t)}`, "name", t), e;
  }
  encodeData(t, e) {
    return this.getEncoder(t)(e);
  }
  hashStruct(t, e) {
    return Ie(this.encodeData(t, e));
  }
  encode(t) {
    return this.encodeData(this.primaryType, t);
  }
  hash(t) {
    return this.hashStruct(this.primaryType, t);
  }
  _visit(t, e, r) {
    if (as(t)) return r(t, e);
    const n = cs(t).array;
    if (n)
      return (
        E(-1 === n.count || n.count === e.length, `array length mismatch; expected length ${n.count}`, "value", e),
        e.map((t) => this._visit(n.prefix, t, r))
      );
    const s = this.types[t];
    if (s) return s.reduce((t, { name: n, type: s }) => ((t[n] = this._visit(s, e[n], r)), t), {});
    E(!1, `unknown type: ${t}`, "type", t);
  }
  visit(t, e) {
    return this._visit(this.primaryType, t, e);
  }
  static from(t) {
    return new ls(t);
  }
  static getPrimaryType(t) {
    return ls.from(t).primaryType;
  }
  static hashStruct(t, e, r) {
    return ls.from(e).hashStruct(t, r);
  }
  static hashDomain(t) {
    const e = [];
    for (const r in t) {
      if (null == t[r]) continue;
      const n = rs[r];
      E(n, `invalid typed-data domain key: ${JSON.stringify(r)}`, "domain", t), e.push({ name: r, type: n });
    }
    return (
      e.sort((t, e) => ns.indexOf(t.name) - ns.indexOf(e.name)), ls.hashStruct("EIP712Domain", { EIP712Domain: e }, t)
    );
  }
  static encode(t, e, r) {
    return F(["0x1901", ls.hashDomain(t), ls.from(e).hash(r)]);
  }
  static hash(t, e, r) {
    return Ie(ls.encode(t, e, r));
  }
  static async resolveNames(t, e, r, n) {
    t = Object.assign({}, t);
    for (const e in t) null == t[e] && delete t[e];
    const s = {};
    t.verifyingContract && !A(t.verifyingContract, 20) && (s[t.verifyingContract] = "0x");
    const i = ls.from(e);
    i.visit(r, (t, e) => ("address" !== t || A(e, 20) || (s[e] = "0x"), e));
    for (const t in s) s[t] = await n(t);
    return (
      t.verifyingContract && s[t.verifyingContract] && (t.verifyingContract = s[t.verifyingContract]),
      { domain: t, value: (r = i.visit(r, (t, e) => ("address" === t && s[e] ? s[e] : e))) }
    );
  }
  static getPayload(t, e, r) {
    ls.hashDomain(t);
    const n = {},
      s = [];
    ns.forEach((e) => {
      const r = t[e];
      null != r && ((n[e] = is[e](r)), s.push({ name: e, type: rs[e] }));
    });
    const i = ls.from(e);
    e = i.types;
    const a = Object.assign({}, e);
    return (
      E(null == a.EIP712Domain, "types must not contain EIP712Domain type", "types.EIP712Domain", e),
      (a.EIP712Domain = s),
      i.encode(r),
      {
        types: a,
        domain: n,
        primaryType: i.primaryType,
        message: i.visit(r, (t, e) => {
          if (t.match(/^bytes(\d*)/)) return _(x(e));
          if (t.match(/^u?int/)) return q(e).toString();
          switch (t) {
            case "address":
              return e.toLowerCase();
            case "bool":
              return !!e;
            case "string":
              return E("string" == typeof e, "invalid string", "value", e), e;
          }
          E(!1, "unsupported type", "type", t);
        }),
      }
    );
  }
}
function us(t, e, r, n) {
  return hn(ls.hash(t, e, r), n);
}
function hs(t) {
  const e = new Set();
  return t.forEach((t) => e.add(t)), Object.freeze(e);
}
const ds = hs("external public payable override".split(" ")),
  fs = "constant external internal payable private public pure view override",
  ps = hs(fs.split(" ")),
  gs = "constructor error event fallback function receive struct",
  ms = hs(gs.split(" ")),
  ys = "calldata memory storage payable indexed",
  bs = hs(ys.split(" ")),
  ws = hs([gs, ys, "tuple returns", fs].join(" ").split(" ")),
  vs = { "(": "OPEN_PAREN", ")": "CLOSE_PAREN", "[": "OPEN_BRACKET", "]": "CLOSE_BRACKET", ",": "COMMA", "@": "AT" },
  ks = new RegExp("^(\\s*)"),
  Es = new RegExp("^([0-9]+)"),
  Ps = new RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)"),
  Ns = new RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)$"),
  Rs = new RegExp("^(address|bool|bytes([0-9]*)|string|u?int([0-9]*))$");
class Ts {
  #L;
  #gt;
  get offset() {
    return this.#L;
  }
  get length() {
    return this.#gt.length - this.#L;
  }
  constructor(t) {
    (this.#L = 0), (this.#gt = t.slice());
  }
  clone() {
    return new Ts(this.#gt);
  }
  reset() {
    this.#L = 0;
  }
  #mt(t = 0, e = 0) {
    return new Ts(
      this.#gt
        .slice(t, e)
        .map((e) =>
          Object.freeze(
            Object.assign({}, e, { match: e.match - t, linkBack: e.linkBack - t, linkNext: e.linkNext - t })
          )
        )
    );
  }
  popKeyword(t) {
    const e = this.peek();
    if ("KEYWORD" !== e.type || !t.has(e.text)) throw new Error(`expected keyword ${e.text}`);
    return this.pop().text;
  }
  popType(t) {
    if (this.peek().type !== t) {
      const e = this.peek();
      throw new Error(`expected ${t}; got ${e.type} ${JSON.stringify(e.text)}`);
    }
    return this.pop().text;
  }
  popParen() {
    const t = this.peek();
    if ("OPEN_PAREN" !== t.type) throw new Error("bad start");
    const e = this.#mt(this.#L + 1, t.match + 1);
    return (this.#L = t.match + 1), e;
  }
  popParams() {
    const t = this.peek();
    if ("OPEN_PAREN" !== t.type) throw new Error("bad start");
    const e = [];
    for (; this.#L < t.match - 1; ) {
      const t = this.peek().linkNext;
      e.push(this.#mt(this.#L + 1, t)), (this.#L = t);
    }
    return (this.#L = t.match + 1), e;
  }
  peek() {
    if (this.#L >= this.#gt.length) throw new Error("out-of-bounds");
    return this.#gt[this.#L];
  }
  peekKeyword(t) {
    const e = this.peekType("KEYWORD");
    return null != e && t.has(e) ? e : null;
  }
  peekType(t) {
    if (0 === this.length) return null;
    const e = this.peek();
    return e.type === t ? e.text : null;
  }
  pop() {
    const t = this.peek();
    return this.#L++, t;
  }
  toString() {
    const t = [];
    for (let e = this.#L; e < this.#gt.length; e++) {
      const r = this.#gt[e];
      t.push(`${r.type}:${r.text}`);
    }
    return `<TokenString ${t.join(" ")}>`;
  }
}
function Os(t) {
  const e = [],
    r = (e) => {
      const r = i < t.length ? JSON.stringify(t[i]) : "$EOI";
      throw new Error(`invalid token ${r} at ${i}: ${e}`);
    };
  let n = [],
    s = [],
    i = 0;
  for (; i < t.length; ) {
    let a = t.substring(i),
      o = a.match(ks);
    o && ((i += o[1].length), (a = t.substring(i)));
    const c = { depth: n.length, linkBack: -1, linkNext: -1, match: -1, type: "", text: "", offset: i, value: -1 };
    e.push(c);
    let l = vs[a[0]] || "";
    if (l) {
      if (((c.type = l), (c.text = a[0]), i++, "OPEN_PAREN" === l)) n.push(e.length - 1), s.push(e.length - 1);
      else if ("CLOSE_PAREN" == l)
        0 === n.length && r("no matching open bracket"),
          (c.match = n.pop()),
          (e[c.match].match = e.length - 1),
          c.depth--,
          (c.linkBack = s.pop()),
          (e[c.linkBack].linkNext = e.length - 1);
      else if ("COMMA" === l) (c.linkBack = s.pop()), (e[c.linkBack].linkNext = e.length - 1), s.push(e.length - 1);
      else if ("OPEN_BRACKET" === l) c.type = "BRACKET";
      else if ("CLOSE_BRACKET" === l) {
        let t = e.pop().text;
        if (e.length > 0 && "NUMBER" === e[e.length - 1].type) {
          const r = e.pop().text;
          (t = r + t), (e[e.length - 1].value = Z(r));
        }
        if (0 === e.length || "BRACKET" !== e[e.length - 1].type) throw new Error("missing opening bracket");
        e[e.length - 1].text += t;
      }
    } else if (((o = a.match(Ps)), o)) {
      if (((c.text = o[1]), (i += c.text.length), ws.has(c.text))) {
        c.type = "KEYWORD";
        continue;
      }
      if (c.text.match(Rs)) {
        c.type = "TYPE";
        continue;
      }
      c.type = "ID";
    } else {
      if (((o = a.match(Es)), !o)) throw new Error(`unexpected token ${JSON.stringify(a[0])} at position ${i}`);
      (c.text = o[1]), (c.type = "NUMBER"), (i += c.text.length);
    }
  }
  return new Ts(e.map((t) => Object.freeze(t)));
}
function xs(t, e) {
  let r = [];
  for (const n in e.keys()) t.has(n) && r.push(n);
  if (r.length > 1) throw new Error(`conflicting types: ${r.join(", ")}`);
}
function Is(t, e) {
  if (e.peekKeyword(ms)) {
    const r = e.pop().text;
    if (r !== t) throw new Error(`expected ${t}, got ${r}`);
  }
  return e.popType("ID");
}
function As(t, e) {
  const r = new Set();
  for (;;) {
    const n = t.peekType("KEYWORD");
    if (null == n || (e && !e.has(n))) break;
    if ((t.pop(), r.has(n))) throw new Error(`duplicate keywords: ${JSON.stringify(n)}`);
    r.add(n);
  }
  return Object.freeze(r);
}
function Ss(t) {
  let e = As(t, ps);
  return (
    xs(e, hs("constant payable nonpayable".split(" "))),
    xs(e, hs("pure view payable nonpayable".split(" "))),
    e.has("view")
      ? "view"
      : e.has("pure")
      ? "pure"
      : e.has("payable")
      ? "payable"
      : e.has("nonpayable")
      ? "nonpayable"
      : e.has("constant")
      ? "view"
      : "nonpayable"
  );
}
function Cs(t, e) {
  return t.popParams().map((t) => Hs.from(t, e));
}
function _s(t) {
  if (t.peekType("AT")) {
    if ((t.pop(), t.peekType("NUMBER"))) return q(t.pop().text);
    throw new Error("invalid gas");
  }
  return null;
}
function Fs(t) {
  if (t.length) throw new Error(`unexpected tokens at offset ${t.offset}: ${t.toString()}`);
}
const Us = new RegExp(/^(.*)\[([0-9]*)\]$/);
function Ls(t) {
  const e = t.match(Rs);
  if ((E(e, "invalid type", "type", t), "uint" === t)) return "uint256";
  if ("int" === t) return "int256";
  if (e[2]) {
    const r = parseInt(e[2]);
    E(0 !== r && r <= 32, "invalid bytes length", "type", t);
  } else if (e[3]) {
    const r = parseInt(e[3]);
    E(0 !== r && r <= 256 && r % 8 == 0, "invalid numeric width", "type", t);
  }
  return t;
}
const Bs = {},
  Ds = Symbol.for("_ethers_internal"),
  Gs = "_ParamTypeInternal",
  $s = "_ErrorInternal",
  Ms = "_EventInternal",
  js = "_ConstructorInternal",
  zs = "_FallbackInternal",
  Vs = "_FunctionInternal",
  Ks = "_StructInternal";
class Hs {
  name;
  type;
  baseType;
  indexed;
  components;
  arrayLength;
  arrayChildren;
  constructor(t, e, r, n, s, i, a, o) {
    if (
      (T(t, Bs, "ParamType"),
      Object.defineProperty(this, Ds, { value: Gs }),
      i && (i = Object.freeze(i.slice())),
      "array" === n)
    ) {
      if (null == a || null == o) throw new Error("");
    } else if (null != a || null != o) throw new Error("");
    if ("tuple" === n) {
      if (null == i) throw new Error("");
    } else if (null != i) throw new Error("");
    m(this, { name: e, type: r, baseType: n, indexed: s, components: i, arrayLength: a, arrayChildren: o });
  }
  format(t) {
    if ((null == t && (t = "sighash"), "json" === t)) {
      const e = this.name || "";
      if (this.isArray()) {
        const t = JSON.parse(this.arrayChildren.format("json"));
        return (t.name = e), (t.type += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`), JSON.stringify(t);
      }
      const r = { type: "tuple" === this.baseType ? "tuple" : this.type, name: e };
      return (
        "boolean" == typeof this.indexed && (r.indexed = this.indexed),
        this.isTuple() && (r.components = this.components.map((e) => JSON.parse(e.format(t)))),
        JSON.stringify(r)
      );
    }
    let e = "";
    return (
      this.isArray()
        ? ((e += this.arrayChildren.format(t)), (e += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`))
        : this.isTuple()
        ? (e += "(" + this.components.map((e) => e.format(t)).join("full" === t ? ", " : ",") + ")")
        : (e += this.type),
      "sighash" !== t &&
        (!0 === this.indexed && (e += " indexed"), "full" === t && this.name && (e += " " + this.name)),
      e
    );
  }
  isArray() {
    return "array" === this.baseType;
  }
  isTuple() {
    return "tuple" === this.baseType;
  }
  isIndexable() {
    return null != this.indexed;
  }
  walk(t, e) {
    if (this.isArray()) {
      if (!Array.isArray(t)) throw new Error("invalid array value");
      if (-1 !== this.arrayLength && t.length !== this.arrayLength) throw new Error("array is wrong length");
      const r = this;
      return t.map((t) => r.arrayChildren.walk(t, e));
    }
    if (this.isTuple()) {
      if (!Array.isArray(t)) throw new Error("invalid tuple value");
      if (t.length !== this.components.length) throw new Error("array is wrong length");
      const r = this;
      return t.map((t, n) => r.components[n].walk(t, e));
    }
    return e(this.type, t);
  }
  #yt(t, e, r, n) {
    if (this.isArray()) {
      if (!Array.isArray(e)) throw new Error("invalid array value");
      if (-1 !== this.arrayLength && e.length !== this.arrayLength) throw new Error("array is wrong length");
      const s = this.arrayChildren,
        i = e.slice();
      return (
        i.forEach((e, n) => {
          s.#yt(t, e, r, (t) => {
            i[n] = t;
          });
        }),
        void n(i)
      );
    }
    if (this.isTuple()) {
      const s = this.components;
      let i;
      if (Array.isArray(e)) i = e.slice();
      else {
        if (null == e || "object" != typeof e) throw new Error("invalid tuple value");
        i = s.map((t) => {
          if (!t.name) throw new Error("cannot use object value with unnamed components");
          if (!(t.name in e)) throw new Error(`missing value for component ${t.name}`);
          return e[t.name];
        });
      }
      if (i.length !== this.components.length) throw new Error("array is wrong length");
      return (
        i.forEach((e, n) => {
          s[n].#yt(t, e, r, (t) => {
            i[n] = t;
          });
        }),
        void n(i)
      );
    }
    const s = r(this.type, e);
    s.then
      ? t.push(
          (async function () {
            n(await s);
          })()
        )
      : n(s);
  }
  async walkAsync(t, e) {
    const r = [],
      n = [t];
    return (
      this.#yt(r, t, e, (t) => {
        n[0] = t;
      }),
      r.length && (await Promise.all(r)),
      n[0]
    );
  }
  static from(t, e) {
    if (Hs.isParamType(t)) return t;
    if ("string" == typeof t)
      try {
        return Hs.from(Os(t), e);
      } catch (e) {
        E(!1, "invalid param type", "obj", t);
      }
    else if (t instanceof Ts) {
      let r = "",
        n = "",
        s = null;
      As(t, hs(["tuple"])).has("tuple") || t.peekType("OPEN_PAREN")
        ? ((n = "tuple"),
          (s = t.popParams().map((t) => Hs.from(t))),
          (r = `tuple(${s.map((t) => t.format()).join(",")})`))
        : ((r = Ls(t.popType("TYPE"))), (n = r));
      let i = null,
        a = null;
      for (; t.length && t.peekType("BRACKET"); ) {
        const e = t.pop();
        (i = new Hs(Bs, "", r, n, null, s, a, i)), (a = e.value), (r += e.text), (n = "array"), (s = null);
      }
      let o = null;
      if (As(t, bs).has("indexed")) {
        if (!e) throw new Error("");
        o = !0;
      }
      const c = t.peekType("ID") ? t.pop().text : "";
      if (t.length) throw new Error("leftover tokens");
      return new Hs(Bs, c, r, n, o, s, a, i);
    }
    const r = t.name;
    E(!r || ("string" == typeof r && r.match(Ns)), "invalid name", "obj.name", r);
    let n = t.indexed;
    null != n && (E(e, "parameter cannot be indexed", "obj.indexed", t.indexed), (n = !!n));
    let s = t.type,
      i = s.match(Us);
    if (i) {
      const e = parseInt(i[2] || "-1"),
        a = Hs.from({ type: i[1], components: t.components });
      return new Hs(Bs, r || "", s, "array", n, null, e, a);
    }
    if ("tuple" === s || s.startsWith("tuple(") || s.startsWith("(")) {
      const e = null != t.components ? t.components.map((t) => Hs.from(t)) : null;
      return new Hs(Bs, r || "", s, "tuple", n, e, null, null);
    }
    return (s = Ls(t.type)), new Hs(Bs, r || "", s, s, n, null, null, null);
  }
  static isParamType(t) {
    return t && t[Ds] === Gs;
  }
}
class qs {
  type;
  inputs;
  constructor(t, e, r) {
    T(t, Bs, "Fragment"), m(this, { type: e, inputs: (r = Object.freeze(r.slice())) });
  }
  static from(t) {
    if ("string" == typeof t) {
      try {
        qs.from(JSON.parse(t));
      } catch (t) {}
      return qs.from(Os(t));
    }
    if (t instanceof Ts) {
      switch (t.peekKeyword(ms)) {
        case "constructor":
          return Xs.from(t);
        case "error":
          return Ys.from(t);
        case "event":
          return Zs.from(t);
        case "fallback":
        case "receive":
          return Qs.from(t);
        case "function":
          return ti.from(t);
        case "struct":
          return ei.from(t);
      }
    } else if ("object" == typeof t) {
      switch (t.type) {
        case "constructor":
          return Xs.from(t);
        case "error":
          return Ys.from(t);
        case "event":
          return Zs.from(t);
        case "fallback":
        case "receive":
          return Qs.from(t);
        case "function":
          return ti.from(t);
        case "struct":
          return ei.from(t);
      }
      k(!1, `unsupported type: ${t.type}`, "UNSUPPORTED_OPERATION", { operation: "Fragment.from" });
    }
    E(!1, "unsupported frgament object", "obj", t);
  }
  static isConstructor(t) {
    return Xs.isFragment(t);
  }
  static isError(t) {
    return Ys.isFragment(t);
  }
  static isEvent(t) {
    return Zs.isFragment(t);
  }
  static isFunction(t) {
    return ti.isFragment(t);
  }
  static isStruct(t) {
    return ei.isFragment(t);
  }
}
class Js extends qs {
  name;
  constructor(t, e, r, n) {
    super(t, e, n),
      E("string" == typeof r && r.match(Ns), "invalid identifier", "name", r),
      (n = Object.freeze(n.slice())),
      m(this, { name: r });
  }
}
function Ws(t, e) {
  return "(" + e.map((e) => e.format(t)).join("full" === t ? ", " : ",") + ")";
}
class Ys extends Js {
  constructor(t, e, r) {
    super(t, "error", e, r), Object.defineProperty(this, Ds, { value: $s });
  }
  get selector() {
    return Cn(this.format("sighash")).substring(0, 10);
  }
  format(t) {
    if ((null == t && (t = "sighash"), "json" === t))
      return JSON.stringify({
        type: "error",
        name: this.name,
        inputs: this.inputs.map((e) => JSON.parse(e.format(t))),
      });
    const e = [];
    return "sighash" !== t && e.push("error"), e.push(this.name + Ws(t, this.inputs)), e.join(" ");
  }
  static from(t) {
    if (Ys.isFragment(t)) return t;
    if ("string" == typeof t) return Ys.from(Os(t));
    if (t instanceof Ts) {
      const e = Is("error", t),
        r = Cs(t);
      return Fs(t), new Ys(Bs, e, r);
    }
    return new Ys(Bs, t.name, t.inputs ? t.inputs.map(Hs.from) : []);
  }
  static isFragment(t) {
    return t && t[Ds] === $s;
  }
}
class Zs extends Js {
  anonymous;
  constructor(t, e, r, n) {
    super(t, "event", e, r), Object.defineProperty(this, Ds, { value: Ms }), m(this, { anonymous: n });
  }
  get topicHash() {
    return Cn(this.format("sighash"));
  }
  format(t) {
    if ((null == t && (t = "sighash"), "json" === t))
      return JSON.stringify({
        type: "event",
        anonymous: this.anonymous,
        name: this.name,
        inputs: this.inputs.map((e) => JSON.parse(e.format(t))),
      });
    const e = [];
    return (
      "sighash" !== t && e.push("event"),
      e.push(this.name + Ws(t, this.inputs)),
      "sighash" !== t && this.anonymous && e.push("anonymous"),
      e.join(" ")
    );
  }
  static getTopicHash(t, e) {
    e = (e || []).map((t) => Hs.from(t));
    return new Zs(Bs, t, e, !1).topicHash;
  }
  static from(t) {
    if (Zs.isFragment(t)) return t;
    if ("string" == typeof t)
      try {
        return Zs.from(Os(t));
      } catch (e) {
        E(!1, "invalid event fragment", "obj", t);
      }
    else if (t instanceof Ts) {
      const e = Is("event", t),
        r = Cs(t, !0),
        n = !!As(t, hs(["anonymous"])).has("anonymous");
      return Fs(t), new Zs(Bs, e, r, n);
    }
    return new Zs(Bs, t.name, t.inputs ? t.inputs.map((t) => Hs.from(t, !0)) : [], !!t.anonymous);
  }
  static isFragment(t) {
    return t && t[Ds] === Ms;
  }
}
class Xs extends qs {
  payable;
  gas;
  constructor(t, e, r, n, s) {
    super(t, e, r), Object.defineProperty(this, Ds, { value: js }), m(this, { payable: n, gas: s });
  }
  format(t) {
    if (
      (k(null != t && "sighash" !== t, "cannot format a constructor for sighash", "UNSUPPORTED_OPERATION", {
        operation: "format(sighash)",
      }),
      "json" === t)
    )
      return JSON.stringify({
        type: "constructor",
        stateMutability: this.payable ? "payable" : "undefined",
        payable: this.payable,
        gas: null != this.gas ? this.gas : void 0,
        inputs: this.inputs.map((e) => JSON.parse(e.format(t))),
      });
    const e = [`constructor${Ws(t, this.inputs)}`];
    return this.payable && e.push("payable"), null != this.gas && e.push(`@${this.gas.toString()}`), e.join(" ");
  }
  static from(t) {
    if (Xs.isFragment(t)) return t;
    if ("string" == typeof t)
      try {
        return Xs.from(Os(t));
      } catch (e) {
        E(!1, "invalid constuctor fragment", "obj", t);
      }
    else if (t instanceof Ts) {
      As(t, hs(["constructor"]));
      const e = Cs(t),
        r = !!As(t, ds).has("payable"),
        n = _s(t);
      return Fs(t), new Xs(Bs, "constructor", e, r, n);
    }
    return new Xs(Bs, "constructor", t.inputs ? t.inputs.map(Hs.from) : [], !!t.payable, null != t.gas ? t.gas : null);
  }
  static isFragment(t) {
    return t && t[Ds] === js;
  }
}
class Qs extends qs {
  payable;
  constructor(t, e, r) {
    super(t, "fallback", e), Object.defineProperty(this, Ds, { value: zs }), m(this, { payable: r });
  }
  format(t) {
    const e = 0 === this.inputs.length ? "receive" : "fallback";
    if ("json" === t) {
      const t = this.payable ? "payable" : "nonpayable";
      return JSON.stringify({ type: e, stateMutability: t });
    }
    return `${e}()${this.payable ? " payable" : ""}`;
  }
  static from(t) {
    if (Qs.isFragment(t)) return t;
    if ("string" == typeof t)
      try {
        return Qs.from(Os(t));
      } catch (e) {
        E(!1, "invalid fallback fragment", "obj", t);
      }
    else if (t instanceof Ts) {
      const e = t.toString();
      E(t.peekKeyword(hs(["fallback", "receive"])), "type must be fallback or receive", "obj", e);
      if ("receive" === t.popKeyword(hs(["fallback", "receive"]))) {
        const e = Cs(t);
        return (
          E(0 === e.length, "receive cannot have arguments", "obj.inputs", e),
          As(t, hs(["payable"])),
          Fs(t),
          new Qs(Bs, [], !0)
        );
      }
      let r = Cs(t);
      r.length
        ? E(
            1 === r.length && "bytes" === r[0].type,
            "invalid fallback inputs",
            "obj.inputs",
            r.map((t) => t.format("minimal")).join(", ")
          )
        : (r = [Hs.from("bytes")]);
      const n = Ss(t);
      if (
        (E("nonpayable" === n || "payable" === n, "fallback cannot be constants", "obj.stateMutability", n),
        As(t, hs(["returns"])).has("returns"))
      ) {
        const e = Cs(t);
        E(
          1 === e.length && "bytes" === e[0].type,
          "invalid fallback outputs",
          "obj.outputs",
          e.map((t) => t.format("minimal")).join(", ")
        );
      }
      return Fs(t), new Qs(Bs, r, "payable" === n);
    }
    if ("receive" === t.type) return new Qs(Bs, [], !0);
    if ("fallback" === t.type) {
      const e = [Hs.from("bytes")],
        r = "payable" === t.stateMutability;
      return new Qs(Bs, e, r);
    }
    E(!1, "invalid fallback description", "obj", t);
  }
  static isFragment(t) {
    return t && t[Ds] === zs;
  }
}
class ti extends Js {
  constant;
  outputs;
  stateMutability;
  payable;
  gas;
  constructor(t, e, r, n, s, i) {
    super(t, "function", e, n), Object.defineProperty(this, Ds, { value: Vs });
    m(this, {
      constant: "view" === r || "pure" === r,
      gas: i,
      outputs: (s = Object.freeze(s.slice())),
      payable: "payable" === r,
      stateMutability: r,
    });
  }
  get selector() {
    return Cn(this.format("sighash")).substring(0, 10);
  }
  format(t) {
    if ((null == t && (t = "sighash"), "json" === t))
      return JSON.stringify({
        type: "function",
        name: this.name,
        constant: this.constant,
        stateMutability: "nonpayable" !== this.stateMutability ? this.stateMutability : void 0,
        payable: this.payable,
        gas: null != this.gas ? this.gas : void 0,
        inputs: this.inputs.map((e) => JSON.parse(e.format(t))),
        outputs: this.outputs.map((e) => JSON.parse(e.format(t))),
      });
    const e = [];
    return (
      "sighash" !== t && e.push("function"),
      e.push(this.name + Ws(t, this.inputs)),
      "sighash" !== t &&
        ("nonpayable" !== this.stateMutability && e.push(this.stateMutability),
        this.outputs && this.outputs.length && (e.push("returns"), e.push(Ws(t, this.outputs))),
        null != this.gas && e.push(`@${this.gas.toString()}`)),
      e.join(" ")
    );
  }
  static getSelector(t, e) {
    e = (e || []).map((t) => Hs.from(t));
    return new ti(Bs, t, "view", e, [], null).selector;
  }
  static from(t) {
    if (ti.isFragment(t)) return t;
    if ("string" == typeof t)
      try {
        return ti.from(Os(t));
      } catch (e) {
        E(!1, "invalid function fragment", "obj", t);
      }
    else if (t instanceof Ts) {
      const e = Is("function", t),
        r = Cs(t),
        n = Ss(t);
      let s = [];
      As(t, hs(["returns"])).has("returns") && (s = Cs(t));
      const i = _s(t);
      return Fs(t), new ti(Bs, e, n, r, s, i);
    }
    let e = t.stateMutability;
    return (
      null == e &&
        ((e = "payable"),
        "boolean" == typeof t.constant
          ? ((e = "view"),
            t.constant || ((e = "payable"), "boolean" != typeof t.payable || t.payable || (e = "nonpayable")))
          : "boolean" != typeof t.payable || t.payable || (e = "nonpayable")),
      new ti(
        Bs,
        t.name,
        e,
        t.inputs ? t.inputs.map(Hs.from) : [],
        t.outputs ? t.outputs.map(Hs.from) : [],
        null != t.gas ? t.gas : null
      )
    );
  }
  static isFragment(t) {
    return t && t[Ds] === Vs;
  }
}
class ei extends Js {
  constructor(t, e, r) {
    super(t, "struct", e, r), Object.defineProperty(this, Ds, { value: Ks });
  }
  format() {
    throw new Error("@TODO");
  }
  static from(t) {
    if ("string" == typeof t)
      try {
        return ei.from(Os(t));
      } catch (e) {
        E(!1, "invalid struct fragment", "obj", t);
      }
    else if (t instanceof Ts) {
      const e = Is("struct", t),
        r = Cs(t);
      return Fs(t), new ei(Bs, e, r);
    }
    return new ei(Bs, t.name, t.inputs ? t.inputs.map(Hs.from) : []);
  }
  static isFragment(t) {
    return t && t[Ds] === Ks;
  }
}
const ri = new Map();
ri.set(0, "GENERIC_PANIC"),
  ri.set(1, "ASSERT_FALSE"),
  ri.set(17, "OVERFLOW"),
  ri.set(18, "DIVIDE_BY_ZERO"),
  ri.set(33, "ENUM_RANGE_ERROR"),
  ri.set(34, "BAD_STORAGE_DATA"),
  ri.set(49, "STACK_UNDERFLOW"),
  ri.set(50, "ARRAY_RANGE_ERROR"),
  ri.set(65, "OUT_OF_MEMORY"),
  ri.set(81, "UNINITIALIZED_FUNCTION_CALL");
const ni = new RegExp(/^bytes([0-9]*)$/),
  si = new RegExp(/^(u?int)([0-9]*)$/);
let ii = null,
  ai = 1024;
class oi {
  #bt(t) {
    if (t.isArray()) return new qr(this.#bt(t.arrayChildren), t.arrayLength, t.name);
    if (t.isTuple())
      return new an(
        t.components.map((t) => this.#bt(t)),
        t.name
      );
    switch (t.baseType) {
      case "address":
        return new zr(t.name);
      case "bool":
        return new Jr(t.name);
      case "string":
        return new sn(t.name);
      case "bytes":
        return new Yr(t.name);
      case "":
        return new Qr(t.name);
    }
    let e = t.type.match(si);
    if (e) {
      let r = parseInt(e[2] || "256");
      return (
        E(0 !== r && r <= 256 && r % 8 == 0, "invalid " + e[1] + " bit length", "param", t),
        new nn(r / 8, "int" === e[1], t.name)
      );
    }
    if (((e = t.type.match(ni)), e)) {
      let r = parseInt(e[1]);
      return E(0 !== r && r <= 32, "invalid bytes length", "param", t), new Zr(r, t.name);
    }
    E(!1, "invalid type", "type", t.type);
  }
  getDefaultValue(t) {
    const e = t.map((t) => this.#bt(Hs.from(t)));
    return new an(e, "_").defaultValue();
  }
  encode(t, e) {
    P(e.length, t.length, "types/values length mismatch");
    const r = t.map((t) => this.#bt(Hs.from(t))),
      n = new an(r, "_"),
      s = new me();
    return n.encode(s, e), s.data;
  }
  decode(t, e, r) {
    const n = t.map((t) => this.#bt(Hs.from(t)));
    return new an(n, "_").decode(new ye(e, r, ai));
  }
  static _setDefaultMaxInflation(t) {
    E("number" == typeof t && Number.isInteger(t), "invalid defaultMaxInflation factor", "value", t), (ai = t);
  }
  static defaultAbiCoder() {
    return null == ii && (ii = new oi()), ii;
  }
  static getBuiltinCallException(t, e, r) {
    return (function (t, e, r, n) {
      let s = "missing revert data",
        i = null,
        a = null;
      if (r) {
        s = "execution reverted";
        const t = x(r);
        if (((r = _(r)), 0 === t.length))
          (s += " (no data present; likely require(false) occurred"), (i = "require(false)");
        else if (t.length % 32 != 4) s += " (could not decode reason; invalid data length)";
        else if ("0x08c379a0" === _(t.slice(0, 4)))
          try {
            (i = n.decode(["string"], t.slice(4))[0]),
              (a = { signature: "Error(string)", name: "Error", args: [i] }),
              (s += `: ${JSON.stringify(i)}`);
          } catch (t) {
            s += " (could not decode reason; invalid string data)";
          }
        else if ("0x4e487b71" === _(t.slice(0, 4)))
          try {
            const e = Number(n.decode(["uint256"], t.slice(4))[0]);
            (a = { signature: "Panic(uint256)", name: "Panic", args: [e] }),
              (i = `Panic due to ${ri.get(e) || "UNKNOWN"}(${e})`),
              (s += `: ${i}`);
          } catch (t) {
            s += " (could not decode panic code)";
          }
        else s += " (unknown custom error)";
      }
      const o = { to: e.to ? Ar(e.to) : null, data: e.data || "0x" };
      return (
        e.from && (o.from = Ar(e.from)),
        v(s, "CALL_EXCEPTION", { action: t, data: r, reason: i, transaction: o, invocation: null, revert: a })
      );
    })(t, e, r, oi.defaultAbiCoder());
  }
}
function ci(t) {
  const e = gt(t);
  if (e.length > 31) throw new Error("bytes32 string must be less than 32 bytes");
  return $(e, 32);
}
function li(t) {
  const e = x(t, "bytes");
  if (32 !== e.length) throw new Error("invalid bytes32 - not 32 bytes long");
  if (0 !== e[31]) throw new Error("invalid bytes32 string - no null terminator");
  let r = 31;
  for (; 0 === e[r - 1]; ) r--;
  return mt(e.slice(0, r));
}
class ui {
  fragment;
  name;
  signature;
  topic;
  args;
  constructor(t, e, r) {
    const n = t.name,
      s = t.format();
    m(this, { fragment: t, name: n, signature: s, topic: e, args: r });
  }
}
class hi {
  fragment;
  name;
  args;
  signature;
  selector;
  value;
  constructor(t, e, r, n) {
    const s = t.name,
      i = t.format();
    m(this, { fragment: t, name: s, args: r, signature: i, selector: e, value: n });
  }
}
class di {
  fragment;
  name;
  args;
  signature;
  selector;
  constructor(t, e, r) {
    const n = t.name,
      s = t.format();
    m(this, { fragment: t, name: n, args: r, signature: s, selector: e });
  }
}
class fi {
  hash;
  _isIndexed;
  static isIndexed(t) {
    return !(!t || !t._isIndexed);
  }
  constructor(t) {
    m(this, { hash: t, _isIndexed: !0 });
  }
}
const pi = {
    0: "generic panic",
    1: "assert(false)",
    17: "arithmetic overflow",
    18: "division or modulo by zero",
    33: "enum overflow",
    34: "invalid encoded storage byte array accessed",
    49: "out-of-bounds array access; popping on an empty array",
    50: "out-of-bounds access of an array or bytesN",
    65: "out of memory",
    81: "uninitialized function",
  },
  gi = {
    "0x08c379a0": {
      signature: "Error(string)",
      name: "Error",
      inputs: ["string"],
      reason: (t) => `reverted with reason string ${JSON.stringify(t)}`,
    },
    "0x4e487b71": {
      signature: "Panic(uint256)",
      name: "Panic",
      inputs: ["uint256"],
      reason: (t) => {
        let e = "unknown panic code";
        return (
          t >= 0 && t <= 255 && pi[t.toString()] && (e = pi[t.toString()]),
          `reverted with panic code 0x${t.toString(16)} (${e})`
        );
      },
    },
  };
class mi {
  fragments;
  deploy;
  fallback;
  receive;
  #wt;
  #vt;
  #kt;
  #Et;
  constructor(t) {
    let e = [];
    (e = "string" == typeof t ? JSON.parse(t) : t),
      (this.#kt = new Map()),
      (this.#wt = new Map()),
      (this.#vt = new Map());
    const r = [];
    for (const t of e)
      try {
        r.push(qs.from(t));
      } catch (e) {
        console.log(`[Warning] Invalid Fragment ${JSON.stringify(t)}:`, e.message);
      }
    m(this, { fragments: Object.freeze(r) });
    let n = null,
      s = !1;
    (this.#Et = this.getAbiCoder()),
      this.fragments.forEach((t, e) => {
        let r;
        switch (t.type) {
          case "constructor":
            return this.deploy ? void console.log("duplicate definition - constructor") : void m(this, { deploy: t });
          case "fallback":
            return void (0 === t.inputs.length
              ? (s = !0)
              : (E(!n || t.payable !== n.payable, "conflicting fallback fragments", `fragments[${e}]`, t),
                (n = t),
                (s = n.payable)));
          case "function":
            r = this.#kt;
            break;
          case "event":
            r = this.#vt;
            break;
          case "error":
            r = this.#wt;
            break;
          default:
            return;
        }
        const i = t.format();
        r.has(i) || r.set(i, t);
      }),
      this.deploy || m(this, { deploy: Xs.from("constructor()") }),
      m(this, { fallback: n, receive: s });
  }
  format(t) {
    const e = t ? "minimal" : "full";
    return this.fragments.map((t) => t.format(e));
  }
  formatJson() {
    const t = this.fragments.map((t) => t.format("json"));
    return JSON.stringify(t.map((t) => JSON.parse(t)));
  }
  getAbiCoder() {
    return oi.defaultAbiCoder();
  }
  #Pt(t, e, r) {
    if (A(t)) {
      const e = t.toLowerCase();
      for (const t of this.#kt.values()) if (e === t.selector) return t;
      return null;
    }
    if (-1 === t.indexOf("(")) {
      const n = [];
      for (const [e, r] of this.#kt) e.split("(")[0] === t && n.push(r);
      if (e) {
        const t = e.length > 0 ? e[e.length - 1] : null;
        let r = e.length,
          s = !0;
        jr.isTyped(t) && "overrides" === t.type && ((s = !1), r--);
        for (let t = n.length - 1; t >= 0; t--) {
          const e = n[t].inputs.length;
          e === r || (s && e === r - 1) || n.splice(t, 1);
        }
        for (let t = n.length - 1; t >= 0; t--) {
          const r = n[t].inputs;
          for (let s = 0; s < e.length; s++)
            if (jr.isTyped(e[s])) {
              if (s >= r.length) {
                if ("overrides" === e[s].type) continue;
                n.splice(t, 1);
                break;
              }
              if (e[s].type !== r[s].baseType) {
                n.splice(t, 1);
                break;
              }
            }
        }
      }
      if (1 === n.length && e && e.length !== n[0].inputs.length) {
        const t = e[e.length - 1];
        (null == t || Array.isArray(t) || "object" != typeof t) && n.splice(0, 1);
      }
      if (0 === n.length) return null;
      if (n.length > 1 && r) {
        E(
          !1,
          `ambiguous function description (i.e. matches ${n.map((t) => JSON.stringify(t.format())).join(", ")})`,
          "key",
          t
        );
      }
      return n[0];
    }
    const n = this.#kt.get(ti.from(t).format());
    return n || null;
  }
  getFunctionName(t) {
    const e = this.#Pt(t, null, !1);
    return E(e, "no matching function", "key", t), e.name;
  }
  hasFunction(t) {
    return !!this.#Pt(t, null, !1);
  }
  getFunction(t, e) {
    return this.#Pt(t, e || null, !0);
  }
  forEachFunction(t) {
    const e = Array.from(this.#kt.keys());
    e.sort((t, e) => t.localeCompare(e));
    for (let r = 0; r < e.length; r++) {
      const n = e[r];
      t(this.#kt.get(n), r);
    }
  }
  #Nt(t, e, r) {
    if (A(t)) {
      const e = t.toLowerCase();
      for (const t of this.#vt.values()) if (e === t.topicHash) return t;
      return null;
    }
    if (-1 === t.indexOf("(")) {
      const n = [];
      for (const [e, r] of this.#vt) e.split("(")[0] === t && n.push(r);
      if (e) {
        for (let t = n.length - 1; t >= 0; t--) n[t].inputs.length < e.length && n.splice(t, 1);
        for (let t = n.length - 1; t >= 0; t--) {
          const r = n[t].inputs;
          for (let s = 0; s < e.length; s++)
            if (jr.isTyped(e[s]) && e[s].type !== r[s].baseType) {
              n.splice(t, 1);
              break;
            }
        }
      }
      if (0 === n.length) return null;
      if (n.length > 1 && r) {
        E(
          !1,
          `ambiguous event description (i.e. matches ${n.map((t) => JSON.stringify(t.format())).join(", ")})`,
          "key",
          t
        );
      }
      return n[0];
    }
    const n = this.#vt.get(Zs.from(t).format());
    return n || null;
  }
  getEventName(t) {
    const e = this.#Nt(t, null, !1);
    return E(e, "no matching event", "key", t), e.name;
  }
  hasEvent(t) {
    return !!this.#Nt(t, null, !1);
  }
  getEvent(t, e) {
    return this.#Nt(t, e || null, !0);
  }
  forEachEvent(t) {
    const e = Array.from(this.#vt.keys());
    e.sort((t, e) => t.localeCompare(e));
    for (let r = 0; r < e.length; r++) {
      const n = e[r];
      t(this.#vt.get(n), r);
    }
  }
  getError(t, e) {
    if (A(t)) {
      const e = t.toLowerCase();
      if (gi[e]) return Ys.from(gi[e].signature);
      for (const t of this.#wt.values()) if (e === t.selector) return t;
      return null;
    }
    if (-1 === t.indexOf("(")) {
      const e = [];
      for (const [r, n] of this.#wt) r.split("(")[0] === t && e.push(n);
      if (0 === e.length)
        return "Error" === t ? Ys.from("error Error(string)") : "Panic" === t ? Ys.from("error Panic(uint256)") : null;
      if (e.length > 1) {
        E(!1, `ambiguous error description (i.e. ${e.map((t) => JSON.stringify(t.format())).join(", ")})`, "name", t);
      }
      return e[0];
    }
    if ("Error(string)" === (t = Ys.from(t).format())) return Ys.from("error Error(string)");
    if ("Panic(uint256)" === t) return Ys.from("error Panic(uint256)");
    const r = this.#wt.get(t);
    return r || null;
  }
  forEachError(t) {
    const e = Array.from(this.#wt.keys());
    e.sort((t, e) => t.localeCompare(e));
    for (let r = 0; r < e.length; r++) {
      const n = e[r];
      t(this.#wt.get(n), r);
    }
  }
  _decodeParams(t, e) {
    return this.#Et.decode(t, e);
  }
  _encodeParams(t, e) {
    return this.#Et.encode(t, e);
  }
  encodeDeploy(t) {
    return this._encodeParams(this.deploy.inputs, t || []);
  }
  decodeErrorResult(t, e) {
    if ("string" == typeof t) {
      const e = this.getError(t);
      E(e, "unknown error", "fragment", t), (t = e);
    }
    return (
      E(L(e, 0, 4) === t.selector, `data signature does not match error ${t.name}.`, "data", e),
      this._decodeParams(t.inputs, L(e, 4))
    );
  }
  encodeErrorResult(t, e) {
    if ("string" == typeof t) {
      const e = this.getError(t);
      E(e, "unknown error", "fragment", t), (t = e);
    }
    return F([t.selector, this._encodeParams(t.inputs, e || [])]);
  }
  decodeFunctionData(t, e) {
    if ("string" == typeof t) {
      const e = this.getFunction(t);
      E(e, "unknown function", "fragment", t), (t = e);
    }
    return (
      E(L(e, 0, 4) === t.selector, `data signature does not match function ${t.name}.`, "data", e),
      this._decodeParams(t.inputs, L(e, 4))
    );
  }
  encodeFunctionData(t, e) {
    if ("string" == typeof t) {
      const e = this.getFunction(t);
      E(e, "unknown function", "fragment", t), (t = e);
    }
    return F([t.selector, this._encodeParams(t.inputs, e || [])]);
  }
  decodeFunctionResult(t, e) {
    if ("string" == typeof t) {
      const e = this.getFunction(t);
      E(e, "unknown function", "fragment", t), (t = e);
    }
    let r = "invalid length for result data";
    const n = I(e);
    if (n.length % 32 == 0)
      try {
        return this.#Et.decode(t.outputs, n);
      } catch (t) {
        r = "could not decode result data";
      }
    k(!1, r, "BAD_DATA", { value: _(n), info: { method: t.name, signature: t.format() } });
  }
  makeError(t, e) {
    const r = x(t, "data"),
      n = oi.getBuiltinCallException("call", e, r);
    if (n.message.startsWith("execution reverted (unknown custom error)")) {
      const t = _(r.slice(0, 4)),
        e = this.getError(t);
      if (e)
        try {
          const t = this.#Et.decode(e.inputs, r.slice(4));
          (n.revert = { name: e.name, signature: e.format(), args: t }),
            (n.reason = n.revert.signature),
            (n.message = `execution reverted: ${n.reason}`);
        } catch (t) {
          n.message = "execution reverted (coult not decode custom error)";
        }
    }
    const s = this.parseTransaction(e);
    return s && (n.invocation = { method: s.name, signature: s.signature, args: s.args }), n;
  }
  encodeFunctionResult(t, e) {
    if ("string" == typeof t) {
      const e = this.getFunction(t);
      E(e, "unknown function", "fragment", t), (t = e);
    }
    return _(this.#Et.encode(t.outputs, e || []));
  }
  encodeFilterTopics(t, e) {
    if ("string" == typeof t) {
      const e = this.getEvent(t);
      E(e, "unknown event", "eventFragment", t), (t = e);
    }
    k(e.length <= t.inputs.length, `too many arguments for ${t.format()}`, "UNEXPECTED_ARGUMENT", {
      count: e.length,
      expectedCount: t.inputs.length,
    });
    const r = [];
    t.anonymous || r.push(t.topicHash);
    const n = (t, e) =>
      "string" === t.type
        ? Cn(e)
        : "bytes" === t.type
        ? Ie(_(e))
        : ("bool" === t.type && "boolean" == typeof e
            ? (e = e ? "0x01" : "0x00")
            : t.type.match(/^u?int/)
            ? (e = Q(e))
            : t.type.match(/^bytes/)
            ? (e = $(e, 32))
            : "address" === t.type && this.#Et.encode(["address"], [e]),
          G(_(e), 32));
    for (
      e.forEach((e, s) => {
        const i = t.inputs[s];
        i.indexed
          ? null == e
            ? r.push(null)
            : "array" === i.baseType || "tuple" === i.baseType
            ? E(!1, "filtering with tuples or arrays not supported", "contract." + i.name, e)
            : Array.isArray(e)
            ? r.push(e.map((t) => n(i, t)))
            : r.push(n(i, e))
          : E(null == e, "cannot filter non-indexed parameters; must be null", "contract." + i.name, e);
      });
      r.length && null === r[r.length - 1];

    )
      r.pop();
    return r;
  }
  encodeEventLog(t, e) {
    if ("string" == typeof t) {
      const e = this.getEvent(t);
      E(e, "unknown event", "eventFragment", t), (t = e);
    }
    const r = [],
      n = [],
      s = [];
    return (
      t.anonymous || r.push(t.topicHash),
      E(e.length === t.inputs.length, "event arguments/values mismatch", "values", e),
      t.inputs.forEach((t, i) => {
        const a = e[i];
        if (t.indexed)
          if ("string" === t.type) r.push(Cn(a));
          else if ("bytes" === t.type) r.push(Ie(a));
          else {
            if ("tuple" === t.baseType || "array" === t.baseType) throw new Error("not implemented");
            r.push(this.#Et.encode([t.type], [a]));
          }
        else n.push(t), s.push(a);
      }),
      { data: this.#Et.encode(n, s), topics: r }
    );
  }
  decodeEventLog(t, e, r) {
    if ("string" == typeof t) {
      const e = this.getEvent(t);
      E(e, "unknown event", "eventFragment", t), (t = e);
    }
    if (null != r && !t.anonymous) {
      const e = t.topicHash;
      E(A(r[0], 32) && r[0].toLowerCase() === e, "fragment/topic mismatch", "topics[0]", r[0]), (r = r.slice(1));
    }
    const n = [],
      s = [],
      i = [];
    t.inputs.forEach((t, e) => {
      t.indexed
        ? "string" === t.type || "bytes" === t.type || "tuple" === t.baseType || "array" === t.baseType
          ? (n.push(Hs.from({ type: "bytes32", name: t.name })), i.push(!0))
          : (n.push(t), i.push(!1))
        : (s.push(t), i.push(!1));
    });
    const a = null != r ? this.#Et.decode(n, F(r)) : null,
      o = this.#Et.decode(s, e, !0),
      c = [],
      l = [];
    let u = 0,
      h = 0;
    return (
      t.inputs.forEach((t, e) => {
        let r = null;
        if (t.indexed)
          if (null == a) r = new fi(null);
          else if (i[e]) r = new fi(a[h++]);
          else
            try {
              r = a[h++];
            } catch (t) {
              r = t;
            }
        else
          try {
            r = o[u++];
          } catch (t) {
            r = t;
          }
        c.push(r), l.push(t.name || null);
      }),
      de.fromItems(c, l)
    );
  }
  parseTransaction(t) {
    const e = x(t.data, "tx.data"),
      r = q(null != t.value ? t.value : 0, "tx.value"),
      n = this.getFunction(_(e.slice(0, 4)));
    if (!n) return null;
    const s = this.#Et.decode(n.inputs, e.slice(4));
    return new hi(n, n.selector, s, r);
  }
  parseCallResult(t) {
    throw new Error("@TODO");
  }
  parseLog(t) {
    const e = this.getEvent(t.topics[0]);
    return !e || e.anonymous ? null : new ui(e, e.topicHash, this.decodeEventLog(e, t.data, t.topics));
  }
  parseError(t) {
    const e = _(t),
      r = this.getError(L(e, 0, 4));
    if (!r) return null;
    const n = this.#Et.decode(r.inputs, L(e, 4));
    return new di(r, r.selector, n);
  }
  static from(t) {
    return t instanceof mi
      ? t
      : "string" == typeof t
      ? new mi(JSON.parse(t))
      : "function" == typeof t.formatJson
      ? new mi(t.formatJson())
      : "function" == typeof t.format
      ? new mi(t.format("json"))
      : new mi(t);
  }
}
const yi = BigInt(0);
function bi(t) {
  return null == t ? null : t;
}
function wi(t) {
  return null == t ? null : t.toString();
}
class vi {
  gasPrice;
  maxFeePerGas;
  maxPriorityFeePerGas;
  constructor(t, e, r) {
    m(this, { gasPrice: bi(t), maxFeePerGas: bi(e), maxPriorityFeePerGas: bi(r) });
  }
  toJSON() {
    const { gasPrice: t, maxFeePerGas: e, maxPriorityFeePerGas: r } = this;
    return { _type: "FeeData", gasPrice: wi(t), maxFeePerGas: wi(e), maxPriorityFeePerGas: wi(r) };
  }
}
function ki(t) {
  const e = {};
  t.to && (e.to = t.to), t.from && (e.from = t.from), t.data && (e.data = _(t.data));
  const r = "chainId,gasLimit,gasPrice,maxFeePerBlobGas,maxFeePerGas,maxPriorityFeePerGas,value".split(/,/);
  for (const n of r) n in t && null != t[n] && (e[n] = q(t[n], `request.${n}`));
  const n = "type,nonce".split(/,/);
  for (const r of n) r in t && null != t[r] && (e[r] = Z(t[r], `request.${r}`));
  return (
    t.accessList && (e.accessList = cn(t.accessList)),
    t.authorizationList && (e.authorizationList = t.authorizationList.slice()),
    "blockTag" in t && (e.blockTag = t.blockTag),
    "enableCcipRead" in t && (e.enableCcipRead = !!t.enableCcipRead),
    "customData" in t && (e.customData = t.customData),
    "blobVersionedHashes" in t && t.blobVersionedHashes && (e.blobVersionedHashes = t.blobVersionedHashes.slice()),
    "kzg" in t && (e.kzg = t.kzg),
    "blobs" in t && t.blobs && (e.blobs = t.blobs.map((t) => (S(t) ? _(t) : Object.assign({}, t)))),
    e
  );
}
class Ei {
  provider;
  number;
  hash;
  timestamp;
  parentHash;
  parentBeaconBlockRoot;
  nonce;
  difficulty;
  gasLimit;
  gasUsed;
  stateRoot;
  receiptsRoot;
  blobGasUsed;
  excessBlobGas;
  miner;
  prevRandao;
  extraData;
  baseFeePerGas;
  #Rt;
  constructor(t, e) {
    (this.#Rt = t.transactions.map((t) => ("string" != typeof t ? new Ri(t, e) : t))),
      m(this, {
        provider: e,
        hash: bi(t.hash),
        number: t.number,
        timestamp: t.timestamp,
        parentHash: t.parentHash,
        parentBeaconBlockRoot: t.parentBeaconBlockRoot,
        nonce: t.nonce,
        difficulty: t.difficulty,
        gasLimit: t.gasLimit,
        gasUsed: t.gasUsed,
        blobGasUsed: t.blobGasUsed,
        excessBlobGas: t.excessBlobGas,
        miner: t.miner,
        prevRandao: bi(t.prevRandao),
        extraData: t.extraData,
        baseFeePerGas: bi(t.baseFeePerGas),
        stateRoot: t.stateRoot,
        receiptsRoot: t.receiptsRoot,
      });
  }
  get transactions() {
    return this.#Rt.map((t) => ("string" == typeof t ? t : t.hash));
  }
  get prefetchedTransactions() {
    const t = this.#Rt.slice();
    return 0 === t.length
      ? []
      : (k("object" == typeof t[0], "transactions were not prefetched with block request", "UNSUPPORTED_OPERATION", {
          operation: "transactionResponses()",
        }),
        t);
  }
  toJSON() {
    const {
      baseFeePerGas: t,
      difficulty: e,
      extraData: r,
      gasLimit: n,
      gasUsed: s,
      hash: i,
      miner: a,
      prevRandao: o,
      nonce: c,
      number: l,
      parentHash: u,
      parentBeaconBlockRoot: h,
      stateRoot: d,
      receiptsRoot: f,
      timestamp: p,
      transactions: g,
    } = this;
    return {
      _type: "Block",
      baseFeePerGas: wi(t),
      difficulty: wi(e),
      extraData: r,
      gasLimit: wi(n),
      gasUsed: wi(s),
      blobGasUsed: wi(this.blobGasUsed),
      excessBlobGas: wi(this.excessBlobGas),
      hash: i,
      miner: a,
      prevRandao: o,
      nonce: c,
      number: l,
      parentHash: u,
      timestamp: p,
      parentBeaconBlockRoot: h,
      stateRoot: d,
      receiptsRoot: f,
      transactions: g,
    };
  }
  [Symbol.iterator]() {
    let t = 0;
    const e = this.transactions;
    return { next: () => (t < this.length ? { value: e[t++], done: !1 } : { value: void 0, done: !0 }) };
  }
  get length() {
    return this.#Rt.length;
  }
  get date() {
    return null == this.timestamp ? null : new Date(1e3 * this.timestamp);
  }
  async getTransaction(t) {
    let e;
    if ("number" == typeof t) e = this.#Rt[t];
    else {
      const r = t.toLowerCase();
      for (const t of this.#Rt) {
        if ("string" == typeof t) {
          if (t !== r) continue;
          e = t;
          break;
        }
        if (t.hash === r) {
          e = t;
          break;
        }
      }
    }
    if (null == e) throw new Error("no such tx");
    return "string" == typeof e ? await this.provider.getTransaction(e) : e;
  }
  getPrefetchedTransaction(t) {
    const e = this.prefetchedTransactions;
    if ("number" == typeof t) return e[t];
    t = t.toLowerCase();
    for (const r of e) if (r.hash === t) return r;
    E(!1, "no matching transaction", "indexOrHash", t);
  }
  isMined() {
    return !!this.hash;
  }
  isLondon() {
    return !!this.baseFeePerGas;
  }
  orphanedEvent() {
    if (!this.isMined()) throw new Error("");
    return { orphan: "drop-block", hash: (t = this).hash, number: t.number };
    var t;
  }
}
class Pi {
  provider;
  transactionHash;
  blockHash;
  blockNumber;
  removed;
  address;
  data;
  topics;
  index;
  transactionIndex;
  constructor(t, e) {
    this.provider = e;
    const r = Object.freeze(t.topics.slice());
    m(this, {
      transactionHash: t.transactionHash,
      blockHash: t.blockHash,
      blockNumber: t.blockNumber,
      removed: t.removed,
      address: t.address,
      data: t.data,
      topics: r,
      index: t.index,
      transactionIndex: t.transactionIndex,
    });
  }
  toJSON() {
    const {
      address: t,
      blockHash: e,
      blockNumber: r,
      data: n,
      index: s,
      removed: i,
      topics: a,
      transactionHash: o,
      transactionIndex: c,
    } = this;
    return {
      _type: "log",
      address: t,
      blockHash: e,
      blockNumber: r,
      data: n,
      index: s,
      removed: i,
      topics: a,
      transactionHash: o,
      transactionIndex: c,
    };
  }
  async getBlock() {
    const t = await this.provider.getBlock(this.blockHash);
    return k(!!t, "failed to find transaction", "UNKNOWN_ERROR", {}), t;
  }
  async getTransaction() {
    const t = await this.provider.getTransaction(this.transactionHash);
    return k(!!t, "failed to find transaction", "UNKNOWN_ERROR", {}), t;
  }
  async getTransactionReceipt() {
    const t = await this.provider.getTransactionReceipt(this.transactionHash);
    return k(!!t, "failed to find transaction receipt", "UNKNOWN_ERROR", {}), t;
  }
  removedEvent() {
    return {
      orphan: "drop-log",
      log: {
        transactionHash: (t = this).transactionHash,
        blockHash: t.blockHash,
        blockNumber: t.blockNumber,
        address: t.address,
        data: t.data,
        topics: Object.freeze(t.topics.slice()),
        index: t.index,
      },
    };
    var t;
  }
}
class Ni {
  provider;
  to;
  from;
  contractAddress;
  hash;
  index;
  blockHash;
  blockNumber;
  logsBloom;
  gasUsed;
  blobGasUsed;
  cumulativeGasUsed;
  gasPrice;
  blobGasPrice;
  type;
  status;
  root;
  #Tt;
  constructor(t, e) {
    this.#Tt = Object.freeze(t.logs.map((t) => new Pi(t, e)));
    let r = yi;
    null != t.effectiveGasPrice ? (r = t.effectiveGasPrice) : null != t.gasPrice && (r = t.gasPrice),
      m(this, {
        provider: e,
        to: t.to,
        from: t.from,
        contractAddress: t.contractAddress,
        hash: t.hash,
        index: t.index,
        blockHash: t.blockHash,
        blockNumber: t.blockNumber,
        logsBloom: t.logsBloom,
        gasUsed: t.gasUsed,
        cumulativeGasUsed: t.cumulativeGasUsed,
        blobGasUsed: t.blobGasUsed,
        gasPrice: r,
        blobGasPrice: t.blobGasPrice,
        type: t.type,
        status: t.status,
        root: t.root,
      });
  }
  get logs() {
    return this.#Tt;
  }
  toJSON() {
    const {
      to: t,
      from: e,
      contractAddress: r,
      hash: n,
      index: s,
      blockHash: i,
      blockNumber: a,
      logsBloom: o,
      logs: c,
      status: l,
      root: u,
    } = this;
    return {
      _type: "TransactionReceipt",
      blockHash: i,
      blockNumber: a,
      contractAddress: r,
      cumulativeGasUsed: wi(this.cumulativeGasUsed),
      from: e,
      gasPrice: wi(this.gasPrice),
      blobGasUsed: wi(this.blobGasUsed),
      blobGasPrice: wi(this.blobGasPrice),
      gasUsed: wi(this.gasUsed),
      hash: n,
      index: s,
      logs: c,
      logsBloom: o,
      root: u,
      status: l,
      to: t,
    };
  }
  get length() {
    return this.logs.length;
  }
  [Symbol.iterator]() {
    let t = 0;
    return { next: () => (t < this.length ? { value: this.logs[t++], done: !1 } : { value: void 0, done: !0 }) };
  }
  get fee() {
    return this.gasUsed * this.gasPrice;
  }
  async getBlock() {
    const t = await this.provider.getBlock(this.blockHash);
    if (null == t) throw new Error("TODO");
    return t;
  }
  async getTransaction() {
    const t = await this.provider.getTransaction(this.hash);
    if (null == t) throw new Error("TODO");
    return t;
  }
  async getResult() {
    return await this.provider.getTransactionResult(this.hash);
  }
  async confirmations() {
    return (await this.provider.getBlockNumber()) - this.blockNumber + 1;
  }
  removedEvent() {
    return Oi(this);
  }
  reorderedEvent(t) {
    return (
      k(!t || t.isMined(), "unmined 'other' transction cannot be orphaned", "UNSUPPORTED_OPERATION", {
        operation: "reorderedEvent(other)",
      }),
      Ti(this, t)
    );
  }
}
class Ri {
  provider;
  blockNumber;
  blockHash;
  index;
  hash;
  type;
  to;
  from;
  nonce;
  gasLimit;
  gasPrice;
  maxPriorityFeePerGas;
  maxFeePerGas;
  maxFeePerBlobGas;
  data;
  value;
  chainId;
  signature;
  accessList;
  blobVersionedHashes;
  authorizationList;
  #Ot;
  constructor(t, e) {
    (this.provider = e),
      (this.blockNumber = null != t.blockNumber ? t.blockNumber : null),
      (this.blockHash = null != t.blockHash ? t.blockHash : null),
      (this.hash = t.hash),
      (this.index = t.index),
      (this.type = t.type),
      (this.from = t.from),
      (this.to = t.to || null),
      (this.gasLimit = t.gasLimit),
      (this.nonce = t.nonce),
      (this.data = t.data),
      (this.value = t.value),
      (this.gasPrice = t.gasPrice),
      (this.maxPriorityFeePerGas = null != t.maxPriorityFeePerGas ? t.maxPriorityFeePerGas : null),
      (this.maxFeePerGas = null != t.maxFeePerGas ? t.maxFeePerGas : null),
      (this.maxFeePerBlobGas = null != t.maxFeePerBlobGas ? t.maxFeePerBlobGas : null),
      (this.chainId = t.chainId),
      (this.signature = t.signature),
      (this.accessList = null != t.accessList ? t.accessList : null),
      (this.blobVersionedHashes = null != t.blobVersionedHashes ? t.blobVersionedHashes : null),
      (this.authorizationList = null != t.authorizationList ? t.authorizationList : null),
      (this.#Ot = -1);
  }
  toJSON() {
    const {
      blockNumber: t,
      blockHash: e,
      index: r,
      hash: n,
      type: s,
      to: i,
      from: a,
      nonce: o,
      data: c,
      signature: l,
      accessList: u,
      blobVersionedHashes: h,
    } = this;
    return {
      _type: "TransactionResponse",
      accessList: u,
      blockNumber: t,
      blockHash: e,
      blobVersionedHashes: h,
      chainId: wi(this.chainId),
      data: c,
      from: a,
      gasLimit: wi(this.gasLimit),
      gasPrice: wi(this.gasPrice),
      hash: n,
      maxFeePerGas: wi(this.maxFeePerGas),
      maxPriorityFeePerGas: wi(this.maxPriorityFeePerGas),
      maxFeePerBlobGas: wi(this.maxFeePerBlobGas),
      nonce: o,
      signature: l,
      to: i,
      index: r,
      type: s,
      value: wi(this.value),
    };
  }
  async getBlock() {
    let t = this.blockNumber;
    if (null == t) {
      const e = await this.getTransaction();
      e && (t = e.blockNumber);
    }
    if (null == t) return null;
    const e = this.provider.getBlock(t);
    if (null == e) throw new Error("TODO");
    return e;
  }
  async getTransaction() {
    return this.provider.getTransaction(this.hash);
  }
  async confirmations() {
    if (null == this.blockNumber) {
      const { tx: t, blockNumber: e } = await g({
        tx: this.getTransaction(),
        blockNumber: this.provider.getBlockNumber(),
      });
      return null == t || null == t.blockNumber ? 0 : e - t.blockNumber + 1;
    }
    return (await this.provider.getBlockNumber()) - this.blockNumber + 1;
  }
  async wait(t, e) {
    const r = null == t ? 1 : t,
      n = null == e ? 0 : e;
    let s = this.#Ot,
      i = -1,
      a = -1 === s;
    const o = async () => {
        if (a) return null;
        const { blockNumber: t, nonce: e } = await g({
          blockNumber: this.provider.getBlockNumber(),
          nonce: this.provider.getTransactionCount(this.from),
        });
        if (e < this.nonce) return void (s = t);
        if (a) return null;
        const n = await this.getTransaction();
        if (!n || null == n.blockNumber)
          for (-1 === i && ((i = s - 3), i < this.#Ot && (i = this.#Ot)); i <= t; ) {
            if (a) return null;
            const e = await this.provider.getBlock(i, !0);
            if (null == e) return;
            for (const t of e) if (t === this.hash) return;
            for (let n = 0; n < e.length; n++) {
              const i = await e.getTransaction(n);
              if (i.from === this.from && i.nonce === this.nonce) {
                if (a) return null;
                const e = await this.provider.getTransactionReceipt(i.hash);
                if (null == e) return;
                if (t - e.blockNumber + 1 < r) return;
                let n = "replaced";
                i.data === this.data && i.to === this.to && i.value === this.value
                  ? (n = "repriced")
                  : "0x" === i.data && i.from === i.to && i.value === yi && (n = "cancelled"),
                  k(!1, "transaction was replaced", "TRANSACTION_REPLACED", {
                    cancelled: "replaced" === n || "cancelled" === n,
                    reason: n,
                    replacement: i.replaceableTransaction(s),
                    hash: i.hash,
                    receipt: e,
                  });
              }
            }
            i++;
          }
      },
      c = (t) => {
        if (null == t || 0 !== t.status) return t;
        k(!1, "transaction execution reverted", "CALL_EXCEPTION", {
          action: "sendTransaction",
          data: null,
          reason: null,
          invocation: null,
          revert: null,
          transaction: { to: t.to, from: t.from, data: "" },
          receipt: t,
        });
      },
      l = await this.provider.getTransactionReceipt(this.hash);
    if (0 === r) return c(l);
    if (l) {
      if (1 === r || (await l.confirmations()) >= r) return c(l);
    } else if ((await o(), 0 === r)) return null;
    const u = new Promise((t, e) => {
      const i = [],
        l = () => {
          i.forEach((t) => t());
        };
      if (
        (i.push(() => {
          a = !0;
        }),
        n > 0)
      ) {
        const t = setTimeout(() => {
          l(), e(v("wait for transaction timeout", "TIMEOUT"));
        }, n);
        i.push(() => {
          clearTimeout(t);
        });
      }
      const u = async (n) => {
        if ((await n.confirmations()) >= r) {
          l();
          try {
            t(c(n));
          } catch (t) {
            e(t);
          }
        }
      };
      if (
        (i.push(() => {
          this.provider.off(this.hash, u);
        }),
        this.provider.on(this.hash, u),
        s >= 0)
      ) {
        const t = async () => {
          try {
            await o();
          } catch (t) {
            if (b(t, "TRANSACTION_REPLACED")) return l(), void e(t);
          }
          a || this.provider.once("block", t);
        };
        i.push(() => {
          this.provider.off("block", t);
        }),
          this.provider.once("block", t);
      }
    });
    return await u;
  }
  isMined() {
    return null != this.blockHash;
  }
  isLegacy() {
    return 0 === this.type;
  }
  isBerlin() {
    return 1 === this.type;
  }
  isLondon() {
    return 2 === this.type;
  }
  isCancun() {
    return 3 === this.type;
  }
  removedEvent() {
    return (
      k(this.isMined(), "unmined transaction canot be orphaned", "UNSUPPORTED_OPERATION", {
        operation: "removeEvent()",
      }),
      Oi(this)
    );
  }
  reorderedEvent(t) {
    return (
      k(this.isMined(), "unmined transaction canot be orphaned", "UNSUPPORTED_OPERATION", {
        operation: "removeEvent()",
      }),
      k(!t || t.isMined(), "unmined 'other' transaction canot be orphaned", "UNSUPPORTED_OPERATION", {
        operation: "removeEvent()",
      }),
      Ti(this, t)
    );
  }
  replaceableTransaction(t) {
    E(Number.isInteger(t) && t >= 0, "invalid startBlock", "startBlock", t);
    const e = new Ri(this, this.provider);
    return (e.#Ot = t), e;
  }
}
function Ti(t, e) {
  return { orphan: "reorder-transaction", tx: t, other: e };
}
function Oi(t) {
  return { orphan: "drop-transaction", tx: t };
}
class xi extends Pi {
  interface;
  fragment;
  args;
  constructor(t, e, r) {
    super(t, t.provider);
    m(this, { args: e.decodeEventLog(r, t.data, t.topics), fragment: r, interface: e });
  }
  get eventName() {
    return this.fragment.name;
  }
  get eventSignature() {
    return this.fragment.format();
  }
}
class Ii extends Pi {
  error;
  constructor(t, e) {
    super(t, t.provider), m(this, { error: e });
  }
}
class Ai extends Ni {
  #xt;
  constructor(t, e, r) {
    super(r, e), (this.#xt = t);
  }
  get logs() {
    return super.logs.map((t) => {
      const e = t.topics.length ? this.#xt.getEvent(t.topics[0]) : null;
      if (e)
        try {
          return new xi(t, this.#xt, e);
        } catch (e) {
          return new Ii(t, e);
        }
      return t;
    });
  }
}
class Si extends Ri {
  #xt;
  constructor(t, e, r) {
    super(r, e), (this.#xt = t);
  }
  async wait(t, e) {
    const r = await super.wait(t, e);
    return null == r ? null : new Ai(this.#xt, this.provider, r);
  }
}
class Ci extends ht {
  log;
  constructor(t, e, r, n) {
    super(t, e, r), m(this, { log: n });
  }
  async getBlock() {
    return await this.log.getBlock();
  }
  async getTransaction() {
    return await this.log.getTransaction();
  }
  async getTransactionReceipt() {
    return await this.log.getTransactionReceipt();
  }
}
class _i extends Ci {
  constructor(t, e, r, n, s) {
    super(t, e, r, new xi(s, t.interface, n));
    m(this, { args: t.interface.decodeEventLog(n, this.log.data, this.log.topics), fragment: n });
  }
  get eventName() {
    return this.fragment.name;
  }
  get eventSignature() {
    return this.fragment.format();
  }
}
const Fi = BigInt(0);
function Ui(t) {
  return t && "function" == typeof t.call;
}
function Li(t) {
  return t && "function" == typeof t.estimateGas;
}
function Bi(t) {
  return t && "function" == typeof t.resolveName;
}
function Di(t) {
  return t && "function" == typeof t.sendTransaction;
}
function Gi(t) {
  if (null != t) {
    if (Bi(t)) return t;
    if (t.provider) return t.provider;
  }
}
class $i {
  #It;
  fragment;
  constructor(t, e, r) {
    if ((m(this, { fragment: e }), e.inputs.length < r.length)) throw new Error("too many arguments");
    const n = Mi(t.runner, "resolveName"),
      s = Bi(n) ? n : null;
    this.#It = (async function () {
      const n = await Promise.all(
        e.inputs.map((t, e) =>
          null == r[e]
            ? null
            : t.walkAsync(r[e], (t, e) =>
                "address" === t ? (Array.isArray(e) ? Promise.all(e.map((t) => Br(t, s))) : Br(e, s)) : e
              )
        )
      );
      return t.interface.encodeFilterTopics(e, n);
    })();
  }
  getTopicFilter() {
    return this.#It;
  }
}
function Mi(t, e) {
  return null == t
    ? null
    : "function" == typeof t[e]
    ? t
    : t.provider && "function" == typeof t.provider[e]
    ? t.provider
    : null;
}
function ji(t) {
  return null == t ? null : t.provider || null;
}
async function zi(t, e) {
  const r = jr.dereference(t, "overrides");
  E("object" == typeof r, "invalid overrides parameter", "overrides", t);
  const n = ki(r);
  return (
    E(null == n.to || (e || []).indexOf("to") >= 0, "cannot override to", "overrides.to", n.to),
    E(null == n.data || (e || []).indexOf("data") >= 0, "cannot override data", "overrides.data", n.data),
    n.from && (n.from = n.from),
    n
  );
}
async function Vi(t, e, r) {
  const n = Mi(t, "resolveName"),
    s = Bi(n) ? n : null;
  return await Promise.all(
    e.map((t, e) => t.walkAsync(r[e], (t, e) => ((e = jr.dereference(e, t)), "address" === t ? Br(e, s) : e)))
  );
}
function Ki(t) {
  const e = async function (e) {
      const r = await zi(e, ["data"]);
      (r.to = await t.getAddress()), r.from && (r.from = await Br(r.from, Gi(t.runner)));
      const n = t.interface,
        s = q(r.value || Fi, "overrides.value") === Fi,
        i = "0x" === (r.data || "0x");
      !n.fallback ||
        n.fallback.payable ||
        !n.receive ||
        i ||
        s ||
        E(!1, "cannot send data to receive or send value to non-payable fallback", "overrides", e),
        E(n.fallback || i, "cannot send data to receive-only contract", "overrides.data", r.data);
      return (
        E(
          n.receive || (n.fallback && n.fallback.payable) || s,
          "cannot send value to non-payable fallback",
          "overrides.value",
          r.value
        ),
        E(n.fallback || i, "cannot send data to receive-only contract", "overrides.data", r.data),
        r
      );
    },
    r = async function (r) {
      const n = t.runner;
      k(Di(n), "contract runner does not support sending transactions", "UNSUPPORTED_OPERATION", {
        operation: "sendTransaction",
      });
      const s = await n.sendTransaction(await e(r)),
        i = ji(t.runner);
      return new Si(t.interface, i, s);
    },
    n = async (t) => await r(t);
  return (
    m(n, {
      _contract: t,
      estimateGas: async function (r) {
        const n = Mi(t.runner, "estimateGas");
        return (
          k(Li(n), "contract runner does not support gas estimation", "UNSUPPORTED_OPERATION", {
            operation: "estimateGas",
          }),
          await n.estimateGas(await e(r))
        );
      },
      populateTransaction: e,
      send: r,
      staticCall: async function (r) {
        const n = Mi(t.runner, "call");
        k(Ui(n), "contract runner does not support calling", "UNSUPPORTED_OPERATION", { operation: "call" });
        const s = await e(r);
        try {
          return await n.call(s);
        } catch (e) {
          if (w(e) && e.data) throw t.interface.makeError(e.data, s);
          throw e;
        }
      },
    }),
    n
  );
}
const Hi = Symbol.for("_ethersInternal_contract"),
  qi = new WeakMap();
function Ji(t) {
  return qi.get(t[Hi]);
}
async function Wi(t, e) {
  let r,
    n = null;
  if (Array.isArray(e)) {
    const n = function (e) {
      if (A(e, 32)) return e;
      const r = t.interface.getEvent(e);
      return E(r, "unknown fragment", "name", e), r.topicHash;
    };
    r = e.map((t) => (null == t ? null : Array.isArray(t) ? t.map(n) : n(t)));
  } else
    "*" === e
      ? (r = [null])
      : "string" == typeof e
      ? A(e, 32)
        ? (r = [e])
        : ((n = t.interface.getEvent(e)), E(n, "unknown fragment", "event", e), (r = [n.topicHash]))
      : (s = e) && "object" == typeof s && "getTopicFilter" in s && "function" == typeof s.getTopicFilter && s.fragment
      ? (r = await e.getTopicFilter())
      : "fragment" in e
      ? ((n = e.fragment), (r = [n.topicHash]))
      : E(!1, "unknown event name", "event", e);
  var s;
  r = r.map((t) => {
    if (null == t) return null;
    if (Array.isArray(t)) {
      const e = Array.from(new Set(t.map((t) => t.toLowerCase())).values());
      return 1 === e.length ? e[0] : (e.sort(), e);
    }
    return t.toLowerCase();
  });
  return {
    fragment: n,
    tag: r.map((t) => (null == t ? "null" : Array.isArray(t) ? t.join("|") : t)).join("&"),
    topics: r,
  };
}
async function Yi(t, e) {
  const { subs: r } = Ji(t);
  return r.get((await Wi(t, e)).tag) || null;
}
async function Zi(t, e, r) {
  const n = ji(t.runner);
  k(n, "contract runner does not support subscribing", "UNSUPPORTED_OPERATION", { operation: e });
  const { fragment: s, tag: i, topics: a } = await Wi(t, r),
    { addr: o, subs: c } = Ji(t);
  let l = c.get(i);
  if (!l) {
    const e = { address: o || t, topics: a },
      u = (e) => {
        let n = s;
        if (null == n)
          try {
            n = t.interface.getEvent(e.topics[0]);
          } catch (t) {}
        if (n) {
          const i = n,
            a = s ? t.interface.decodeEventLog(s, e.data, e.topics) : [];
          Qi(t, r, a, (n) => new _i(t, n, r, i, e));
        } else Qi(t, r, [], (n) => new Ci(t, n, r, e));
      };
    let h = [];
    (l = {
      tag: i,
      listeners: [],
      start: () => {
        h.length || h.push(n.on(e, u));
      },
      stop: async () => {
        if (0 == h.length) return;
        let t = h;
        (h = []), await Promise.all(t), n.off(e, u);
      },
    }),
      c.set(i, l);
  }
  return l;
}
let Xi = Promise.resolve();
async function Qi(t, e, r, n) {
  try {
    await Xi;
  } catch (t) {}
  const s = (async function (t, e, r, n) {
    await Xi;
    const s = await Yi(t, e);
    if (!s) return !1;
    const i = s.listeners.length;
    return (
      (s.listeners = s.listeners.filter(({ listener: e, once: s }) => {
        const i = Array.from(r);
        n && i.push(n(s ? null : e));
        try {
          e.call(t, ...i);
        } catch (t) {}
        return !s;
      })),
      0 === s.listeners.length && (s.stop(), Ji(t).subs.delete(s.tag)),
      i > 0
    );
  })(t, e, r, n);
  return (Xi = s), await s;
}
const ta = ["then"];
class ea {
  target;
  interface;
  runner;
  filters;
  [Hi];
  fallback;
  constructor(t, e, r, n) {
    E("string" == typeof t || Fr(t), "invalid value for Contract target", "target", t), null == r && (r = null);
    const s = mi.from(e);
    let i;
    m(this, { target: t, runner: r, interface: s }), Object.defineProperty(this, Hi, { value: {} });
    let a = null,
      o = null;
    if (n) {
      const t = ji(r);
      o = new Si(this.interface, t, n);
    }
    let c = new Map();
    if ("string" == typeof t)
      if (A(t)) (a = t), (i = Promise.resolve(t));
      else {
        const e = Mi(r, "resolveName");
        if (!Bi(e))
          throw v("contract runner does not support name resolution", "UNSUPPORTED_OPERATION", {
            operation: "resolveName",
          });
        i = e.resolveName(t).then((e) => {
          if (null == e)
            throw v("an ENS name used for a contract target must be correctly configured", "UNCONFIGURED_NAME", {
              value: t,
            });
          return (Ji(this).addr = e), e;
        });
      }
    else
      i = t.getAddress().then((t) => {
        if (null == t) throw new Error("TODO");
        return (Ji(this).addr = t), t;
      });
    var l, u;
    (l = this), (u = { addrPromise: i, addr: a, deployTx: o, subs: c }), qi.set(l[Hi], u);
    const h = new Proxy(
      {},
      {
        get: (t, e, r) => {
          if ("symbol" == typeof e || ta.indexOf(e) >= 0) return Reflect.get(t, e, r);
          try {
            return this.getEvent(e);
          } catch (t) {
            if (!b(t, "INVALID_ARGUMENT") || "key" !== t.argument) throw t;
          }
        },
        has: (t, e) =>
          ta.indexOf(e) >= 0 ? Reflect.has(t, e) : Reflect.has(t, e) || this.interface.hasEvent(String(e)),
      }
    );
    return (
      m(this, { filters: h }),
      m(this, { fallback: s.receive || s.fallback ? Ki(this) : null }),
      new Proxy(this, {
        get: (t, e, r) => {
          if ("symbol" == typeof e || e in t || ta.indexOf(e) >= 0) return Reflect.get(t, e, r);
          try {
            return t.getFunction(e);
          } catch (t) {
            if (!b(t, "INVALID_ARGUMENT") || "key" !== t.argument) throw t;
          }
        },
        has: (t, e) =>
          "symbol" == typeof e || e in t || ta.indexOf(e) >= 0 ? Reflect.has(t, e) : t.interface.hasFunction(e),
      })
    );
  }
  connect(t) {
    return new ea(this.target, this.interface, t);
  }
  attach(t) {
    return new ea(t, this.interface, this.runner);
  }
  async getAddress() {
    return await Ji(this).addrPromise;
  }
  async getDeployedCode() {
    const t = ji(this.runner);
    k(t, "runner does not support .provider", "UNSUPPORTED_OPERATION", { operation: "getDeployedCode" });
    const e = await t.getCode(await this.getAddress());
    return "0x" === e ? null : e;
  }
  async waitForDeployment() {
    const t = this.deploymentTransaction();
    if (t) return await t.wait(), this;
    if (null != (await this.getDeployedCode())) return this;
    const e = ji(this.runner);
    return (
      k(null != e, "contract runner does not support .provider", "UNSUPPORTED_OPERATION", {
        operation: "waitForDeployment",
      }),
      new Promise((t, r) => {
        const n = async () => {
          try {
            if (null != (await this.getDeployedCode())) return t(this);
            e.once("block", n);
          } catch (t) {
            r(t);
          }
        };
        n();
      })
    );
  }
  deploymentTransaction() {
    return Ji(this).deployTx;
  }
  getFunction(t) {
    "string" != typeof t && (t = t.format());
    const e = (function (t, e) {
      const r = function (...r) {
          const n = t.interface.getFunction(e, r);
          return (
            k(n, "no matching fragment", "UNSUPPORTED_OPERATION", { operation: "fragment", info: { key: e, args: r } }),
            n
          );
        },
        n = async function (...e) {
          const n = r(...e);
          let s = {};
          if (
            (n.inputs.length + 1 === e.length &&
              ((s = await zi(e.pop())), s.from && (s.from = await Br(s.from, Gi(t.runner)))),
            n.inputs.length !== e.length)
          )
            throw new Error("internal error: fragment inputs doesn't match arguments; should not happen");
          const i = await Vi(t.runner, n.inputs, e);
          return Object.assign({}, s, await g({ to: t.getAddress(), data: t.interface.encodeFunctionData(n, i) }));
        },
        s = async function (...t) {
          const e = await a(...t);
          return 1 === e.length ? e[0] : e;
        },
        i = async function (...e) {
          const r = t.runner;
          k(Di(r), "contract runner does not support sending transactions", "UNSUPPORTED_OPERATION", {
            operation: "sendTransaction",
          });
          const s = await r.sendTransaction(await n(...e)),
            i = ji(t.runner);
          return new Si(t.interface, i, s);
        },
        a = async function (...e) {
          const s = Mi(t.runner, "call");
          k(Ui(s), "contract runner does not support calling", "UNSUPPORTED_OPERATION", { operation: "call" });
          const i = await n(...e);
          let a = "0x";
          try {
            a = await s.call(i);
          } catch (e) {
            if (w(e) && e.data) throw t.interface.makeError(e.data, i);
            throw e;
          }
          const o = r(...e);
          return t.interface.decodeFunctionResult(o, a);
        },
        o = async (...t) => (r(...t).constant ? await s(...t) : await i(...t));
      return (
        m(o, {
          name: t.interface.getFunctionName(e),
          _contract: t,
          _key: e,
          getFragment: r,
          estimateGas: async function (...e) {
            const r = Mi(t.runner, "estimateGas");
            return (
              k(Li(r), "contract runner does not support gas estimation", "UNSUPPORTED_OPERATION", {
                operation: "estimateGas",
              }),
              await r.estimateGas(await n(...e))
            );
          },
          populateTransaction: n,
          send: i,
          staticCall: s,
          staticCallResult: a,
        }),
        Object.defineProperty(o, "fragment", {
          configurable: !1,
          enumerable: !0,
          get: () => {
            const r = t.interface.getFunction(e);
            return (
              k(r, "no matching fragment", "UNSUPPORTED_OPERATION", { operation: "fragment", info: { key: e } }), r
            );
          },
        }),
        o
      );
    })(this, t);
    return e;
  }
  getEvent(t) {
    return (
      "string" != typeof t && (t = t.format()),
      (function (t, e) {
        const r = function (...r) {
            const n = t.interface.getEvent(e, r);
            return (
              k(n, "no matching fragment", "UNSUPPORTED_OPERATION", {
                operation: "fragment",
                info: { key: e, args: r },
              }),
              n
            );
          },
          n = function (...e) {
            return new $i(t, r(...e), e);
          };
        return (
          m(n, { name: t.interface.getEventName(e), _contract: t, _key: e, getFragment: r }),
          Object.defineProperty(n, "fragment", {
            configurable: !1,
            enumerable: !0,
            get: () => {
              const r = t.interface.getEvent(e);
              return (
                k(r, "no matching fragment", "UNSUPPORTED_OPERATION", { operation: "fragment", info: { key: e } }), r
              );
            },
          }),
          n
        );
      })(this, t)
    );
  }
  async queryTransaction(t) {
    throw new Error("@TODO");
  }
  async queryFilter(t, e, r) {
    null == e && (e = 0), null == r && (r = "latest");
    const { addr: n, addrPromise: s } = Ji(this),
      i = n || (await s),
      { fragment: a, topics: o } = await Wi(this, t),
      c = { address: i, topics: o, fromBlock: e, toBlock: r },
      l = ji(this.runner);
    return (
      k(l, "contract runner does not have a provider", "UNSUPPORTED_OPERATION", { operation: "queryFilter" }),
      (await l.getLogs(c)).map((t) => {
        let e = a;
        if (null == e)
          try {
            e = this.interface.getEvent(t.topics[0]);
          } catch (t) {}
        if (e)
          try {
            return new xi(t, this.interface, e);
          } catch (e) {
            return new Ii(t, e);
          }
        return new Pi(t, l);
      })
    );
  }
  async on(t, e) {
    const r = await Zi(this, "on", t);
    return r.listeners.push({ listener: e, once: !1 }), r.start(), this;
  }
  async once(t, e) {
    const r = await Zi(this, "once", t);
    return r.listeners.push({ listener: e, once: !0 }), r.start(), this;
  }
  async emit(t, ...e) {
    return await Qi(this, t, e, null);
  }
  async listenerCount(t) {
    if (t) {
      const e = await Yi(this, t);
      return e ? e.listeners.length : 0;
    }
    const { subs: e } = Ji(this);
    let r = 0;
    for (const { listeners: t } of e.values()) r += t.length;
    return r;
  }
  async listeners(t) {
    if (t) {
      const e = await Yi(this, t);
      return e ? e.listeners.map(({ listener: t }) => t) : [];
    }
    const { subs: e } = Ji(this);
    let r = [];
    for (const { listeners: t } of e.values()) r = r.concat(t.map(({ listener: t }) => t));
    return r;
  }
  async off(t, e) {
    const r = await Yi(this, t);
    if (!r) return this;
    if (e) {
      const t = r.listeners.map(({ listener: t }) => t).indexOf(e);
      t >= 0 && r.listeners.splice(t, 1);
    }
    return (null != e && 0 !== r.listeners.length) || (r.stop(), Ji(this).subs.delete(r.tag)), this;
  }
  async removeAllListeners(t) {
    if (t) {
      const e = await Yi(this, t);
      if (!e) return this;
      e.stop(), Ji(this).subs.delete(e.tag);
    } else {
      const { subs: t } = Ji(this);
      for (const { tag: e, stop: r } of t.values()) r(), t.delete(e);
    }
    return this;
  }
  async addListener(t, e) {
    return await this.on(t, e);
  }
  async removeListener(t, e) {
    return await this.off(t, e);
  }
  static buildClass(t) {
    return class extends ea {
      constructor(e, r = null) {
        super(e, t, r);
      }
    };
  }
  static from(t, e, r) {
    null == r && (r = null);
    return new this(t, e, r);
  }
}
class ra extends (function () {
  return ea;
})() {}
class na {
  interface;
  bytecode;
  runner;
  constructor(t, e, r) {
    const n = mi.from(t);
    e instanceof Uint8Array || ("object" == typeof e && (e = e.object), e.startsWith("0x") || (e = "0x" + e)),
      m(this, { bytecode: (e = _(x(e))), interface: n, runner: r || null });
  }
  attach(t) {
    return new ea(t, this.interface, this.runner);
  }
  async getDeployTransaction(...t) {
    let e = {};
    const r = this.interface.deploy;
    if ((r.inputs.length + 1 === t.length && (e = await zi(t.pop())), r.inputs.length !== t.length))
      throw new Error("incorrect number of arguments to constructor");
    const n = await Vi(this.runner, r.inputs, t),
      s = F([this.bytecode, this.interface.encodeDeploy(n)]);
    return Object.assign({}, e, { data: s });
  }
  async deploy(...t) {
    const e = await this.getDeployTransaction(...t);
    k(
      this.runner && "function" == typeof this.runner.sendTransaction,
      "factory runner does not support sending transactions",
      "UNSUPPORTED_OPERATION",
      { operation: "sendTransaction" }
    );
    const r = await this.runner.sendTransaction(e),
      n = Cr(r);
    return new ea(n, this.interface, this.runner, r);
  }
  connect(t) {
    return new na(this.interface, this.bytecode, t);
  }
  static fromSolidity(t, e) {
    E(null != t, "bad compiler output", "output", t), "string" == typeof t && (t = JSON.parse(t));
    const r = t.abi;
    let n = "";
    return t.bytecode ? (n = t.bytecode) : t.evm && t.evm.bytecode && (n = t.evm.bytecode), new this(r, n, e);
  }
}
function sa(t) {
  return (
    t.match(/^ipfs:\/\/ipfs\//i)
      ? (t = t.substring(12))
      : t.match(/^ipfs:\/\//i)
      ? (t = t.substring(7))
      : E(!1, "unsupported IPFS format", "link", t),
    `https://gateway.ipfs.io/ipfs/${t}`
  );
}
class ia {
  name;
  constructor(t) {
    m(this, { name: t });
  }
  connect(t) {
    return this;
  }
  supportsCoinType(t) {
    return !1;
  }
  async encodeAddress(t, e) {
    throw new Error("unsupported coin");
  }
  async decodeAddress(t, e) {
    throw new Error("unsupported coin");
  }
}
const aa = new RegExp("^(ipfs)://(.*)$", "i"),
  oa = [
    new RegExp("^(https)://(.*)$", "i"),
    new RegExp("^(data):(.*)$", "i"),
    aa,
    new RegExp("^eip155:[0-9]+/(erc[0-9]+):(.*)$", "i"),
  ];
class ca {
  provider;
  address;
  name;
  #At;
  #St;
  constructor(t, e, r) {
    m(this, { provider: t, address: e, name: r }),
      (this.#At = null),
      (this.#St = new ra(
        e,
        [
          "function supportsInterface(bytes4) view returns (bool)",
          "function resolve(bytes, bytes) view returns (bytes)",
          "function addr(bytes32) view returns (address)",
          "function addr(bytes32, uint) view returns (bytes)",
          "function text(bytes32, string) view returns (string)",
          "function contenthash(bytes32) view returns (bytes)",
        ],
        t
      ));
  }
  async supportsWildcard() {
    return (
      null == this.#At &&
        (this.#At = (async () => {
          try {
            return await this.#St.supportsInterface("0x9061b923");
          } catch (t) {
            if (b(t, "CALL_EXCEPTION")) return !1;
            throw ((this.#At = null), t);
          }
        })()),
      await this.#At
    );
  }
  async #Ct(t, e) {
    e = (e || []).slice();
    const r = this.#St.interface;
    e.unshift(Dn(this.name));
    let n = null;
    (await this.supportsWildcard()) &&
      ((n = r.getFunction(t)),
      k(n, "missing fragment", "UNKNOWN_ERROR", { info: { funcName: t } }),
      (e = [Gn(this.name, 255), r.encodeFunctionData(n, e)]),
      (t = "resolve(bytes,bytes)")),
      e.push({ enableCcipRead: !0 });
    try {
      const s = await this.#St[t](...e);
      return n ? r.decodeFunctionResult(n, s)[0] : s;
    } catch (t) {
      if (!b(t, "CALL_EXCEPTION")) throw t;
    }
    return null;
  }
  async getAddress(t) {
    if ((null == t && (t = 60), 60 === t))
      try {
        const t = await this.#Ct("addr(bytes32)");
        return null == t || t === sr ? null : t;
      } catch (t) {
        if (b(t, "CALL_EXCEPTION")) return null;
        throw t;
      }
    if (t >= 0 && t < 2147483648) {
      let e = t + 2147483648;
      const r = await this.#Ct("addr(bytes32,uint)", [e]);
      if (A(r, 20)) return Ar(r);
    }
    let e = null;
    for (const r of this.provider.plugins)
      if (r instanceof ia && r.supportsCoinType(t)) {
        e = r;
        break;
      }
    if (null == e) return null;
    const r = await this.#Ct("addr(bytes32,uint)", [t]);
    if (null == r || "0x" === r) return null;
    const n = await e.decodeAddress(t, r);
    if (null != n) return n;
    k(!1, "invalid coin data", "UNSUPPORTED_OPERATION", {
      operation: `getAddress(${t})`,
      info: { coinType: t, data: r },
    });
  }
  async getText(t) {
    const e = await this.#Ct("text(bytes32,string)", [t]);
    return null == e || "0x" === e ? null : e;
  }
  async getContentHash() {
    const t = await this.#Ct("contenthash(bytes32)");
    if (null == t || "0x" === t) return null;
    const e = t.match(/^0x(e3010170|e5010172)(([0-9a-f][0-9a-f])([0-9a-f][0-9a-f])([0-9a-f]*))$/);
    if (e) {
      const t = "e3010170" === e[1] ? "ipfs" : "ipns",
        r = parseInt(e[4], 16);
      if (e[5].length === 2 * r) return `${t}://${ot("0x" + e[2])}`;
    }
    const r = t.match(/^0xe40101fa011b20([0-9a-f]*)$/);
    if (r && 64 === r[1].length) return `bzz://${r[1]}`;
    k(!1, "invalid or unsupported content hash data", "UNSUPPORTED_OPERATION", {
      operation: "getContentHash()",
      info: { data: t },
    });
  }
  async getAvatar() {
    return (await this._getAvatar()).url;
  }
  async _getAvatar() {
    const t = [{ type: "name", value: this.name }];
    try {
      const e = await this.getText("avatar");
      if (null == e) return t.push({ type: "!avatar", value: "" }), { url: null, linkage: t };
      t.push({ type: "avatar", value: e });
      for (let r = 0; r < oa.length; r++) {
        const n = e.match(oa[r]);
        if (null == n) continue;
        const s = n[1].toLowerCase();
        switch (s) {
          case "https":
          case "data":
            return t.push({ type: "url", value: e }), { linkage: t, url: e };
          case "ipfs": {
            const r = sa(e);
            return t.push({ type: "ipfs", value: e }), t.push({ type: "url", value: r }), { linkage: t, url: r };
          }
          case "erc721":
          case "erc1155": {
            const r = "erc721" === s ? "tokenURI(uint256)" : "uri(uint256)";
            t.push({ type: s, value: e });
            const i = await this.getAddress();
            if (null == i) return t.push({ type: "!owner", value: "" }), { url: null, linkage: t };
            const a = (n[2] || "").split("/");
            if (2 !== a.length) return t.push({ type: `!${s}caip`, value: n[2] || "" }), { url: null, linkage: t };
            const o = a[1],
              c = new ra(
                a[0],
                [
                  "function tokenURI(uint) view returns (string)",
                  "function ownerOf(uint) view returns (address)",
                  "function uri(uint) view returns (string)",
                  "function balanceOf(address, uint256) view returns (uint)",
                ],
                this.provider
              );
            if ("erc721" === s) {
              const e = await c.ownerOf(o);
              if (i !== e) return t.push({ type: "!owner", value: e }), { url: null, linkage: t };
              t.push({ type: "owner", value: e });
            } else if ("erc1155" === s) {
              const e = await c.balanceOf(i, o);
              if (!e) return t.push({ type: "!balance", value: "0" }), { url: null, linkage: t };
              t.push({ type: "balance", value: e.toString() });
            }
            let l = await c[r](o);
            if (null == l || "0x" === l) return t.push({ type: "!metadata-url", value: "" }), { url: null, linkage: t };
            t.push({ type: "metadata-url-base", value: l }),
              "erc1155" === s &&
                ((l = l.replace("{id}", Q(o, 32).substring(2))), t.push({ type: "metadata-url-expanded", value: l })),
              l.match(/^ipfs:/i) && (l = sa(l)),
              t.push({ type: "metadata-url", value: l });
            let u = {};
            const h = await new It(l).send();
            h.assertOk();
            try {
              u = h.bodyJson;
            } catch (e) {
              try {
                t.push({ type: "!metadata", value: h.bodyText });
              } catch (e) {
                const r = h.body;
                return r && t.push({ type: "!metadata", value: _(r) }), { url: null, linkage: t };
              }
              return { url: null, linkage: t };
            }
            if (!u) return t.push({ type: "!metadata", value: "" }), { url: null, linkage: t };
            t.push({ type: "metadata", value: JSON.stringify(u) });
            let d = u.image;
            if ("string" != typeof d) return t.push({ type: "!imageUrl", value: "" }), { url: null, linkage: t };
            if (d.match(/^(https:\/\/|data:)/i));
            else {
              if (null == d.match(aa)) return t.push({ type: "!imageUrl-ipfs", value: d }), { url: null, linkage: t };
              t.push({ type: "imageUrl-ipfs", value: d }), (d = sa(d));
            }
            return t.push({ type: "url", value: d }), { linkage: t, url: d };
          }
        }
      }
    } catch (t) {}
    return { linkage: t, url: null };
  }
  static async getEnsAddress(t) {
    const e = await t.getNetwork(),
      r = e.getPlugin("org.ethers.plugins.network.Ens");
    return (
      k(r, "network does not support ENS", "UNSUPPORTED_OPERATION", {
        operation: "getEnsAddress",
        info: { network: e },
      }),
      r.address
    );
  }
  static async #_t(t, e) {
    const r = await ca.getEnsAddress(t);
    try {
      const n = new ra(r, ["function resolver(bytes32) view returns (address)"], t),
        s = await n.resolver(Dn(e), { enableCcipRead: !0 });
      return s === sr ? null : s;
    } catch (t) {
      throw t;
    }
    return null;
  }
  static async fromName(t, e) {
    let r = e;
    for (;;) {
      if ("" === r || "." === r) return null;
      if ("eth" !== e && "eth" === r) return null;
      const n = await ca.#_t(t, r);
      if (null != n) {
        const s = new ca(t, n, e);
        return r === e || (await s.supportsWildcard()) ? s : null;
      }
      r = r.split(".").slice(1).join(".");
    }
  }
}
const la = BigInt(0);
function ua(t, e) {
  return function (r) {
    return null == r ? e : t(r);
  };
}
function ha(t, e) {
  return (r) => {
    if (e && null == r) return null;
    if (!Array.isArray(r)) throw new Error("not an array");
    return r.map((e) => t(e));
  };
}
function da(t, e) {
  return (r) => {
    const n = {};
    for (const s in t) {
      let i = s;
      if (e && s in e && !(i in r))
        for (const t of e[s])
          if (t in r) {
            i = t;
            break;
          }
      try {
        const e = t[s](r[i]);
        void 0 !== e && (n[s] = e);
      } catch (t) {
        k(!1, `invalid value for value.${s} (${t instanceof Error ? t.message : "not-an-error"})`, "BAD_DATA", {
          value: r,
        });
      }
    }
    return n;
  };
}
function fa(t) {
  return E(A(t, !0), "invalid data", "value", t), t;
}
function pa(t) {
  return E(A(t, 32), "invalid hash", "value", t), t;
}
const ga = da(
  {
    address: Ar,
    blockHash: pa,
    blockNumber: Z,
    data: fa,
    index: Z,
    removed: ua(function (t) {
      switch (t) {
        case !0:
        case "true":
          return !0;
        case !1:
        case "false":
          return !1;
      }
      E(!1, `invalid boolean; ${JSON.stringify(t)}`, "value", t);
    }, !1),
    topics: ha(pa),
    transactionHash: pa,
    transactionIndex: Z,
  },
  { index: ["logIndex"] }
);
const ma = da(
  {
    hash: ua(pa),
    parentHash: pa,
    parentBeaconBlockRoot: ua(pa, null),
    number: Z,
    timestamp: Z,
    nonce: ua(fa),
    difficulty: q,
    gasLimit: q,
    gasUsed: q,
    stateRoot: ua(pa, null),
    receiptsRoot: ua(pa, null),
    blobGasUsed: ua(q, null),
    excessBlobGas: ua(q, null),
    miner: ua(Ar),
    prevRandao: ua(pa, null),
    extraData: fa,
    baseFeePerGas: ua(q),
  },
  { prevRandao: ["mixHash"] }
);
const ya = da(
  {
    transactionIndex: Z,
    blockNumber: Z,
    transactionHash: pa,
    address: Ar,
    topics: ha(pa),
    data: fa,
    index: Z,
    blockHash: pa,
  },
  { index: ["logIndex"] }
);
const ba = da(
  {
    to: ua(Ar, null),
    from: ua(Ar, null),
    contractAddress: ua(Ar, null),
    index: Z,
    root: ua(_),
    gasUsed: q,
    blobGasUsed: ua(q, null),
    logsBloom: ua(fa),
    blockHash: pa,
    hash: pa,
    logs: ha(function (t) {
      return ya(t);
    }),
    blockNumber: Z,
    cumulativeGasUsed: q,
    effectiveGasPrice: ua(q),
    blobGasPrice: ua(q, null),
    status: ua(Z),
    type: ua(Z, 0),
  },
  { effectiveGasPrice: ["gasPrice"], hash: ["transactionHash"], index: ["transactionIndex"] }
);
function wa(t) {
  t.to && q(t.to) === la && (t.to = "0x0000000000000000000000000000000000000000");
  const e = da(
    {
      hash: pa,
      index: ua(Z, void 0),
      type: (t) => ("0x" === t || null == t ? 0 : Z(t)),
      accessList: ua(cn, null),
      blobVersionedHashes: ua(ha(pa, !0), null),
      authorizationList: ua(
        ha((t) => {
          let e;
          if (t.signature) e = t.signature;
          else {
            let r = t.yParity;
            "0x1b" === r ? (r = 0) : "0x1c" === r && (r = 1), (e = Object.assign({}, t, { yParity: r }));
          }
          return { address: Ar(t.address), chainId: q(t.chainId), nonce: q(t.nonce), signature: kr.from(e) };
        }, !1),
        null
      ),
      blockHash: ua(pa, null),
      blockNumber: ua(Z, null),
      transactionIndex: ua(Z, null),
      from: Ar,
      gasPrice: ua(q),
      maxPriorityFeePerGas: ua(q),
      maxFeePerGas: ua(q),
      maxFeePerBlobGas: ua(q, null),
      gasLimit: q,
      to: ua(Ar, null),
      value: q,
      nonce: Z,
      data: fa,
      creates: ua(Ar, null),
      chainId: ua(q, null),
    },
    { data: ["input"], gasLimit: ["gas"], index: ["transactionIndex"] }
  )(t);
  if (
    (null == e.to && null == e.creates && (e.creates = Cr(e)),
    (1 !== t.type && 2 !== t.type) || null != t.accessList || (e.accessList = []),
    t.signature ? (e.signature = kr.from(t.signature)) : (e.signature = kr.from(t)),
    null == e.chainId)
  ) {
    const t = e.signature.legacyChainId;
    null != t && (e.chainId = t);
  }
  return e.blockHash && q(e.blockHash) === la && (e.blockHash = null), e;
}
class va {
  name;
  constructor(t) {
    m(this, { name: t });
  }
  clone() {
    return new va(this.name);
  }
}
class ka extends va {
  effectiveBlock;
  txBase;
  txCreate;
  txDataZero;
  txDataNonzero;
  txAccessListStorageKey;
  txAccessListAddress;
  constructor(t, e) {
    null == t && (t = 0), super(`org.ethers.network.plugins.GasCost#${t || 0}`);
    const r = { effectiveBlock: t };
    function n(t, n) {
      let s = (e || {})[t];
      null == s && (s = n), E("number" == typeof s, `invalud value for ${t}`, "costs", e), (r[t] = s);
    }
    n("txBase", 21e3),
      n("txCreate", 32e3),
      n("txDataZero", 4),
      n("txDataNonzero", 16),
      n("txAccessListStorageKey", 1900),
      n("txAccessListAddress", 2400),
      m(this, r);
  }
  clone() {
    return new ka(this.effectiveBlock, this);
  }
}
class Ea extends va {
  address;
  targetNetwork;
  constructor(t, e) {
    super("org.ethers.plugins.network.Ens"),
      m(this, { address: t || "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e", targetNetwork: null == e ? 1 : e });
  }
  clone() {
    return new Ea(this.address, this.targetNetwork);
  }
}
class Pa extends va {
  #Ft;
  get feeDataFunc() {
    return this.#Ft;
  }
  constructor(t) {
    super("org.ethers.plugins.network.FeeData"), (this.#Ft = t);
  }
  async getFeeData(t) {
    return await this.#Ft(t);
  }
  clone() {
    return new Pa(this.#Ft);
  }
}
class Na extends va {
  #c;
  #Ut;
  get url() {
    return this.#c;
  }
  get processFunc() {
    return this.#Ut;
  }
  constructor(t, e) {
    super("org.ethers.plugins.network.FetchUrlFeeDataPlugin"), (this.#c = t), (this.#Ut = e);
  }
  clone() {
    return this;
  }
}
const Ra = new Map();
class Ta {
  #Lt;
  #rt;
  #Bt;
  constructor(t, e) {
    (this.#Lt = t), (this.#rt = q(e)), (this.#Bt = new Map());
  }
  toJSON() {
    return { name: this.name, chainId: String(this.chainId) };
  }
  get name() {
    return this.#Lt;
  }
  set name(t) {
    this.#Lt = t;
  }
  get chainId() {
    return this.#rt;
  }
  set chainId(t) {
    this.#rt = q(t, "chainId");
  }
  matches(t) {
    if (null == t) return !1;
    if ("string" == typeof t) {
      try {
        return this.chainId === q(t);
      } catch (t) {}
      return this.name === t;
    }
    if ("number" == typeof t || "bigint" == typeof t) {
      try {
        return this.chainId === q(t);
      } catch (t) {}
      return !1;
    }
    if ("object" == typeof t) {
      if (null != t.chainId) {
        try {
          return this.chainId === q(t.chainId);
        } catch (t) {}
        return !1;
      }
      return null != t.name && this.name === t.name;
    }
    return !1;
  }
  get plugins() {
    return Array.from(this.#Bt.values());
  }
  attachPlugin(t) {
    if (this.#Bt.get(t.name)) throw new Error(`cannot replace existing plugin: ${t.name} `);
    return this.#Bt.set(t.name, t.clone()), this;
  }
  getPlugin(t) {
    return this.#Bt.get(t) || null;
  }
  getPlugins(t) {
    return this.plugins.filter((e) => e.name.split("#")[0] === t);
  }
  clone() {
    const t = new Ta(this.name, this.chainId);
    return (
      this.plugins.forEach((e) => {
        t.attachPlugin(e.clone());
      }),
      t
    );
  }
  computeIntrinsicGas(t) {
    const e = this.getPlugin("org.ethers.plugins.network.GasCost") || new ka();
    let r = e.txBase;
    if ((null == t.to && (r += e.txCreate), t.data))
      for (let n = 2; n < t.data.length; n += 2)
        "00" === t.data.substring(n, n + 2) ? (r += e.txDataZero) : (r += e.txDataNonzero);
    if (t.accessList) {
      const n = cn(t.accessList);
      for (const t in n) r += e.txAccessListAddress + e.txAccessListStorageKey * n[t].storageKeys.length;
    }
    return r;
  }
  static from(t) {
    if (
      ((function () {
        if (Ia) return;
        function t(t, e, r) {
          const n = function () {
            const n = new Ta(t, e);
            return (
              null != r.ensNetwork && n.attachPlugin(new Ea(null, r.ensNetwork)),
              n.attachPlugin(new ka()),
              (r.plugins || []).forEach((t) => {
                n.attachPlugin(t);
              }),
              n
            );
          };
          Ta.register(t, n),
            Ta.register(e, n),
            r.altNames &&
              r.altNames.forEach((t) => {
                Ta.register(t, n);
              });
        }
        (Ia = !0),
          t("mainnet", 1, { ensNetwork: 1, altNames: ["homestead"] }),
          t("ropsten", 3, { ensNetwork: 3 }),
          t("rinkeby", 4, { ensNetwork: 4 }),
          t("goerli", 5, { ensNetwork: 5 }),
          t("kovan", 42, { ensNetwork: 42 }),
          t("sepolia", 11155111, { ensNetwork: 11155111 }),
          t("holesky", 17e3, { ensNetwork: 17e3 }),
          t("classic", 61, {}),
          t("classicKotti", 6, {}),
          t("arbitrum", 42161, { ensNetwork: 1 }),
          t("arbitrum-goerli", 421613, {}),
          t("arbitrum-sepolia", 421614, {}),
          t("base", 8453, { ensNetwork: 1 }),
          t("base-goerli", 84531, {}),
          t("base-sepolia", 84532, {}),
          t("bnb", 56, { ensNetwork: 1 }),
          t("bnbt", 97, {}),
          t("linea", 59144, { ensNetwork: 1 }),
          t("linea-goerli", 59140, {}),
          t("linea-sepolia", 59141, {}),
          t("matic", 137, { ensNetwork: 1, plugins: [xa("https://gasstation.polygon.technology/v2")] }),
          t("matic-amoy", 80002, {}),
          t("matic-mumbai", 80001, {
            altNames: ["maticMumbai", "maticmum"],
            plugins: [xa("https://gasstation-testnet.polygon.technology/v2")],
          }),
          t("optimism", 10, { ensNetwork: 1, plugins: [] }),
          t("optimism-goerli", 420, {}),
          t("optimism-sepolia", 11155420, {}),
          t("xdai", 100, { ensNetwork: 1 });
      })(),
      null == t)
    )
      return Ta.from("mainnet");
    if (("number" == typeof t && (t = BigInt(t)), "string" == typeof t || "bigint" == typeof t)) {
      const e = Ra.get(t);
      if (e) return e();
      if ("bigint" == typeof t) return new Ta("unknown", t);
      E(!1, "unknown network", "network", t);
    }
    if ("function" == typeof t.clone) {
      return t.clone();
    }
    if ("object" == typeof t) {
      E(
        "string" == typeof t.name && "number" == typeof t.chainId,
        "invalid network object name or chainId",
        "network",
        t
      );
      const e = new Ta(t.name, t.chainId);
      return (t.ensAddress || null != t.ensNetwork) && e.attachPlugin(new Ea(t.ensAddress, t.ensNetwork)), e;
    }
    E(!1, "invalid network", "network", t);
  }
  static register(t, e) {
    "number" == typeof t && (t = BigInt(t));
    const r = Ra.get(t);
    r && E(!1, `conflicting network for ${JSON.stringify(r.name)}`, "nameOrChainId", t), Ra.set(t, e);
  }
}
function Oa(t, e) {
  const r = String(t);
  if (!r.match(/^[0-9.]+$/)) throw new Error(`invalid gwei value: ${t}`);
  const n = r.split(".");
  if ((1 === n.length && n.push(""), 2 !== n.length)) throw new Error(`invalid gwei value: ${t}`);
  for (; n[1].length < e; ) n[1] += "0";
  if (n[1].length > 9) {
    let t = BigInt(n[1].substring(0, 9));
    n[1].substring(9).match(/^0+$/) || t++, (n[1] = t.toString());
  }
  return BigInt(n[0] + n[1]);
}
function xa(t) {
  return new Na(t, async (t, e, r) => {
    let n;
    r.setHeader("User-Agent", "ethers");
    try {
      const [e, s] = await Promise.all([r.send(), t()]);
      n = e;
      const i = n.bodyJson.standard;
      return { gasPrice: s.gasPrice, maxFeePerGas: Oa(i.maxFee, 9), maxPriorityFeePerGas: Oa(i.maxPriorityFee, 9) };
    } catch (t) {
      k(!1, `error encountered with polygon gas station (${JSON.stringify(r.url)})`, "SERVER_ERROR", {
        request: r,
        response: n,
        error: t,
      });
    }
  });
}
let Ia = !1;
function Aa(t) {
  return JSON.parse(JSON.stringify(t));
}
class Sa {
  #Dt;
  #Gt;
  #$t;
  #Mt;
  constructor(t) {
    (this.#Dt = t), (this.#Gt = null), (this.#$t = 4e3), (this.#Mt = -2);
  }
  get pollingInterval() {
    return this.#$t;
  }
  set pollingInterval(t) {
    this.#$t = t;
  }
  async #jt() {
    try {
      const t = await this.#Dt.getBlockNumber();
      if (-2 === this.#Mt) return void (this.#Mt = t);
      if (t !== this.#Mt) {
        for (let e = this.#Mt + 1; e <= t; e++) {
          if (null == this.#Gt) return;
          await this.#Dt.emit("block", e);
        }
        this.#Mt = t;
      }
    } catch (t) {}
    null != this.#Gt && (this.#Gt = this.#Dt._setTimeout(this.#jt.bind(this), this.#$t));
  }
  start() {
    this.#Gt || ((this.#Gt = this.#Dt._setTimeout(this.#jt.bind(this), this.#$t)), this.#jt());
  }
  stop() {
    this.#Gt && (this.#Dt._clearTimeout(this.#Gt), (this.#Gt = null));
  }
  pause(t) {
    this.stop(), t && (this.#Mt = -2);
  }
  resume() {
    this.start();
  }
}
class Ca {
  #Dt;
  #jt;
  #zt;
  constructor(t) {
    (this.#Dt = t),
      (this.#zt = !1),
      (this.#jt = (t) => {
        this._poll(t, this.#Dt);
      });
  }
  async _poll(t, e) {
    throw new Error("sub-classes must override this");
  }
  start() {
    this.#zt || ((this.#zt = !0), this.#jt(-2), this.#Dt.on("block", this.#jt));
  }
  stop() {
    this.#zt && ((this.#zt = !1), this.#Dt.off("block", this.#jt));
  }
  pause(t) {
    this.stop();
  }
  resume() {
    this.start();
  }
}
class _a extends Ca {
  #Vt;
  #Kt;
  constructor(t, e) {
    super(t), (this.#Vt = e), (this.#Kt = -2);
  }
  pause(t) {
    t && (this.#Kt = -2), super.pause(t);
  }
  async _poll(t, e) {
    const r = await e.getBlock(this.#Vt);
    null != r &&
      (-2 === this.#Kt
        ? (this.#Kt = r.number)
        : r.number > this.#Kt && (e.emit(this.#Vt, r.number), (this.#Kt = r.number)));
  }
}
class Fa extends Ca {
  #It;
  constructor(t, e) {
    super(t), (this.#It = Aa(e));
  }
  async _poll(t, e) {
    throw new Error("@TODO");
  }
}
class Ua extends Ca {
  #Ht;
  constructor(t, e) {
    super(t), (this.#Ht = e);
  }
  async _poll(t, e) {
    const r = await e.getTransactionReceipt(this.#Ht);
    r && e.emit(this.#Ht, r);
  }
}
class La {
  #Dt;
  #It;
  #Gt;
  #zt;
  #Mt;
  constructor(t, e) {
    (this.#Dt = t), (this.#It = Aa(e)), (this.#Gt = this.#jt.bind(this)), (this.#zt = !1), (this.#Mt = -2);
  }
  async #jt(t) {
    if (-2 === this.#Mt) return;
    const e = Aa(this.#It);
    (e.fromBlock = this.#Mt + 1), (e.toBlock = t);
    const r = await this.#Dt.getLogs(e);
    if (0 !== r.length) for (const t of r) this.#Dt.emit(this.#It, t), (this.#Mt = t.blockNumber);
    else this.#Mt < t - 60 && (this.#Mt = t - 60);
  }
  start() {
    this.#zt ||
      ((this.#zt = !0),
      -2 === this.#Mt &&
        this.#Dt.getBlockNumber().then((t) => {
          this.#Mt = t;
        }),
      this.#Dt.on("block", this.#Gt));
  }
  stop() {
    this.#zt && ((this.#zt = !1), this.#Dt.off("block", this.#Gt));
  }
  pause(t) {
    this.stop(), t && (this.#Mt = -2);
  }
  resume() {
    this.start();
  }
}
const Ba = BigInt(2);
function Da(t) {
  return t && "function" == typeof t.then;
}
function Ga(t, e) {
  return (
    t +
    ":" +
    JSON.stringify(e, (t, e) => {
      if (null == e) return "null";
      if ("bigint" == typeof e) return `bigint:${e.toString()}`;
      if ("string" == typeof e) return e.toLowerCase();
      if ("object" == typeof e && !Array.isArray(e)) {
        const t = Object.keys(e);
        return t.sort(), t.reduce((t, r) => ((t[r] = e[r]), t), {});
      }
      return e;
    })
  );
}
class $a {
  name;
  constructor(t) {
    m(this, { name: t });
  }
  start() {}
  stop() {}
  pause(t) {}
  resume() {}
}
function Ma(t) {
  return (t = Array.from(new Set(t).values())).sort(), t;
}
async function ja(t, e) {
  if (null == t) throw new Error("invalid event");
  if ((Array.isArray(t) && (t = { topics: t }), "string" == typeof t))
    switch (t) {
      case "block":
      case "debug":
      case "error":
      case "finalized":
      case "network":
      case "pending":
      case "safe":
        return { type: t, tag: t };
    }
  if (A(t, 32)) {
    const e = t.toLowerCase();
    return { type: "transaction", tag: Ga("tx", { hash: e }), hash: e };
  }
  if (t.orphan) {
    const e = t;
    return { type: "orphan", tag: Ga("orphan", e), filter: ((r = e), JSON.parse(JSON.stringify(r))) };
  }
  var r;
  if (t.address || t.topics) {
    const r = t,
      n = {
        topics: (r.topics || []).map((t) =>
          null == t ? null : Array.isArray(t) ? Ma(t.map((t) => t.toLowerCase())) : t.toLowerCase()
        ),
      };
    if (r.address) {
      const t = [],
        s = [],
        i = (r) => {
          A(r)
            ? t.push(r)
            : s.push(
                (async () => {
                  t.push(await Br(r, e));
                })()
              );
        };
      Array.isArray(r.address) ? r.address.forEach(i) : i(r.address),
        s.length && (await Promise.all(s)),
        (n.address = Ma(t.map((t) => t.toLowerCase())));
    }
    return { filter: n, tag: Ga("event", n), type: "event" };
  }
  E(!1, "unknown ProviderEvent", "event", t);
}
function za() {
  return new Date().getTime();
}
const Va = { cacheTimeout: 250, pollingInterval: 4e3 };
class Ka {
  #qt;
  #Bt;
  #Jt;
  #Wt;
  #Yt;
  #Zt;
  #Xt;
  #Qt;
  #te;
  #ee;
  #re;
  #q;
  constructor(t, e) {
    if (((this.#q = Object.assign({}, Va, e || {})), "any" === t)) (this.#Zt = !0), (this.#Yt = null);
    else if (t) {
      const e = Ta.from(t);
      (this.#Zt = !1),
        (this.#Yt = Promise.resolve(e)),
        setTimeout(() => {
          this.emit("network", e, null);
        }, 0);
    } else (this.#Zt = !1), (this.#Yt = null);
    (this.#Qt = -1),
      (this.#Xt = new Map()),
      (this.#qt = new Map()),
      (this.#Bt = new Map()),
      (this.#Jt = null),
      (this.#Wt = !1),
      (this.#te = 1),
      (this.#ee = new Map()),
      (this.#re = !1);
  }
  get pollingInterval() {
    return this.#q.pollingInterval;
  }
  get provider() {
    return this;
  }
  get plugins() {
    return Array.from(this.#Bt.values());
  }
  attachPlugin(t) {
    if (this.#Bt.get(t.name)) throw new Error(`cannot replace existing plugin: ${t.name} `);
    return this.#Bt.set(t.name, t.connect(this)), this;
  }
  getPlugin(t) {
    return this.#Bt.get(t) || null;
  }
  get disableCcipRead() {
    return this.#re;
  }
  set disableCcipRead(t) {
    this.#re = !!t;
  }
  async #ne(t) {
    const e = this.#q.cacheTimeout;
    if (e < 0) return await this._perform(t);
    const r = Ga(t.method, t);
    let n = this.#Xt.get(r);
    return (
      n ||
        ((n = this._perform(t)),
        this.#Xt.set(r, n),
        setTimeout(() => {
          this.#Xt.get(r) === n && this.#Xt.delete(r);
        }, e)),
      await n
    );
  }
  async ccipReadFetch(t, e, r) {
    if (this.disableCcipRead || 0 === r.length || null == t.to) return null;
    const n = t.to.toLowerCase(),
      s = e.toLowerCase(),
      i = [];
    for (let e = 0; e < r.length; e++) {
      const a = r[e],
        o = a.replace("{sender}", n).replace("{data}", s),
        c = new It(o);
      -1 === a.indexOf("{data}") && (c.body = { data: s, sender: n }),
        this.emit("debug", { action: "sendCcipReadFetchRequest", request: c, index: e, urls: r });
      let l,
        u = "unknown error";
      try {
        l = await c.send();
      } catch (t) {
        i.push(t.message),
          this.emit("debug", { action: "receiveCcipReadFetchError", request: c, result: { error: t } });
        continue;
      }
      try {
        const t = l.bodyJson;
        if (t.data) return this.emit("debug", { action: "receiveCcipReadFetchResult", request: c, result: t }), t.data;
        t.message && (u = t.message),
          this.emit("debug", { action: "receiveCcipReadFetchError", request: c, result: t });
      } catch (t) {}
      k(l.statusCode < 400 || l.statusCode >= 500, `response not found during CCIP fetch: ${u}`, "OFFCHAIN_FAULT", {
        reason: "404_MISSING_RESOURCE",
        transaction: t,
        info: { url: a, errorMessage: u },
      }),
        i.push(u);
    }
    k(!1, `error encountered during CCIP fetch: ${i.map((t) => JSON.stringify(t)).join(", ")}`, "OFFCHAIN_FAULT", {
      reason: "500_SERVER_ERROR",
      transaction: t,
      info: { urls: r, errorMessages: i },
    });
  }
  _wrapBlock(t, e) {
    return new Ei(
      (function (t) {
        const e = ma(t);
        return (e.transactions = t.transactions.map((t) => ("string" == typeof t ? t : wa(t)))), e;
      })(t),
      this
    );
  }
  _wrapLog(t, e) {
    return new Pi(
      (function (t) {
        return ga(t);
      })(t),
      this
    );
  }
  _wrapTransactionReceipt(t, e) {
    return new Ni(
      (function (t) {
        return ba(t);
      })(t),
      this
    );
  }
  _wrapTransactionResponse(t, e) {
    return new Ri(wa(t), this);
  }
  _detectNetwork() {
    k(!1, "sub-classes must implement this", "UNSUPPORTED_OPERATION", { operation: "_detectNetwork" });
  }
  async _perform(t) {
    k(!1, `unsupported method: ${t.method}`, "UNSUPPORTED_OPERATION", { operation: t.method, info: t });
  }
  async getBlockNumber() {
    const t = Z(await this.#ne({ method: "getBlockNumber" }), "%response");
    return this.#Qt >= 0 && (this.#Qt = t), t;
  }
  _getAddress(t) {
    return Br(t, this);
  }
  _getBlockTag(t) {
    if (null == t) return "latest";
    switch (t) {
      case "earliest":
        return "0x0";
      case "finalized":
      case "latest":
      case "pending":
      case "safe":
        return t;
    }
    return A(t)
      ? A(t, 32)
        ? t
        : et(t)
      : ("bigint" == typeof t && (t = Z(t, "blockTag")),
        "number" == typeof t
          ? t >= 0
            ? et(t)
            : this.#Qt >= 0
            ? et(this.#Qt + t)
            : this.getBlockNumber().then((e) => et(e + t))
          : void E(!1, "invalid blockTag", "blockTag", t));
  }
  _getFilter(t) {
    const e = (t.topics || []).map((t) =>
        null == t ? null : Array.isArray(t) ? Ma(t.map((t) => t.toLowerCase())) : t.toLowerCase()
      ),
      r = "blockHash" in t ? t.blockHash : void 0,
      n = (t, n, s) => {
        let i;
        switch (t.length) {
          case 0:
            break;
          case 1:
            i = t[0];
            break;
          default:
            t.sort(), (i = t);
        }
        if (r && (null != n || null != s)) throw new Error("invalid filter");
        const a = {};
        return (
          i && (a.address = i),
          e.length && (a.topics = e),
          n && (a.fromBlock = n),
          s && (a.toBlock = s),
          r && (a.blockHash = r),
          a
        );
      };
    let s,
      i,
      a = [];
    if (t.address)
      if (Array.isArray(t.address)) for (const e of t.address) a.push(this._getAddress(e));
      else a.push(this._getAddress(t.address));
    return (
      "fromBlock" in t && (s = this._getBlockTag(t.fromBlock)),
      "toBlock" in t && (i = this._getBlockTag(t.toBlock)),
      a.filter((t) => "string" != typeof t).length ||
      (null != s && "string" != typeof s) ||
      (null != i && "string" != typeof i)
        ? Promise.all([Promise.all(a), s, i]).then((t) => n(t[0], t[1], t[2]))
        : n(a, s, i)
    );
  }
  _getTransactionRequest(t) {
    const e = ki(t),
      r = [];
    if (
      (["to", "from"].forEach((t) => {
        if (null == e[t]) return;
        const n = Br(e[t], this);
        Da(n)
          ? r.push(
              (async function () {
                e[t] = await n;
              })()
            )
          : (e[t] = n);
      }),
      null != e.blockTag)
    ) {
      const t = this._getBlockTag(e.blockTag);
      Da(t)
        ? r.push(
            (async function () {
              e.blockTag = await t;
            })()
          )
        : (e.blockTag = t);
    }
    return r.length
      ? (async function () {
          return await Promise.all(r), e;
        })()
      : e;
  }
  async getNetwork() {
    if (null == this.#Yt) {
      const t = (async () => {
        try {
          const t = await this._detectNetwork();
          return this.emit("network", t, null), t;
        } catch (e) {
          throw (this.#Yt === t && (this.#Yt = null), e);
        }
      })();
      return (this.#Yt = t), (await t).clone();
    }
    const t = this.#Yt,
      [e, r] = await Promise.all([t, this._detectNetwork()]);
    return (
      e.chainId !== r.chainId &&
        (this.#Zt
          ? (this.emit("network", r, e), this.#Yt === t && (this.#Yt = Promise.resolve(r)))
          : k(!1, `network changed: ${e.chainId} => ${r.chainId} `, "NETWORK_ERROR", { event: "changed" })),
      e.clone()
    );
  }
  async getFeeData() {
    const t = await this.getNetwork(),
      e = async () => {
        const {
          _block: e,
          gasPrice: r,
          priorityFee: n,
        } = await g({
          _block: this.#se("latest", !1),
          gasPrice: (async () => {
            try {
              return q(await this.#ne({ method: "getGasPrice" }), "%response");
            } catch (t) {}
            return null;
          })(),
          priorityFee: (async () => {
            try {
              return q(await this.#ne({ method: "getPriorityFee" }), "%response");
            } catch (t) {}
            return null;
          })(),
        });
        let s = null,
          i = null;
        const a = this._wrapBlock(e, t);
        return (
          a && a.baseFeePerGas && ((i = null != n ? n : BigInt("1000000000")), (s = a.baseFeePerGas * Ba + i)),
          new vi(r, s, i)
        );
      },
      r = t.getPlugin("org.ethers.plugins.network.FetchUrlFeeDataPlugin");
    if (r) {
      const t = new It(r.url),
        n = await r.processFunc(e, this, t);
      return new vi(n.gasPrice, n.maxFeePerGas, n.maxPriorityFeePerGas);
    }
    return await e();
  }
  async estimateGas(t) {
    let e = this._getTransactionRequest(t);
    return Da(e) && (e = await e), q(await this.#ne({ method: "estimateGas", transaction: e }), "%response");
  }
  async #ie(t, e, r) {
    k(r < 10, "CCIP read exceeded maximum redirections", "OFFCHAIN_FAULT", {
      reason: "TOO_MANY_REDIRECTS",
      transaction: Object.assign({}, t, { blockTag: e, enableCcipRead: !0 }),
    });
    const n = ki(t);
    try {
      return _(await this._perform({ method: "call", transaction: n, blockTag: e }));
    } catch (t) {
      if (
        !this.disableCcipRead &&
        w(t) &&
        t.data &&
        r >= 0 &&
        "latest" === e &&
        null != n.to &&
        "0x556f1830" === L(t.data, 0, 4)
      ) {
        const s = t.data,
          i = await Br(n.to, this);
        let a;
        try {
          a = (function (t) {
            const e = { sender: "", urls: [], calldata: "", selector: "", extraData: "", errorArgs: [] };
            k(U(t) >= 160, "insufficient OffchainLookup data", "OFFCHAIN_FAULT", {
              reason: "insufficient OffchainLookup data",
            });
            const r = L(t, 0, 32);
            k(L(r, 0, 12) === L(Xa, 0, 12), "corrupt OffchainLookup sender", "OFFCHAIN_FAULT", {
              reason: "corrupt OffchainLookup sender",
            }),
              (e.sender = L(r, 12));
            try {
              const r = [],
                n = Z(L(t, 32, 64)),
                s = Z(L(t, n, n + 32)),
                i = L(t, n + 32);
              for (let t = 0; t < s; t++) {
                const e = Ha(i, 32 * t);
                if (null == e) throw new Error("abort");
                r.push(e);
              }
              e.urls = r;
            } catch (t) {
              k(!1, "corrupt OffchainLookup urls", "OFFCHAIN_FAULT", { reason: "corrupt OffchainLookup urls" });
            }
            try {
              const r = qa(t, 64);
              if (null == r) throw new Error("abort");
              e.calldata = r;
            } catch (t) {
              k(!1, "corrupt OffchainLookup calldata", "OFFCHAIN_FAULT", { reason: "corrupt OffchainLookup calldata" });
            }
            k(L(t, 100, 128) === L(Xa, 0, 28), "corrupt OffchainLookup callbaackSelector", "OFFCHAIN_FAULT", {
              reason: "corrupt OffchainLookup callbaackSelector",
            }),
              (e.selector = L(t, 96, 100));
            try {
              const r = qa(t, 128);
              if (null == r) throw new Error("abort");
              e.extraData = r;
            } catch (t) {
              k(!1, "corrupt OffchainLookup extraData", "OFFCHAIN_FAULT", {
                reason: "corrupt OffchainLookup extraData",
              });
            }
            return (e.errorArgs = "sender,urls,calldata,selector,extraData".split(/,/).map((t) => e[t])), e;
          })(L(t.data, 4));
        } catch (t) {
          k(!1, t.message, "OFFCHAIN_FAULT", { reason: "BAD_DATA", transaction: n, info: { data: s } });
        }
        k(a.sender.toLowerCase() === i.toLowerCase(), "CCIP Read sender mismatch", "CALL_EXCEPTION", {
          action: "call",
          data: s,
          reason: "OffchainLookup",
          transaction: n,
          invocation: null,
          revert: {
            signature: "OffchainLookup(address,string[],bytes,bytes4,bytes)",
            name: "OffchainLookup",
            args: a.errorArgs,
          },
        });
        const o = await this.ccipReadFetch(n, a.calldata, a.urls);
        k(null != o, "CCIP Read failed to fetch data", "OFFCHAIN_FAULT", {
          reason: "FETCH_FAILED",
          transaction: n,
          info: { data: t.data, errorArgs: a.errorArgs },
        });
        const c = { to: i, data: F([a.selector, Za([o, a.extraData])]) };
        this.emit("debug", { action: "sendCcipReadCall", transaction: c });
        try {
          const t = await this.#ie(c, e, r + 1);
          return (
            this.emit("debug", { action: "receiveCcipReadCallResult", transaction: Object.assign({}, c), result: t }), t
          );
        } catch (t) {
          throw (
            (this.emit("debug", { action: "receiveCcipReadCallError", transaction: Object.assign({}, c), error: t }), t)
          );
        }
      }
      throw t;
    }
  }
  async #ae(t) {
    const { value: e } = await g({ network: this.getNetwork(), value: t });
    return e;
  }
  async call(t) {
    const { tx: e, blockTag: r } = await g({
      tx: this._getTransactionRequest(t),
      blockTag: this._getBlockTag(t.blockTag),
    });
    return await this.#ae(this.#ie(e, r, t.enableCcipRead ? 0 : -1));
  }
  async #oe(t, e, r) {
    let n = this._getAddress(e),
      s = this._getBlockTag(r);
    return (
      ("string" == typeof n && "string" == typeof s) || ([n, s] = await Promise.all([n, s])),
      await this.#ae(this.#ne(Object.assign(t, { address: n, blockTag: s })))
    );
  }
  async getBalance(t, e) {
    return q(await this.#oe({ method: "getBalance" }, t, e), "%response");
  }
  async getTransactionCount(t, e) {
    return Z(await this.#oe({ method: "getTransactionCount" }, t, e), "%response");
  }
  async getCode(t, e) {
    return _(await this.#oe({ method: "getCode" }, t, e));
  }
  async getStorage(t, e, r) {
    const n = q(e, "position");
    return _(await this.#oe({ method: "getStorage", position: n }, t, r));
  }
  async broadcastTransaction(t) {
    const {
        blockNumber: e,
        hash: r,
        network: n,
      } = await g({
        blockNumber: this.getBlockNumber(),
        hash: this._perform({ method: "broadcastTransaction", signedTransaction: t }),
        network: this.getNetwork(),
      }),
      s = In.from(t);
    if (s.hash !== r) throw new Error("@TODO: the returned hash did not match");
    return this._wrapTransactionResponse(s, n).replaceableTransaction(e);
  }
  async #se(t, e) {
    if (A(t, 32)) return await this.#ne({ method: "getBlock", blockHash: t, includeTransactions: e });
    let r = this._getBlockTag(t);
    return (
      "string" != typeof r && (r = await r), await this.#ne({ method: "getBlock", blockTag: r, includeTransactions: e })
    );
  }
  async getBlock(t, e) {
    const { network: r, params: n } = await g({ network: this.getNetwork(), params: this.#se(t, !!e) });
    return null == n ? null : this._wrapBlock(n, r);
  }
  async getTransaction(t) {
    const { network: e, params: r } = await g({
      network: this.getNetwork(),
      params: this.#ne({ method: "getTransaction", hash: t }),
    });
    return null == r ? null : this._wrapTransactionResponse(r, e);
  }
  async getTransactionReceipt(t) {
    const { network: e, params: r } = await g({
      network: this.getNetwork(),
      params: this.#ne({ method: "getTransactionReceipt", hash: t }),
    });
    if (null == r) return null;
    if (null == r.gasPrice && null == r.effectiveGasPrice) {
      const e = await this.#ne({ method: "getTransaction", hash: t });
      if (null == e) throw new Error("report this; could not find tx or effectiveGasPrice");
      r.effectiveGasPrice = e.gasPrice;
    }
    return this._wrapTransactionReceipt(r, e);
  }
  async getTransactionResult(t) {
    const { result: e } = await g({
      network: this.getNetwork(),
      result: this.#ne({ method: "getTransactionResult", hash: t }),
    });
    return null == e ? null : _(e);
  }
  async getLogs(t) {
    let e = this._getFilter(t);
    Da(e) && (e = await e);
    const { network: r, params: n } = await g({
      network: this.getNetwork(),
      params: this.#ne({ method: "getLogs", filter: e }),
    });
    return n.map((t) => this._wrapLog(t, r));
  }
  _getProvider(t) {
    k(!1, "provider cannot connect to target network", "UNSUPPORTED_OPERATION", { operation: "_getProvider()" });
  }
  async getResolver(t) {
    return await ca.fromName(this, t);
  }
  async getAvatar(t) {
    const e = await this.getResolver(t);
    return e ? await e.getAvatar() : null;
  }
  async resolveName(t) {
    const e = await this.getResolver(t);
    return e ? await e.getAddress() : null;
  }
  async lookupAddress(t) {
    const e = Dn((t = Ar(t)).substring(2).toLowerCase() + ".addr.reverse");
    try {
      const r = await ca.getEnsAddress(this),
        n = new ra(r, ["function resolver(bytes32) view returns (address)"], this),
        s = await n.resolver(e);
      if (null == s || s === sr) return null;
      const i = new ra(s, ["function name(bytes32) view returns (string)"], this),
        a = await i.name(e);
      return (await this.resolveName(a)) !== t ? null : a;
    } catch (t) {
      if (b(t, "BAD_DATA") && "0x" === t.value) return null;
      if (b(t, "CALL_EXCEPTION")) return null;
      throw t;
    }
    return null;
  }
  async waitForTransaction(t, e, r) {
    const n = null != e ? e : 1;
    return 0 === n
      ? this.getTransactionReceipt(t)
      : new Promise(async (e, s) => {
          let i = null;
          const a = async (r) => {
            try {
              const s = await this.getTransactionReceipt(t);
              if (null != s && r - s.blockNumber + 1 >= n) return e(s), void (i && (clearTimeout(i), (i = null)));
            } catch (t) {
              console.log("EEE", t);
            }
            this.once("block", a);
          };
          null != r &&
            (i = setTimeout(() => {
              null != i && ((i = null), this.off("block", a), s(v("timeout", "TIMEOUT", { reason: "timeout" })));
            }, r)),
            a(await this.getBlockNumber());
        });
  }
  async waitForBlock(t) {
    k(!1, "not implemented yet", "NOT_IMPLEMENTED", { operation: "waitForBlock" });
  }
  _clearTimeout(t) {
    const e = this.#ee.get(t);
    e && (e.timer && clearTimeout(e.timer), this.#ee.delete(t));
  }
  _setTimeout(t, e) {
    null == e && (e = 0);
    const r = this.#te++,
      n = () => {
        this.#ee.delete(r), t();
      };
    if (this.paused) this.#ee.set(r, { timer: null, func: n, time: e });
    else {
      const t = setTimeout(n, e);
      this.#ee.set(r, { timer: t, func: n, time: za() });
    }
    return r;
  }
  _forEachSubscriber(t) {
    for (const e of this.#qt.values()) t(e.subscriber);
  }
  _getSubscriber(t) {
    switch (t.type) {
      case "debug":
      case "error":
      case "network":
        return new $a(t.type);
      case "block": {
        const t = new Sa(this);
        return (t.pollingInterval = this.pollingInterval), t;
      }
      case "safe":
      case "finalized":
        return new _a(this, t.type);
      case "event":
        return new La(this, t.filter);
      case "transaction":
        return new Ua(this, t.hash);
      case "orphan":
        return new Fa(this, t.filter);
    }
    throw new Error(`unsupported event: ${t.type}`);
  }
  _recoverSubscriber(t, e) {
    for (const r of this.#qt.values())
      if (r.subscriber === t) {
        r.started && r.subscriber.stop(),
          (r.subscriber = e),
          r.started && e.start(),
          null != this.#Jt && e.pause(this.#Jt);
        break;
      }
  }
  async #ce(t, e) {
    let r = await ja(t, this);
    return (
      "event" === r.type &&
        e &&
        e.length > 0 &&
        !0 === e[0].removed &&
        (r = await ja({ orphan: "drop-log", log: e[0] }, this)),
      this.#qt.get(r.tag) || null
    );
  }
  async #le(t) {
    const e = await ja(t, this),
      r = e.tag;
    let n = this.#qt.get(r);
    if (!n) {
      (n = {
        subscriber: this._getSubscriber(e),
        tag: r,
        addressableMap: new WeakMap(),
        nameMap: new Map(),
        started: !1,
        listeners: [],
      }),
        this.#qt.set(r, n);
    }
    return n;
  }
  async on(t, e) {
    const r = await this.#le(t);
    return (
      r.listeners.push({ listener: e, once: !1 }),
      r.started || (r.subscriber.start(), (r.started = !0), null != this.#Jt && r.subscriber.pause(this.#Jt)),
      this
    );
  }
  async once(t, e) {
    const r = await this.#le(t);
    return (
      r.listeners.push({ listener: e, once: !0 }),
      r.started || (r.subscriber.start(), (r.started = !0), null != this.#Jt && r.subscriber.pause(this.#Jt)),
      this
    );
  }
  async emit(t, ...e) {
    const r = await this.#ce(t, e);
    if (!r || 0 === r.listeners.length) return !1;
    const n = r.listeners.length;
    return (
      (r.listeners = r.listeners.filter(({ listener: r, once: n }) => {
        const s = new ht(this, n ? null : r, t);
        try {
          r.call(this, ...e, s);
        } catch (t) {}
        return !n;
      })),
      0 === r.listeners.length && (r.started && r.subscriber.stop(), this.#qt.delete(r.tag)),
      n > 0
    );
  }
  async listenerCount(t) {
    if (t) {
      const e = await this.#ce(t);
      return e ? e.listeners.length : 0;
    }
    let e = 0;
    for (const { listeners: t } of this.#qt.values()) e += t.length;
    return e;
  }
  async listeners(t) {
    if (t) {
      const e = await this.#ce(t);
      return e ? e.listeners.map(({ listener: t }) => t) : [];
    }
    let e = [];
    for (const { listeners: t } of this.#qt.values()) e = e.concat(t.map(({ listener: t }) => t));
    return e;
  }
  async off(t, e) {
    const r = await this.#ce(t);
    if (!r) return this;
    if (e) {
      const t = r.listeners.map(({ listener: t }) => t).indexOf(e);
      t >= 0 && r.listeners.splice(t, 1);
    }
    return (e && 0 !== r.listeners.length) || (r.started && r.subscriber.stop(), this.#qt.delete(r.tag)), this;
  }
  async removeAllListeners(t) {
    if (t) {
      const { tag: e, started: r, subscriber: n } = await this.#le(t);
      r && n.stop(), this.#qt.delete(e);
    } else for (const [t, { started: e, subscriber: r }] of this.#qt) e && r.stop(), this.#qt.delete(t);
    return this;
  }
  async addListener(t, e) {
    return await this.on(t, e);
  }
  async removeListener(t, e) {
    return this.off(t, e);
  }
  get destroyed() {
    return this.#Wt;
  }
  destroy() {
    this.removeAllListeners();
    for (const t of this.#ee.keys()) this._clearTimeout(t);
    this.#Wt = !0;
  }
  get paused() {
    return null != this.#Jt;
  }
  set paused(t) {
    !!t !== this.paused && (this.paused ? this.resume() : this.pause(!1));
  }
  pause(t) {
    if (((this.#Qt = -1), null != this.#Jt)) {
      if (this.#Jt == !!t) return;
      k(!1, "cannot change pause type; resume first", "UNSUPPORTED_OPERATION", { operation: "pause" });
    }
    this._forEachSubscriber((e) => e.pause(t)), (this.#Jt = !!t);
    for (const t of this.#ee.values()) t.timer && clearTimeout(t.timer), (t.time = za() - t.time);
  }
  resume() {
    if (null != this.#Jt) {
      this._forEachSubscriber((t) => t.resume()), (this.#Jt = null);
      for (const t of this.#ee.values()) {
        let e = t.time;
        e < 0 && (e = 0), (t.time = za()), setTimeout(t.func, e);
      }
    }
  }
}
function Ha(t, e) {
  try {
    const r = qa(t, e);
    if (r) return mt(r);
  } catch (t) {}
  return null;
}
function qa(t, e) {
  if ("0x" === t) return null;
  try {
    const r = Z(L(t, e, e + 32)),
      n = Z(L(t, r, r + 32));
    return L(t, r + 32, r + 32 + n);
  } catch (t) {}
  return null;
}
function Ja(t) {
  const e = tt(t);
  if (e.length > 32) throw new Error("internal; should not happen");
  const r = new Uint8Array(32);
  return r.set(e, 32 - e.length), r;
}
function Wa(t) {
  if (t.length % 32 == 0) return t;
  const e = new Uint8Array(32 * Math.ceil(t.length / 32));
  return e.set(t), e;
}
const Ya = new Uint8Array([]);
function Za(t) {
  const e = [];
  let r = 0;
  for (let n = 0; n < t.length; n++) e.push(Ya), (r += 32);
  for (let n = 0; n < t.length; n++) {
    const s = x(t[n]);
    (e[n] = Ja(r)), e.push(Ja(s.length)), e.push(Wa(s)), (r += 32 + 32 * Math.ceil(s.length / 32));
  }
  return F(e);
}
const Xa = "0x0000000000000000000000000000000000000000000000000000000000000000";
function Qa(t, e) {
  if (t.provider) return t.provider;
  k(!1, "missing provider", "UNSUPPORTED_OPERATION", { operation: e });
}
async function to(t, e) {
  let r = ki(e);
  if ((null != r.to && (r.to = Br(r.to, t)), null != r.from)) {
    const e = r.from;
    r.from = Promise.all([t.getAddress(), Br(e, t)]).then(
      ([t, e]) => (E(t.toLowerCase() === e.toLowerCase(), "transaction from mismatch", "tx.from", e), t)
    );
  } else r.from = t.getAddress();
  return await g(r);
}
class eo {
  provider;
  constructor(t) {
    m(this, { provider: t || null });
  }
  async getNonce(t) {
    return Qa(this, "getTransactionCount").getTransactionCount(await this.getAddress(), t);
  }
  async populateCall(t) {
    return await to(this, t);
  }
  async populateTransaction(t) {
    const e = Qa(this, "populateTransaction"),
      r = await to(this, t);
    null == r.nonce && (r.nonce = await this.getNonce("pending")),
      null == r.gasLimit && (r.gasLimit = await this.estimateGas(r));
    const n = await this.provider.getNetwork();
    if (null != r.chainId) {
      E(q(r.chainId) === n.chainId, "transaction chainId mismatch", "tx.chainId", t.chainId);
    } else r.chainId = n.chainId;
    const s = null != r.maxFeePerGas || null != r.maxPriorityFeePerGas;
    if (
      (null == r.gasPrice || (2 !== r.type && !s)
        ? (0 !== r.type && 1 !== r.type) ||
          !s ||
          E(!1, "pre-eip-1559 transaction do not support maxFeePerGas/maxPriorityFeePerGas", "tx", t)
        : E(!1, "eip-1559 transaction do not support gasPrice", "tx", t),
      (2 !== r.type && null != r.type) || null == r.maxFeePerGas || null == r.maxPriorityFeePerGas)
    )
      if (0 === r.type || 1 === r.type) {
        const t = await e.getFeeData();
        k(null != t.gasPrice, "network does not support gasPrice", "UNSUPPORTED_OPERATION", {
          operation: "getGasPrice",
        }),
          null == r.gasPrice && (r.gasPrice = t.gasPrice);
      } else {
        const t = await e.getFeeData();
        if (null == r.type)
          if (null != t.maxFeePerGas && null != t.maxPriorityFeePerGas)
            if ((r.authorizationList && r.authorizationList.length ? (r.type = 4) : (r.type = 2), null != r.gasPrice)) {
              const t = r.gasPrice;
              delete r.gasPrice, (r.maxFeePerGas = t), (r.maxPriorityFeePerGas = t);
            } else
              null == r.maxFeePerGas && (r.maxFeePerGas = t.maxFeePerGas),
                null == r.maxPriorityFeePerGas && (r.maxPriorityFeePerGas = t.maxPriorityFeePerGas);
          else
            null != t.gasPrice
              ? (k(!s, "network does not support EIP-1559", "UNSUPPORTED_OPERATION", {
                  operation: "populateTransaction",
                }),
                null == r.gasPrice && (r.gasPrice = t.gasPrice),
                (r.type = 0))
              : k(!1, "failed to get consistent fee data", "UNSUPPORTED_OPERATION", { operation: "signer.getFeeData" });
        else
          (2 !== r.type && 3 !== r.type && 4 !== r.type) ||
            (null == r.maxFeePerGas && (r.maxFeePerGas = t.maxFeePerGas),
            null == r.maxPriorityFeePerGas && (r.maxPriorityFeePerGas = t.maxPriorityFeePerGas));
      }
    else r.type = 2;
    return await g(r);
  }
  async populateAuthorization(t) {
    const e = Object.assign({}, t);
    return (
      null == e.chainId && (e.chainId = (await Qa(this, "getNetwork").getNetwork()).chainId),
      null == e.nonce && (e.nonce = await this.getNonce()),
      e
    );
  }
  async estimateGas(t) {
    return Qa(this, "estimateGas").estimateGas(await this.populateCall(t));
  }
  async call(t) {
    return Qa(this, "call").call(await this.populateCall(t));
  }
  async resolveName(t) {
    const e = Qa(this, "resolveName");
    return await e.resolveName(t);
  }
  async sendTransaction(t) {
    const e = Qa(this, "sendTransaction"),
      r = await this.populateTransaction(t);
    delete r.from;
    const n = In.from(r);
    return await e.broadcastTransaction(await this.signTransaction(n));
  }
  authorize(t) {
    k(!1, "authorization not implemented for this signer", "UNSUPPORTED_OPERATION", { operation: "authorize" });
  }
}
class ro extends eo {
  address;
  constructor(t, e) {
    super(e), m(this, { address: t });
  }
  async getAddress() {
    return this.address;
  }
  connect(t) {
    return new ro(this.address, t);
  }
  #ue(t, e) {
    k(!1, `VoidSigner cannot sign ${t}`, "UNSUPPORTED_OPERATION", { operation: e });
  }
  async signTransaction(t) {
    this.#ue("transactions", "signTransaction");
  }
  async signMessage(t) {
    this.#ue("messages", "signMessage");
  }
  async signTypedData(t, e, r) {
    this.#ue("typed-data", "signTypedData");
  }
}
const no = new Set();
function so(t) {
  no.has(t) ||
    (no.add(t),
    console.log("========= NOTICE ========="),
    console.log(`Request-Rate Exceeded for ${t} (this message will not be repeated)`),
    console.log(""),
    console.log("The default API keys for each service are provided as a highly-throttled,"),
    console.log("community resource for low-traffic projects and early prototyping."),
    console.log(""),
    console.log("While your application will continue to function, we highly recommended"),
    console.log("signing up for your own API keys to improve performance, increase your"),
    console.log("request rate/limit and enable other perks, such as metrics and advanced APIs."),
    console.log(""),
    console.log("For more details: https://docs.ethers.org/api-keys/"),
    console.log("=========================="));
}
class io {
  #Dt;
  #he;
  #Gt;
  #zt;
  #de;
  #fe;
  constructor(t) {
    (this.#Dt = t),
      (this.#he = null),
      (this.#Gt = this.#jt.bind(this)),
      (this.#zt = !1),
      (this.#de = null),
      (this.#fe = !1);
  }
  _subscribe(t) {
    throw new Error("subclasses must override this");
  }
  _emitResults(t, e) {
    throw new Error("subclasses must override this");
  }
  _recover(t) {
    throw new Error("subclasses must override this");
  }
  async #jt(t) {
    try {
      null == this.#he && (this.#he = this._subscribe(this.#Dt));
      let t = null;
      try {
        t = await this.#he;
      } catch (t) {
        if (!b(t, "UNSUPPORTED_OPERATION") || "eth_newFilter" !== t.operation) throw t;
      }
      if (null == t) return (this.#he = null), void this.#Dt._recoverSubscriber(this, this._recover(this.#Dt));
      const e = await this.#Dt.getNetwork();
      if ((this.#de || (this.#de = e), this.#de.chainId !== e.chainId)) throw new Error("chaid changed");
      if (this.#fe) return;
      const r = await this.#Dt.send("eth_getFilterChanges", [t]);
      await this._emitResults(this.#Dt, r);
    } catch (t) {
      console.log("@TODO", t);
    }
    this.#Dt.once("block", this.#Gt);
  }
  #pe() {
    const t = this.#he;
    t &&
      ((this.#he = null),
      t.then((t) => {
        this.#Dt.destroyed || this.#Dt.send("eth_uninstallFilter", [t]);
      }));
  }
  start() {
    this.#zt || ((this.#zt = !0), this.#jt(-2));
  }
  stop() {
    this.#zt && ((this.#zt = !1), (this.#fe = !0), this.#pe(), this.#Dt.off("block", this.#Gt));
  }
  pause(t) {
    t && this.#pe(), this.#Dt.off("block", this.#Gt);
  }
  resume() {
    this.start();
  }
}
class ao extends io {
  #ge;
  constructor(t, e) {
    var r;
    super(t), (this.#ge = ((r = e), JSON.parse(JSON.stringify(r))));
  }
  _recover(t) {
    return new La(t, this.#ge);
  }
  async _subscribe(t) {
    return await t.send("eth_newFilter", [this.#ge]);
  }
  async _emitResults(t, e) {
    for (const r of e) t.emit(this.#ge, t._wrapLog(r, t._network));
  }
}
class oo extends io {
  async _subscribe(t) {
    return await t.send("eth_newPendingTransactionFilter", []);
  }
  async _emitResults(t, e) {
    for (const r of e) t.emit("pending", r);
  }
}
const co = "bigint,boolean,function,number,string,symbol".split(/,/g);
function lo(t) {
  if (null == t || co.indexOf(typeof t) >= 0) return t;
  if ("function" == typeof t.getAddress) return t;
  if (Array.isArray(t)) return t.map(lo);
  if ("object" == typeof t) return Object.keys(t).reduce((e, r) => ((e[r] = t[r]), e), {});
  throw new Error(`should not happen: ${t} (${typeof t})`);
}
function uo(t) {
  return new Promise((e) => {
    setTimeout(e, t);
  });
}
function ho(t) {
  return t ? t.toLowerCase() : t;
}
function fo(t) {
  return t && "number" == typeof t.pollingInterval;
}
const po = {
  polling: !1,
  staticNetwork: null,
  batchStallTime: 10,
  batchMaxSize: 1 << 20,
  batchMaxCount: 100,
  cacheTimeout: 250,
  pollingInterval: 4e3,
};
class go extends eo {
  address;
  constructor(t, e) {
    super(t), m(this, { address: (e = Ar(e)) });
  }
  connect(t) {
    k(!1, "cannot reconnect JsonRpcSigner", "UNSUPPORTED_OPERATION", { operation: "signer.connect" });
  }
  async getAddress() {
    return this.address;
  }
  async populateTransaction(t) {
    return await this.populateCall(t);
  }
  async sendUncheckedTransaction(t) {
    const e = lo(t),
      r = [];
    if (e.from) {
      const n = e.from;
      r.push(
        (async () => {
          const r = await Br(n, this.provider);
          E(null != r && r.toLowerCase() === this.address.toLowerCase(), "from address mismatch", "transaction", t),
            (e.from = r);
        })()
      );
    } else e.from = this.address;
    if (
      (null == e.gasLimit &&
        r.push(
          (async () => {
            e.gasLimit = await this.provider.estimateGas({ ...e, from: this.address });
          })()
        ),
      null != e.to)
    ) {
      const t = e.to;
      r.push(
        (async () => {
          e.to = await Br(t, this.provider);
        })()
      );
    }
    r.length && (await Promise.all(r));
    const n = this.provider.getRpcTransaction(e);
    return this.provider.send("eth_sendTransaction", [n]);
  }
  async sendTransaction(t) {
    const e = await this.provider.getBlockNumber(),
      r = await this.sendUncheckedTransaction(t);
    return await new Promise((t, n) => {
      const s = [1e3, 100];
      let i = 0;
      const a = async () => {
        try {
          const n = await this.provider.getTransaction(r);
          if (null != n) return void t(n.replaceableTransaction(e));
        } catch (t) {
          if (b(t, "CANCELLED") || b(t, "BAD_DATA") || b(t, "NETWORK_ERROR") || b(t, "UNSUPPORTED_OPERATION"))
            return null == t.info && (t.info = {}), (t.info.sendTransactionHash = r), void n(t);
          if (
            b(t, "INVALID_ARGUMENT") &&
            (i++, null == t.info && (t.info = {}), (t.info.sendTransactionHash = r), i > 10)
          )
            return void n(t);
          this.provider.emit(
            "error",
            v("failed to fetch transation after sending (will try again)", "UNKNOWN_ERROR", { error: t })
          );
        }
        this.provider._setTimeout(() => {
          a();
        }, s.pop() || 4e3);
      };
      a();
    });
  }
  async signTransaction(t) {
    const e = lo(t);
    if (e.from) {
      const r = await Br(e.from, this.provider);
      E(null != r && r.toLowerCase() === this.address.toLowerCase(), "from address mismatch", "transaction", t),
        (e.from = r);
    } else e.from = this.address;
    const r = this.provider.getRpcTransaction(e);
    return await this.provider.send("eth_signTransaction", [r]);
  }
  async signMessage(t) {
    const e = "string" == typeof t ? gt(t) : t;
    return await this.provider.send("personal_sign", [_(e), this.address.toLowerCase()]);
  }
  async signTypedData(t, e, r) {
    const n = lo(r),
      s = await ls.resolveNames(t, e, n, async (t) => {
        const e = await Br(t);
        return E(null != e, "TypedData does not support null address", "value", t), e;
      });
    return await this.provider.send("eth_signTypedData_v4", [
      this.address.toLowerCase(),
      JSON.stringify(ls.getPayload(s.domain, e, s.value)),
    ]);
  }
  async unlock(t) {
    return this.provider.send("personal_unlockAccount", [this.address.toLowerCase(), t, null]);
  }
  async _legacySignMessage(t) {
    const e = "string" == typeof t ? gt(t) : t;
    return await this.provider.send("eth_sign", [this.address.toLowerCase(), _(e)]);
  }
}
class mo extends Ka {
  #q;
  #me;
  #ye;
  #be;
  #we;
  #de;
  #ve;
  #ke() {
    if (this.#be) return;
    const t = 1 === this._getOption("batchMaxCount") ? 0 : this._getOption("batchStallTime");
    this.#be = setTimeout(() => {
      this.#be = null;
      const t = this.#ye;
      for (this.#ye = []; t.length; ) {
        const e = [t.shift()];
        for (; t.length && e.length !== this.#q.batchMaxCount; ) {
          e.push(t.shift());
          if (JSON.stringify(e.map((t) => t.payload)).length > this.#q.batchMaxSize) {
            t.unshift(e.pop());
            break;
          }
        }
        (async () => {
          const t = 1 === e.length ? e[0].payload : e.map((t) => t.payload);
          this.emit("debug", { action: "sendRpcPayload", payload: t });
          try {
            const r = await this._send(t);
            this.emit("debug", { action: "receiveRpcResult", result: r });
            for (const { resolve: t, reject: n, payload: s } of e) {
              if (this.destroyed) {
                n(v("provider destroyed; cancelled request", "UNSUPPORTED_OPERATION", { operation: s.method }));
                continue;
              }
              const e = r.filter((t) => t.id === s.id)[0];
              if (null != e) "error" in e ? n(this.getRpcError(s, e)) : t(e.result);
              else {
                const t = v("missing response for request", "BAD_DATA", { value: r, info: { payload: s } });
                this.emit("error", t), n(t);
              }
            }
          } catch (t) {
            this.emit("debug", { action: "receiveRpcError", error: t });
            for (const { reject: r } of e) r(t);
          }
        })();
      }
    }, t);
  }
  constructor(t, e) {
    super(t, e),
      (this.#me = 1),
      (this.#q = Object.assign({}, po, e || {})),
      (this.#ye = []),
      (this.#be = null),
      (this.#de = null),
      (this.#ve = null);
    {
      let t = null;
      const e = new Promise((e) => {
        t = e;
      });
      this.#we = { promise: e, resolve: t };
    }
    const r = this._getOption("staticNetwork");
    "boolean" == typeof r
      ? (E(!r || "any" !== t, "staticNetwork cannot be used on special network 'any'", "options", e),
        r && null != t && (this.#de = Ta.from(t)))
      : r && (E(null == t || r.matches(t), "staticNetwork MUST match network object", "options", e), (this.#de = r));
  }
  _getOption(t) {
    return this.#q[t];
  }
  get _network() {
    return k(this.#de, "network is not available yet", "NETWORK_ERROR"), this.#de;
  }
  async _perform(t) {
    if ("call" === t.method || "estimateGas" === t.method) {
      let e = t.transaction;
      if (e && null != e.type && q(e.type) && null == e.maxFeePerGas && null == e.maxPriorityFeePerGas) {
        const r = await this.getFeeData();
        null == r.maxFeePerGas &&
          null == r.maxPriorityFeePerGas &&
          (t = Object.assign({}, t, { transaction: Object.assign({}, e, { type: void 0 }) }));
      }
    }
    const e = this.getRpcRequest(t);
    return null != e ? await this.send(e.method, e.args) : super._perform(t);
  }
  async _detectNetwork() {
    const t = this._getOption("staticNetwork");
    if (t) {
      if (!0 !== t) return t;
      if (this.#de) return this.#de;
    }
    return this.#ve
      ? await this.#ve
      : this.ready
      ? ((this.#ve = (async () => {
          try {
            const t = Ta.from(q(await this.send("eth_chainId", [])));
            return (this.#ve = null), t;
          } catch (t) {
            throw ((this.#ve = null), t);
          }
        })()),
        await this.#ve)
      : ((this.#ve = (async () => {
          const t = { id: this.#me++, method: "eth_chainId", params: [], jsonrpc: "2.0" };
          let e;
          this.emit("debug", { action: "sendRpcPayload", payload: t });
          try {
            (e = (await this._send(t))[0]), (this.#ve = null);
          } catch (t) {
            throw ((this.#ve = null), this.emit("debug", { action: "receiveRpcError", error: t }), t);
          }
          if ((this.emit("debug", { action: "receiveRpcResult", result: e }), "result" in e))
            return Ta.from(q(e.result));
          throw this.getRpcError(t, e);
        })()),
        await this.#ve);
  }
  _start() {
    null != this.#we &&
      null != this.#we.resolve &&
      (this.#we.resolve(),
      (this.#we = null),
      (async () => {
        for (; null == this.#de && !this.destroyed; )
          try {
            this.#de = await this._detectNetwork();
          } catch (t) {
            if (this.destroyed) break;
            console.log(
              "JsonRpcProvider failed to detect network and cannot start up; retry in 1s (perhaps the URL is wrong or the node is not started)"
            ),
              this.emit(
                "error",
                v("failed to bootstrap network detection", "NETWORK_ERROR", {
                  event: "initial-network-discovery",
                  info: { error: t },
                })
              ),
              await uo(1e3);
          }
        this.#ke();
      })());
  }
  async _waitUntilReady() {
    if (null != this.#we) return await this.#we.promise;
  }
  _getSubscriber(t) {
    return "pending" === t.type
      ? new oo(this)
      : "event" === t.type
      ? this._getOption("polling")
        ? new La(this, t.filter)
        : new ao(this, t.filter)
      : "orphan" === t.type && "drop-log" === t.filter.orphan
      ? new $a("orphan")
      : super._getSubscriber(t);
  }
  get ready() {
    return null == this.#we;
  }
  getRpcTransaction(t) {
    const e = {};
    return (
      ["chainId", "gasLimit", "gasPrice", "type", "maxFeePerGas", "maxPriorityFeePerGas", "nonce", "value"].forEach(
        (r) => {
          if (null == t[r]) return;
          let n = r;
          "gasLimit" === r && (n = "gas"), (e[n] = et(q(t[r], `tx.${r}`)));
        }
      ),
      ["from", "to", "data"].forEach((r) => {
        null != t[r] && (e[r] = _(t[r]));
      }),
      t.accessList && (e.accessList = cn(t.accessList)),
      t.blobVersionedHashes && (e.blobVersionedHashes = t.blobVersionedHashes.map((t) => t.toLowerCase())),
      t.authorizationList &&
        (e.authorizationList = t.authorizationList.map((t) => {
          const e = ln(t);
          return {
            address: e.address,
            nonce: et(e.nonce),
            chainId: et(e.chainId),
            yParity: et(e.signature.yParity),
            r: et(e.signature.r),
            s: et(e.signature.s),
          };
        })),
      e
    );
  }
  getRpcRequest(t) {
    switch (t.method) {
      case "chainId":
        return { method: "eth_chainId", args: [] };
      case "getBlockNumber":
        return { method: "eth_blockNumber", args: [] };
      case "getGasPrice":
        return { method: "eth_gasPrice", args: [] };
      case "getPriorityFee":
        return { method: "eth_maxPriorityFeePerGas", args: [] };
      case "getBalance":
        return { method: "eth_getBalance", args: [ho(t.address), t.blockTag] };
      case "getTransactionCount":
        return { method: "eth_getTransactionCount", args: [ho(t.address), t.blockTag] };
      case "getCode":
        return { method: "eth_getCode", args: [ho(t.address), t.blockTag] };
      case "getStorage":
        return { method: "eth_getStorageAt", args: [ho(t.address), "0x" + t.position.toString(16), t.blockTag] };
      case "broadcastTransaction":
        return { method: "eth_sendRawTransaction", args: [t.signedTransaction] };
      case "getBlock":
        if ("blockTag" in t) return { method: "eth_getBlockByNumber", args: [t.blockTag, !!t.includeTransactions] };
        if ("blockHash" in t) return { method: "eth_getBlockByHash", args: [t.blockHash, !!t.includeTransactions] };
        break;
      case "getTransaction":
        return { method: "eth_getTransactionByHash", args: [t.hash] };
      case "getTransactionReceipt":
        return { method: "eth_getTransactionReceipt", args: [t.hash] };
      case "call":
        return { method: "eth_call", args: [this.getRpcTransaction(t.transaction), t.blockTag] };
      case "estimateGas":
        return { method: "eth_estimateGas", args: [this.getRpcTransaction(t.transaction)] };
      case "getLogs":
        return (
          t.filter &&
            null != t.filter.address &&
            (Array.isArray(t.filter.address)
              ? (t.filter.address = t.filter.address.map(ho))
              : (t.filter.address = ho(t.filter.address))),
          { method: "eth_getLogs", args: [t.filter] }
        );
    }
    return null;
  }
  getRpcError(t, e) {
    const { method: r } = t,
      { error: n } = e;
    if ("eth_estimateGas" === r && n.message) {
      const e = n.message;
      if (!e.match(/revert/i) && e.match(/insufficient funds/i))
        return v("insufficient funds", "INSUFFICIENT_FUNDS", {
          transaction: t.params[0],
          info: { payload: t, error: n },
        });
      if (e.match(/nonce/i) && e.match(/too low/i))
        return v("nonce has already been used", "NONCE_EXPIRED", {
          transaction: t.params[0],
          info: { payload: t, error: n },
        });
    }
    if ("eth_call" === r || "eth_estimateGas" === r) {
      const e = wo(n),
        s = oi.getBuiltinCallException("eth_call" === r ? "call" : "estimateGas", t.params[0], e ? e.data : null);
      return (s.info = { error: n, payload: t }), s;
    }
    const s = JSON.stringify(
      (function (t) {
        const e = [];
        return vo(t, e), e;
      })(n)
    );
    if ("string" == typeof n.message && n.message.match(/user denied|ethers-user-denied/i)) {
      return v("user rejected action", "ACTION_REJECTED", {
        action:
          {
            eth_sign: "signMessage",
            personal_sign: "signMessage",
            eth_signTypedData_v4: "signTypedData",
            eth_signTransaction: "signTransaction",
            eth_sendTransaction: "sendTransaction",
            eth_requestAccounts: "requestAccess",
            wallet_requestAccounts: "requestAccess",
          }[r] || "unknown",
        reason: "rejected",
        info: { payload: t, error: n },
      });
    }
    if ("eth_sendRawTransaction" === r || "eth_sendTransaction" === r) {
      const e = t.params[0];
      if (s.match(/insufficient funds|base fee exceeds gas limit/i))
        return v("insufficient funds for intrinsic transaction cost", "INSUFFICIENT_FUNDS", {
          transaction: e,
          info: { error: n },
        });
      if (s.match(/nonce/i) && s.match(/too low/i))
        return v("nonce has already been used", "NONCE_EXPIRED", { transaction: e, info: { error: n } });
      if (s.match(/replacement transaction/i) && s.match(/underpriced/i))
        return v("replacement fee too low", "REPLACEMENT_UNDERPRICED", { transaction: e, info: { error: n } });
      if (s.match(/only replay-protected/i))
        return v("legacy pre-eip-155 transactions not supported", "UNSUPPORTED_OPERATION", {
          operation: r,
          info: { transaction: e, info: { error: n } },
        });
    }
    let i = !!s.match(/the method .* does not exist/i);
    return (
      i || (n && n.details && n.details.startsWith("Unauthorized method:") && (i = !0)),
      i
        ? v("unsupported operation", "UNSUPPORTED_OPERATION", { operation: t.method, info: { error: n, payload: t } })
        : v("could not coalesce error", "UNKNOWN_ERROR", { error: n, payload: t })
    );
  }
  send(t, e) {
    if (this.destroyed)
      return Promise.reject(v("provider destroyed; cancelled request", "UNSUPPORTED_OPERATION", { operation: t }));
    const r = this.#me++,
      n = new Promise((n, s) => {
        this.#ye.push({ resolve: n, reject: s, payload: { method: t, params: e, id: r, jsonrpc: "2.0" } });
      });
    return this.#ke(), n;
  }
  async getSigner(t) {
    null == t && (t = 0);
    const e = this.send("eth_accounts", []);
    if ("number" == typeof t) {
      const r = await e;
      if (t >= r.length) throw new Error("no such account");
      return new go(this, r[t]);
    }
    const { accounts: r } = await g({ network: this.getNetwork(), accounts: e });
    t = Ar(t);
    for (const e of r) if (Ar(e) === t) return new go(this, t);
    throw new Error("invalid account");
  }
  async listAccounts() {
    return (await this.send("eth_accounts", [])).map((t) => new go(this, t));
  }
  destroy() {
    this.#be && (clearTimeout(this.#be), (this.#be = null));
    for (const { payload: t, reject: e } of this.#ye)
      e(v("provider destroyed; cancelled request", "UNSUPPORTED_OPERATION", { operation: t.method }));
    (this.#ye = []), super.destroy();
  }
}
class yo extends mo {
  #Ee;
  constructor(t, e) {
    super(t, e);
    let r = this._getOption("pollingInterval");
    null == r && (r = po.pollingInterval), (this.#Ee = r);
  }
  _getSubscriber(t) {
    const e = super._getSubscriber(t);
    return fo(e) && (e.pollingInterval = this.#Ee), e;
  }
  get pollingInterval() {
    return this.#Ee;
  }
  set pollingInterval(t) {
    if (!Number.isInteger(t) || t < 0) throw new Error("invalid interval");
    (this.#Ee = t),
      this._forEachSubscriber((t) => {
        fo(t) && (t.pollingInterval = this.#Ee);
      });
  }
}
class bo extends yo {
  #Pe;
  constructor(t, e, r) {
    null == t && (t = "http://localhost:8545"), super(e, r), (this.#Pe = "string" == typeof t ? new It(t) : t.clone());
  }
  _getConnection() {
    return this.#Pe.clone();
  }
  async send(t, e) {
    return await this._start(), await super.send(t, e);
  }
  async _send(t) {
    const e = this._getConnection();
    (e.body = JSON.stringify(t)), e.setHeader("content-type", "application/json");
    const r = await e.send();
    r.assertOk();
    let n = r.bodyJson;
    return Array.isArray(n) || (n = [n]), n;
  }
}
function wo(t) {
  if (null == t) return null;
  if ("string" == typeof t.message && t.message.match(/revert/i) && A(t.data))
    return { message: t.message, data: t.data };
  if ("object" == typeof t) {
    for (const e in t) {
      const r = wo(t[e]);
      if (r) return r;
    }
    return null;
  }
  if ("string" == typeof t)
    try {
      return wo(JSON.parse(t));
    } catch (t) {}
  return null;
}
function vo(t, e) {
  if (null != t) {
    if (("string" == typeof t.message && e.push(t.message), "object" == typeof t)) for (const r in t) vo(t[r], e);
    if ("string" == typeof t)
      try {
        return vo(JSON.parse(t), e);
      } catch (t) {}
  }
}
const ko = "9f7d929b018cdffb338517efa06f58359e86ff1ffd350bc889738523659e7972";
class Eo extends bo {
  apiKey;
  constructor(t, e) {
    null == t && (t = "mainnet");
    const r = Ta.from(t);
    null == e && (e = ko);
    const n = { polling: !0, staticNetwork: r };
    super(Eo.getRequest(r, e), r, n), m(this, { apiKey: e });
  }
  _getProvider(t) {
    try {
      return new Eo(t, this.apiKey);
    } catch (t) {}
    return super._getProvider(t);
  }
  static getRequest(t, e) {
    null == e && (e = ko);
    const r = new It(
      `https://${(function (t) {
        switch (t) {
          case "mainnet":
            return "rpc.ankr.com/eth";
          case "goerli":
            return "rpc.ankr.com/eth_goerli";
          case "sepolia":
            return "rpc.ankr.com/eth_sepolia";
          case "arbitrum":
            return "rpc.ankr.com/arbitrum";
          case "base":
            return "rpc.ankr.com/base";
          case "base-goerli":
            return "rpc.ankr.com/base_goerli";
          case "base-sepolia":
            return "rpc.ankr.com/base_sepolia";
          case "bnb":
            return "rpc.ankr.com/bsc";
          case "bnbt":
            return "rpc.ankr.com/bsc_testnet_chapel";
          case "matic":
            return "rpc.ankr.com/polygon";
          case "matic-mumbai":
            return "rpc.ankr.com/polygon_mumbai";
          case "optimism":
            return "rpc.ankr.com/optimism";
          case "optimism-goerli":
            return "rpc.ankr.com/optimism_testnet";
          case "optimism-sepolia":
            return "rpc.ankr.com/optimism_sepolia";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)}/${e}`
    );
    return (r.allowGzip = !0), e === ko && (r.retryFunc = async (t, e, r) => (so("AnkrProvider"), !0)), r;
  }
  getRpcError(t, e) {
    return (
      "eth_sendRawTransaction" === t.method &&
        e &&
        e.error &&
        "INTERNAL_ERROR: could not replace existing tx" === e.error.message &&
        (e.error.message = "replacement transaction underpriced"),
      super.getRpcError(t, e)
    );
  }
  isCommunityResource() {
    return this.apiKey === ko;
  }
}
const Po = "_gg7wSSi0KMBsdKnGVfHDueq6xMB9EkC";
class No extends bo {
  apiKey;
  constructor(t, e) {
    null == t && (t = "mainnet");
    const r = Ta.from(t);
    null == e && (e = Po);
    super(No.getRequest(r, e), r, { staticNetwork: r }), m(this, { apiKey: e });
  }
  _getProvider(t) {
    try {
      return new No(t, this.apiKey);
    } catch (t) {}
    return super._getProvider(t);
  }
  async _perform(t) {
    if ("getTransactionResult" === t.method) {
      const { trace: e, tx: r } = await g({
        trace: this.send("trace_transaction", [t.hash]),
        tx: this.getTransaction(t.hash),
      });
      if (null == e || null == r) return null;
      let n,
        s = !1;
      try {
        (n = e[0].result.output), (s = "Reverted" === e[0].error);
      } catch (t) {}
      if (n)
        return (
          k(!s, "an error occurred during transaction executions", "CALL_EXCEPTION", {
            action: "getTransactionResult",
            data: n,
            reason: null,
            transaction: r,
            invocation: null,
            revert: null,
          }),
          n
        );
      k(!1, "could not parse trace result", "BAD_DATA", { value: e });
    }
    return await super._perform(t);
  }
  isCommunityResource() {
    return this.apiKey === Po;
  }
  static getRequest(t, e) {
    null == e && (e = Po);
    const r = new It(
      `https://${(function (t) {
        switch (t) {
          case "mainnet":
            return "eth-mainnet.alchemyapi.io";
          case "goerli":
            return "eth-goerli.g.alchemy.com";
          case "sepolia":
            return "eth-sepolia.g.alchemy.com";
          case "arbitrum":
            return "arb-mainnet.g.alchemy.com";
          case "arbitrum-goerli":
            return "arb-goerli.g.alchemy.com";
          case "arbitrum-sepolia":
            return "arb-sepolia.g.alchemy.com";
          case "base":
            return "base-mainnet.g.alchemy.com";
          case "base-goerli":
            return "base-goerli.g.alchemy.com";
          case "base-sepolia":
            return "base-sepolia.g.alchemy.com";
          case "matic":
            return "polygon-mainnet.g.alchemy.com";
          case "matic-amoy":
            return "polygon-amoy.g.alchemy.com";
          case "matic-mumbai":
            return "polygon-mumbai.g.alchemy.com";
          case "optimism":
            return "opt-mainnet.g.alchemy.com";
          case "optimism-goerli":
            return "opt-goerli.g.alchemy.com";
          case "optimism-sepolia":
            return "opt-sepolia.g.alchemy.com";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)}/v2/${e}`
    );
    return (r.allowGzip = !0), e === Po && (r.retryFunc = async (t, e, r) => (so("alchemy"), !0)), r;
  }
}
function Ro(t) {
  switch (t) {
    case "mainnet":
      return "39f1d67cedf8b7831010a665328c9197";
    case "arbitrum":
      return "0550c209db33c3abf4cc927e1e18cea1";
    case "bnb":
      return "98b5a77e531614387366f6fc5da097f8";
    case "matic":
      return "cd9d4d70377471aa7c142ec4a4205249";
  }
  E(!1, "unsupported network", "network", t);
}
class To extends bo {
  apiKey;
  constructor(t, e) {
    null == t && (t = "mainnet");
    const r = Ta.from(t);
    null == e && (e = Ro(r.name));
    super(To.getRequest(r, e), r, { staticNetwork: r }), m(this, { apiKey: e });
  }
  _getProvider(t) {
    try {
      return new To(t, this.apiKey);
    } catch (t) {}
    return super._getProvider(t);
  }
  isCommunityResource() {
    return this.apiKey === Ro(this._network.name);
  }
  static getRequest(t, e) {
    null == e && (e = Ro(t.name));
    const r = new It(
      `https://${(function (t) {
        switch (t) {
          case "mainnet":
            return "ethereum-mainnet.core.chainstack.com";
          case "arbitrum":
            return "arbitrum-mainnet.core.chainstack.com";
          case "bnb":
            return "bsc-mainnet.core.chainstack.com";
          case "matic":
            return "polygon-mainnet.core.chainstack.com";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)}/${e}`
    );
    return (r.allowGzip = !0), e === Ro(t.name) && (r.retryFunc = async (t, e, r) => (so("ChainstackProvider"), !0)), r;
  }
}
class Oo extends bo {
  constructor(t) {
    null == t && (t = "mainnet");
    const e = Ta.from(t);
    E("mainnet" === e.name, "unsupported network", "network", t),
      super("https://cloudflare-eth.com/", e, { staticNetwork: e });
  }
}
const xo = "org.ethers.plugins.provider.Etherscan";
class Io extends va {
  baseUrl;
  constructor(t) {
    super(xo), m(this, { baseUrl: t });
  }
  clone() {
    return new Io(this.baseUrl);
  }
}
const Ao = ["enableCcipRead"];
let So = 1;
class Co extends Ka {
  network;
  apiKey;
  #Ne;
  constructor(t, e) {
    const r = null != e ? e : null;
    super();
    const n = Ta.from(t);
    (this.#Ne = n.getPlugin(xo)), m(this, { apiKey: r, network: n });
  }
  getBaseUrl() {
    if (this.#Ne) return this.#Ne.baseUrl;
    switch (this.network.name) {
      case "mainnet":
        return "https://api.etherscan.io";
      case "goerli":
        return "https://api-goerli.etherscan.io";
      case "sepolia":
        return "https://api-sepolia.etherscan.io";
      case "holesky":
        return "https://api-holesky.etherscan.io";
      case "arbitrum":
        return "https://api.arbiscan.io";
      case "arbitrum-goerli":
        return "https://api-goerli.arbiscan.io";
      case "base":
        return "https://api.basescan.org";
      case "base-sepolia":
        return "https://api-sepolia.basescan.org";
      case "bnb":
        return "https://api.bscscan.com";
      case "bnbt":
        return "https://api-testnet.bscscan.com";
      case "matic":
        return "https://api.polygonscan.com";
      case "matic-amoy":
        return "https://api-amoy.polygonscan.com";
      case "matic-mumbai":
        return "https://api-testnet.polygonscan.com";
      case "optimism":
        return "https://api-optimistic.etherscan.io";
      case "optimism-goerli":
        return "https://api-goerli-optimistic.etherscan.io";
    }
    E(!1, "unsupported network", "network", this.network);
  }
  getUrl(t, e) {
    let r = Object.keys(e).reduce((t, r) => {
      const n = e[r];
      return null != n && (t += `&${r}=${n}`), t;
    }, "");
    return (
      this.apiKey && (r += `&apikey=${this.apiKey}`),
      `https://api.etherscan.io/v2/api?chainid=${this.network.chainId}&module=${t}${r}`
    );
  }
  getPostUrl() {
    return `https://api.etherscan.io/v2/api?chainid=${this.network.chainId}`;
  }
  getPostData(t, e) {
    return (e.module = t), (e.apikey = this.apiKey), (e.chainid = this.network.chainId), e;
  }
  async detectNetwork() {
    return this.network;
  }
  async fetch(t, e, r) {
    const n = So++,
      s = r ? this.getPostUrl() : this.getUrl(t, e),
      i = r ? this.getPostData(t, e) : null;
    this.emit("debug", { action: "sendRequest", id: n, url: s, payload: i });
    const a = new It(s);
    a.setThrottleParams({ slotInterval: 1e3 }),
      (a.retryFunc = (t, e, r) => (this.isCommunityResource() && so("Etherscan"), Promise.resolve(!0))),
      (a.processFunc = async (e, r) => {
        const s = r.hasBody() ? JSON.parse(mt(r.body)) : {},
          i = ("string" == typeof s.result ? s.result : "").toLowerCase().indexOf("rate limit") >= 0;
        return (
          "proxy" === t
            ? s &&
              0 == s.status &&
              "NOTOK" == s.message &&
              i &&
              (this.emit("debug", { action: "receiveError", id: n, reason: "proxy-NOTOK", error: s }),
              r.throwThrottleError(s.result, 2e3))
            : i &&
              (this.emit("debug", { action: "receiveError", id: n, reason: "null result", error: s.result }),
              r.throwThrottleError(s.result, 2e3)),
          r
        );
      }),
      i &&
        (a.setHeader("content-type", "application/x-www-form-urlencoded; charset=UTF-8"),
        (a.body = Object.keys(i)
          .map((t) => `${t}=${i[t]}`)
          .join("&")));
    const o = await a.send();
    try {
      o.assertOk();
    } catch (t) {
      this.emit("debug", { action: "receiveError", id: n, error: t, reason: "assertOk" }),
        k(!1, "response error", "SERVER_ERROR", { request: a, response: o });
    }
    o.hasBody() ||
      (this.emit("debug", { action: "receiveError", id: n, error: "missing body", reason: "null body" }),
      k(!1, "missing response", "SERVER_ERROR", { request: a, response: o }));
    const c = JSON.parse(mt(o.body));
    return "proxy" === t
      ? ("2.0" != c.jsonrpc &&
          (this.emit("debug", { action: "receiveError", id: n, result: c, reason: "invalid JSON-RPC" }),
          k(!1, "invalid JSON-RPC response (missing jsonrpc='2.0')", "SERVER_ERROR", {
            request: a,
            response: o,
            info: { result: c },
          })),
        c.error &&
          (this.emit("debug", { action: "receiveError", id: n, result: c, reason: "JSON-RPC error" }),
          k(!1, "error response", "SERVER_ERROR", { request: a, response: o, info: { result: c } })),
        this.emit("debug", { action: "receiveRequest", id: n, result: c }),
        c.result)
      : 0 != c.status || ("No records found" !== c.message && "No transactions found" !== c.message)
      ? ((1 != c.status || ("string" == typeof c.message && !c.message.match(/^OK/))) &&
          (this.emit("debug", { action: "receiveError", id: n, result: c }),
          k(!1, "error response", "SERVER_ERROR", { request: a, response: o, info: { result: c } })),
        this.emit("debug", { action: "receiveRequest", id: n, result: c }),
        c.result)
      : (this.emit("debug", { action: "receiveRequest", id: n, result: c }), c.result);
  }
  _getTransactionPostData(t) {
    const e = {};
    for (let r in t) {
      if (Ao.indexOf(r) >= 0) continue;
      if (null == t[r]) continue;
      let n = t[r];
      if (("type" !== r || 0 !== n) && ("blockTag" !== r || "latest" !== n)) {
        if (
          { type: !0, gasLimit: !0, gasPrice: !0, maxFeePerGs: !0, maxPriorityFeePerGas: !0, nonce: !0, value: !0 }[r]
        )
          n = et(n);
        else if ("accessList" === r)
          n =
            "[" +
            cn(n)
              .map((t) => `{address:"${t.address}",storageKeys:["${t.storageKeys.join('","')}"]}`)
              .join(",") +
            "]";
        else if ("blobVersionedHashes" === r) {
          if (0 === n.length) continue;
          k(!1, "Etherscan API does not support blobVersionedHashes", "UNSUPPORTED_OPERATION", {
            operation: "_getTransactionPostData",
            info: { transaction: t },
          });
        } else n = _(n);
        e[r] = n;
      }
    }
    return e;
  }
  _checkError(t, e, r) {
    let n = "";
    if (b(e, "SERVER_ERROR")) {
      try {
        n = e.info.result.error.message;
      } catch (t) {}
      if (!n)
        try {
          n = e.info.message;
        } catch (t) {}
    }
    if (
      ("estimateGas" === t.method &&
        !n.match(/revert/i) &&
        n.match(/insufficient funds/i) &&
        k(!1, "insufficient funds", "INSUFFICIENT_FUNDS", { transaction: t.transaction }),
      ("call" === t.method || "estimateGas" === t.method) && n.match(/execution reverted/i))
    ) {
      let r = "";
      try {
        r = e.info.result.error.data;
      } catch (e) {}
      const n = oi.getBuiltinCallException(t.method, t.transaction, r);
      throw ((n.info = { request: t, error: e }), n);
    }
    if (n && "broadcastTransaction" === t.method) {
      const e = In.from(t.signedTransaction);
      n.match(/replacement/i) &&
        n.match(/underpriced/i) &&
        k(!1, "replacement fee too low", "REPLACEMENT_UNDERPRICED", { transaction: e }),
        n.match(/insufficient funds/) &&
          k(!1, "insufficient funds for intrinsic transaction cost", "INSUFFICIENT_FUNDS", { transaction: e }),
        n.match(/same hash was already imported|transaction nonce is too low|nonce too low/) &&
          k(!1, "nonce has already been used", "NONCE_EXPIRED", { transaction: e });
    }
    throw e;
  }
  async _detectNetwork() {
    return this.network;
  }
  async _perform(t) {
    switch (t.method) {
      case "chainId":
        return this.network.chainId;
      case "getBlockNumber":
        return this.fetch("proxy", { action: "eth_blockNumber" });
      case "getGasPrice":
        return this.fetch("proxy", { action: "eth_gasPrice" });
      case "getPriorityFee":
        if ("mainnet" === this.network.name) return "1000000000";
        if ("optimism" === this.network.name) return "1000000";
        throw new Error("fallback onto the AbstractProvider default");
      case "getBalance":
        return this.fetch("account", { action: "balance", address: t.address, tag: t.blockTag });
      case "getTransactionCount":
        return this.fetch("proxy", { action: "eth_getTransactionCount", address: t.address, tag: t.blockTag });
      case "getCode":
        return this.fetch("proxy", { action: "eth_getCode", address: t.address, tag: t.blockTag });
      case "getStorage":
        return this.fetch("proxy", {
          action: "eth_getStorageAt",
          address: t.address,
          position: t.position,
          tag: t.blockTag,
        });
      case "broadcastTransaction":
        return this.fetch("proxy", { action: "eth_sendRawTransaction", hex: t.signedTransaction }, !0).catch((e) =>
          this._checkError(t, e, t.signedTransaction)
        );
      case "getBlock":
        if ("blockTag" in t)
          return this.fetch("proxy", {
            action: "eth_getBlockByNumber",
            tag: t.blockTag,
            boolean: t.includeTransactions ? "true" : "false",
          });
        k(!1, "getBlock by blockHash not supported by Etherscan", "UNSUPPORTED_OPERATION", {
          operation: "getBlock(blockHash)",
        });
      case "getTransaction":
        return this.fetch("proxy", { action: "eth_getTransactionByHash", txhash: t.hash });
      case "getTransactionReceipt":
        return this.fetch("proxy", { action: "eth_getTransactionReceipt", txhash: t.hash });
      case "call": {
        if ("latest" !== t.blockTag) throw new Error("EtherscanProvider does not support blockTag for call");
        const e = this._getTransactionPostData(t.transaction);
        (e.module = "proxy"), (e.action = "eth_call");
        try {
          return await this.fetch("proxy", e, !0);
        } catch (e) {
          return this._checkError(t, e, t.transaction);
        }
      }
      case "estimateGas": {
        const e = this._getTransactionPostData(t.transaction);
        (e.module = "proxy"), (e.action = "eth_estimateGas");
        try {
          return await this.fetch("proxy", e, !0);
        } catch (e) {
          return this._checkError(t, e, t.transaction);
        }
      }
    }
    return super._perform(t);
  }
  async getNetwork() {
    return this.network;
  }
  async getEtherPrice() {
    return "mainnet" !== this.network.name ? 0 : parseFloat((await this.fetch("stats", { action: "ethprice" })).ethusd);
  }
  async getContract(t) {
    let e = this._getAddress(t);
    var r;
    (r = e) && "function" == typeof r.then && (e = await e);
    try {
      const t = await this.fetch("contract", { action: "getabi", address: e }),
        r = JSON.parse(t);
      return new ra(e, r, this);
    } catch (t) {
      return null;
    }
  }
  isCommunityResource() {
    return null == this.apiKey;
  }
}
const _o = (function () {
  if ("undefined" != typeof self) return self;
  if ("undefined" != typeof window) return window;
  if (void 0 !== be) return be;
  throw new Error("unable to locate global object");
})().WebSocket;
class Fo {
  #Dt;
  #It;
  get filter() {
    return JSON.parse(this.#It);
  }
  #Re;
  #Te;
  #Oe;
  constructor(t, e) {
    (this.#Dt = t), (this.#It = JSON.stringify(e)), (this.#Re = null), (this.#Te = null), (this.#Oe = null);
  }
  start() {
    this.#Re = this.#Dt.send("eth_subscribe", this.filter).then((t) => (this.#Dt._register(t, this), t));
  }
  stop() {
    this.#Re.then((t) => {
      this.#Dt.destroyed || this.#Dt.send("eth_unsubscribe", [t]);
    }),
      (this.#Re = null);
  }
  pause(t) {
    k(t, "preserve logs while paused not supported by SocketSubscriber yet", "UNSUPPORTED_OPERATION", {
      operation: "pause(false)",
    }),
      (this.#Te = !!t);
  }
  resume() {
    this.#Te = null;
  }
  _handleMessage(t) {
    if (null != this.#Re && null === this.#Te) {
      let e = this.#Oe;
      (e =
        null == e
          ? this._emit(this.#Dt, t)
          : e.then(async () => {
              await this._emit(this.#Dt, t);
            })),
        (this.#Oe = e.then(() => {
          this.#Oe === e && (this.#Oe = null);
        }));
    }
  }
  async _emit(t, e) {
    throw new Error("sub-classes must implemente this; _emit");
  }
}
class Uo extends Fo {
  constructor(t) {
    super(t, ["newHeads"]);
  }
  async _emit(t, e) {
    t.emit("block", parseInt(e.number));
  }
}
class Lo extends Fo {
  constructor(t) {
    super(t, ["newPendingTransactions"]);
  }
  async _emit(t, e) {
    t.emit("pending", e);
  }
}
class Bo extends Fo {
  #xe;
  get logFilter() {
    return JSON.parse(this.#xe);
  }
  constructor(t, e) {
    super(t, ["logs", e]), (this.#xe = JSON.stringify(e));
  }
  async _emit(t, e) {
    t.emit(this.logFilter, t._wrapLog(e, t._network));
  }
}
class Do extends mo {
  #Ie;
  #qt;
  #Ae;
  constructor(t, e) {
    const r = Object.assign({}, null != e ? e : {});
    E(
      null == r.batchMaxCount || 1 === r.batchMaxCount,
      "sockets-based providers do not support batches",
      "options.batchMaxCount",
      e
    ),
      (r.batchMaxCount = 1),
      null == r.staticNetwork && (r.staticNetwork = !0),
      super(t, r),
      (this.#Ie = new Map()),
      (this.#qt = new Map()),
      (this.#Ae = new Map());
  }
  _getSubscriber(t) {
    switch (t.type) {
      case "close":
        return new $a("close");
      case "block":
        return new Uo(this);
      case "pending":
        return new Lo(this);
      case "event":
        return new Bo(this, t.filter);
      case "orphan":
        if ("drop-log" === t.filter.orphan) return new $a("drop-log");
    }
    return super._getSubscriber(t);
  }
  _register(t, e) {
    this.#qt.set(t, e);
    const r = this.#Ae.get(t);
    if (r) {
      for (const t of r) e._handleMessage(t);
      this.#Ae.delete(t);
    }
  }
  async _send(t) {
    E(!Array.isArray(t), "WebSocket does not support batch send", "payload", t);
    const e = new Promise((e, r) => {
      this.#Ie.set(t.id, { payload: t, resolve: e, reject: r });
    });
    return await this._waitUntilReady(), await this._write(JSON.stringify(t)), [await e];
  }
  async _processMessage(t) {
    const e = JSON.parse(t);
    if (e && "object" == typeof e && "id" in e) {
      const t = this.#Ie.get(e.id);
      if (null == t)
        return void this.emit(
          "error",
          v("received result for unknown id", "UNKNOWN_ERROR", { reasonCode: "UNKNOWN_ID", result: e })
        );
      this.#Ie.delete(e.id), t.resolve(e);
    } else {
      if (!e || "eth_subscription" !== e.method)
        return void this.emit(
          "error",
          v("received unexpected message", "UNKNOWN_ERROR", { reasonCode: "UNEXPECTED_MESSAGE", result: e })
        );
      {
        const t = e.params.subscription,
          r = this.#qt.get(t);
        if (r) r._handleMessage(e.params.result);
        else {
          let r = this.#Ae.get(t);
          null == r && ((r = []), this.#Ae.set(t, r)), r.push(e.params.result);
        }
      }
    }
  }
  async _write(t) {
    throw new Error("sub-classes must override this");
  }
}
class Go extends Do {
  #Pe;
  #Se;
  get websocket() {
    if (null == this.#Se) throw new Error("websocket closed");
    return this.#Se;
  }
  constructor(t, e, r) {
    super(e, r),
      "string" == typeof t
        ? ((this.#Pe = () => new _o(t)), (this.#Se = this.#Pe()))
        : "function" == typeof t
        ? ((this.#Pe = t), (this.#Se = t()))
        : ((this.#Pe = null), (this.#Se = t)),
      (this.websocket.onopen = async () => {
        try {
          await this._start(), this.resume();
        } catch (t) {
          console.log("failed to start WebsocketProvider", t);
        }
      }),
      (this.websocket.onmessage = (t) => {
        this._processMessage(t.data);
      });
  }
  async _write(t) {
    this.websocket.send(t);
  }
  async destroy() {
    null != this.#Se && (this.#Se.close(), (this.#Se = null)), super.destroy();
  }
}
const $o = "84842078b09946638c03157f83405213";
class Mo extends Go {
  projectId;
  projectSecret;
  constructor(t, e) {
    const r = new jo(t, e),
      n = r._getConnection();
    k(!n.credentials, "INFURA WebSocket project secrets unsupported", "UNSUPPORTED_OPERATION", {
      operation: "InfuraProvider.getWebSocketProvider()",
    });
    super(n.url.replace(/^http/i, "ws").replace("/v3/", "/ws/v3/"), r._network),
      m(this, { projectId: r.projectId, projectSecret: r.projectSecret });
  }
  isCommunityResource() {
    return this.projectId === $o;
  }
}
class jo extends bo {
  projectId;
  projectSecret;
  constructor(t, e, r) {
    null == t && (t = "mainnet");
    const n = Ta.from(t);
    null == e && (e = $o), null == r && (r = null);
    super(jo.getRequest(n, e, r), n, { staticNetwork: n }), m(this, { projectId: e, projectSecret: r });
  }
  _getProvider(t) {
    try {
      return new jo(t, this.projectId, this.projectSecret);
    } catch (t) {}
    return super._getProvider(t);
  }
  isCommunityResource() {
    return this.projectId === $o;
  }
  static getWebSocketProvider(t, e) {
    return new Mo(t, e);
  }
  static getRequest(t, e, r) {
    null == e && (e = $o), null == r && (r = null);
    const n = new It(
      `https://${(function (t) {
        switch (t) {
          case "mainnet":
            return "mainnet.infura.io";
          case "goerli":
            return "goerli.infura.io";
          case "sepolia":
            return "sepolia.infura.io";
          case "arbitrum":
            return "arbitrum-mainnet.infura.io";
          case "arbitrum-goerli":
            return "arbitrum-goerli.infura.io";
          case "arbitrum-sepolia":
            return "arbitrum-sepolia.infura.io";
          case "base":
            return "base-mainnet.infura.io";
          case "base-goerlia":
          case "base-goerli":
            return "base-goerli.infura.io";
          case "base-sepolia":
            return "base-sepolia.infura.io";
          case "bnb":
            return "bsc-mainnet.infura.io";
          case "bnbt":
            return "bsc-testnet.infura.io";
          case "linea":
            return "linea-mainnet.infura.io";
          case "linea-goerli":
            return "linea-goerli.infura.io";
          case "linea-sepolia":
            return "linea-sepolia.infura.io";
          case "matic":
            return "polygon-mainnet.infura.io";
          case "matic-amoy":
            return "polygon-amoy.infura.io";
          case "matic-mumbai":
            return "polygon-mumbai.infura.io";
          case "optimism":
            return "optimism-mainnet.infura.io";
          case "optimism-goerli":
            return "optimism-goerli.infura.io";
          case "optimism-sepolia":
            return "optimism-sepolia.infura.io";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)}/v3/${e}`
    );
    return (
      (n.allowGzip = !0),
      r && n.setCredentials("", r),
      e === $o && (n.retryFunc = async (t, e, r) => (so("InfuraProvider"), !0)),
      n
    );
  }
}
const zo = "919b412a057b5e9c9b6dce193c5a60242d6efadb";
class Vo extends bo {
  token;
  constructor(t, e) {
    null == t && (t = "mainnet");
    const r = Ta.from(t);
    null == e && (e = zo);
    super(Vo.getRequest(r, e), r, { staticNetwork: r }), m(this, { token: e });
  }
  _getProvider(t) {
    try {
      return new Vo(t, this.token);
    } catch (t) {}
    return super._getProvider(t);
  }
  isCommunityResource() {
    return this.token === zo;
  }
  static getRequest(t, e) {
    null == e && (e = zo);
    const r = new It(
      `https://${(function (t) {
        switch (t) {
          case "mainnet":
            return "ethers.quiknode.pro";
          case "goerli":
            return "ethers.ethereum-goerli.quiknode.pro";
          case "sepolia":
            return "ethers.ethereum-sepolia.quiknode.pro";
          case "holesky":
            return "ethers.ethereum-holesky.quiknode.pro";
          case "arbitrum":
            return "ethers.arbitrum-mainnet.quiknode.pro";
          case "arbitrum-goerli":
            return "ethers.arbitrum-goerli.quiknode.pro";
          case "arbitrum-sepolia":
            return "ethers.arbitrum-sepolia.quiknode.pro";
          case "base":
            return "ethers.base-mainnet.quiknode.pro";
          case "base-goerli":
            return "ethers.base-goerli.quiknode.pro";
          case "base-spolia":
            return "ethers.base-sepolia.quiknode.pro";
          case "bnb":
            return "ethers.bsc.quiknode.pro";
          case "bnbt":
            return "ethers.bsc-testnet.quiknode.pro";
          case "matic":
            return "ethers.matic.quiknode.pro";
          case "matic-mumbai":
            return "ethers.matic-testnet.quiknode.pro";
          case "optimism":
            return "ethers.optimism.quiknode.pro";
          case "optimism-goerli":
            return "ethers.optimism-goerli.quiknode.pro";
          case "optimism-sepolia":
            return "ethers.optimism-sepolia.quiknode.pro";
          case "xdai":
            return "ethers.xdai.quiknode.pro";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)}/${e}`
    );
    return (r.allowGzip = !0), e === zo && (r.retryFunc = async (t, e, r) => (so("QuickNodeProvider"), !0)), r;
  }
}
const Ko = BigInt("1"),
  Ho = BigInt("2");
function qo() {
  return new Date().getTime();
}
function Jo(t) {
  return JSON.stringify(t, (t, e) => ("bigint" == typeof e ? { type: "bigint", value: e.toString() } : e));
}
const Wo = { stallTimeout: 400, priority: 1, weight: 1 },
  Yo = {
    blockNumber: -2,
    requests: 0,
    lateResponses: 0,
    errorResponses: 0,
    outOfSync: -1,
    unsupportedEvents: 0,
    rollingDuration: 0,
    score: 0,
    _network: null,
    _updateNumber: null,
    _totalTime: 0,
    _lastFatalError: null,
    _lastFatalErrorTimestamp: 0,
  };
function Zo(t) {
  if (null == t) return "null";
  if (Array.isArray(t)) return "[" + t.map(Zo).join(",") + "]";
  if ("object" == typeof t && "function" == typeof t.toJSON) return Zo(t.toJSON());
  switch (typeof t) {
    case "boolean":
    case "symbol":
      return t.toString();
    case "bigint":
    case "number":
      return BigInt(t).toString();
    case "string":
      return JSON.stringify(t);
    case "object": {
      const e = Object.keys(t);
      return e.sort(), "{" + e.map((e) => `${JSON.stringify(e)}:${Zo(t[e])}`).join(",") + "}";
    }
  }
  throw (console.log("Could not serialize", t), new Error("Hmm..."));
}
function Xo(t, e) {
  if ("error" in e) {
    const t = e.error;
    let r;
    return (
      (r = b(t, "CALL_EXCEPTION")
        ? Zo(Object.assign({}, t, { shortMessage: void 0, reason: void 0, info: void 0 }))
        : Zo(t)),
      { tag: r, value: t }
    );
  }
  const r = e.result;
  return { tag: Zo(r), value: r };
}
function Qo(t, e) {
  const r = new Map();
  for (const { value: t, tag: n, weight: s } of e) {
    const e = r.get(n) || { value: t, weight: 0 };
    (e.weight += s), r.set(n, e);
  }
  let n = null;
  for (const e of r.values()) e.weight >= t && (!n || e.weight > n.weight) && (n = e);
  if (n) return n.value;
}
function tc(t, e) {
  let r = 0;
  const n = new Map();
  let s = null;
  const i = [];
  for (const { value: t, tag: a, weight: o } of e)
    if (t instanceof Error) {
      const e = n.get(a) || { value: t, weight: 0 };
      (e.weight += o), n.set(a, e), (null == s || e.weight > s.weight) && (s = e);
    } else i.push(BigInt(t)), (r += o);
  if (r < t) return s && s.weight >= t ? s.value : void 0;
  i.sort((t, e) => (t < e ? -1 : e > t ? 1 : 0));
  const a = Math.floor(i.length / 2);
  return i.length % 2 ? i[a] : (i[a - 1] + i[a] + Ko) / Ho;
}
function ec(t, e) {
  const r = Qo(t, e);
  if (void 0 !== r) return r;
  for (const t of e) if (t.value) return t.value;
}
class rc extends Ka {
  quorum;
  eventQuorum;
  eventWorkers;
  #Ce;
  #_e;
  #Fe;
  constructor(t, e, r) {
    super(e, r),
      (this.#Ce = t.map((t) =>
        t instanceof Ka ? Object.assign({ provider: t }, Wo, Yo) : Object.assign({}, Wo, t, Yo)
      )),
      (this.#_e = -2),
      (this.#Fe = null),
      r && null != r.quorum
        ? (this.quorum = r.quorum)
        : (this.quorum = Math.ceil(this.#Ce.reduce((t, e) => (t += e.weight), 0) / 2)),
      (this.eventQuorum = 1),
      (this.eventWorkers = 1),
      E(
        this.quorum <= this.#Ce.reduce((t, e) => t + e.weight, 0),
        "quorum exceed provider weight",
        "quorum",
        this.quorum
      );
  }
  get providerConfigs() {
    return this.#Ce.map((t) => {
      const e = Object.assign({}, t);
      for (const t in e) "_" === t[0] && delete e[t];
      return e;
    });
  }
  async _detectNetwork() {
    return Ta.from(q(await this._perform({ method: "chainId" })));
  }
  async _translatePerform(t, e) {
    switch (e.method) {
      case "broadcastTransaction":
        return await t.broadcastTransaction(e.signedTransaction);
      case "call":
        return await t.call(Object.assign({}, e.transaction, { blockTag: e.blockTag }));
      case "chainId":
        return (await t.getNetwork()).chainId;
      case "estimateGas":
        return await t.estimateGas(e.transaction);
      case "getBalance":
        return await t.getBalance(e.address, e.blockTag);
      case "getBlock": {
        const r = "blockHash" in e ? e.blockHash : e.blockTag;
        return await t.getBlock(r, e.includeTransactions);
      }
      case "getBlockNumber":
        return await t.getBlockNumber();
      case "getCode":
        return await t.getCode(e.address, e.blockTag);
      case "getGasPrice":
        return (await t.getFeeData()).gasPrice;
      case "getPriorityFee":
        return (await t.getFeeData()).maxPriorityFeePerGas;
      case "getLogs":
        return await t.getLogs(e.filter);
      case "getStorage":
        return await t.getStorage(e.address, e.position, e.blockTag);
      case "getTransaction":
        return await t.getTransaction(e.hash);
      case "getTransactionCount":
        return await t.getTransactionCount(e.address, e.blockTag);
      case "getTransactionReceipt":
        return await t.getTransactionReceipt(e.hash);
      case "getTransactionResult":
        return await t.getTransactionResult(e.hash);
    }
  }
  #Ue(t) {
    const e = Array.from(t).map((t) => t.config),
      r = this.#Ce.slice();
    !(function (t) {
      for (let e = t.length - 1; e > 0; e--) {
        const r = Math.floor(Math.random() * (e + 1)),
          n = t[e];
        (t[e] = t[r]), (t[r] = n);
      }
    })(r),
      r.sort((t, e) => t.priority - e.priority);
    for (const t of r) if (!t._lastFatalError && -1 === e.indexOf(t)) return t;
    return null;
  }
  #Le(t, e) {
    const r = this.#Ue(t);
    if (null == r) return null;
    const n = { config: r, result: null, didBump: !1, perform: null, staller: null },
      s = qo();
    return (
      (n.perform = (async () => {
        try {
          r.requests++;
          const t = await this._translatePerform(r.provider, e);
          n.result = { result: t };
        } catch (t) {
          r.errorResponses++, (n.result = { error: t });
        }
        const t = qo() - s;
        (r._totalTime += t), (r.rollingDuration = 0.95 * r.rollingDuration + 0.05 * t), (n.perform = null);
      })()),
      (n.staller = (async () => {
        var t;
        await ((t = r.stallTimeout),
        new Promise((e) => {
          setTimeout(e, t);
        })),
          (n.staller = null);
      })()),
      t.add(n),
      n
    );
  }
  async #Be() {
    let t = this.#Fe;
    if (!t) {
      const e = [];
      this.#Ce.forEach((t) => {
        e.push(
          (async () => {
            await (async function (t, e) {
              for (
                ;
                (t.blockNumber < 0 || t.blockNumber < e) &&
                (t._updateNumber ||
                  (t._updateNumber = (async () => {
                    try {
                      const e = await t.provider.getBlockNumber();
                      e > t.blockNumber && (t.blockNumber = e);
                    } catch (e) {
                      (t.blockNumber = -2), (t._lastFatalError = e), (t._lastFatalErrorTimestamp = qo());
                    }
                    t._updateNumber = null;
                  })()),
                await t._updateNumber,
                t.outOfSync++,
                !t._lastFatalError);

              );
            })(t, 0),
              t._lastFatalError || (t._network = await t.provider.getNetwork());
          })()
        );
      }),
        (this.#Fe = t =
          (async () => {
            await Promise.all(e);
            let t = null;
            for (const e of this.#Ce) {
              if (e._lastFatalError) continue;
              const r = e._network;
              null == t
                ? (t = r.chainId)
                : r.chainId !== t &&
                  k(!1, "cannot mix providers on different networks", "UNSUPPORTED_OPERATION", {
                    operation: "new FallbackProvider",
                  });
            }
          })());
    }
    await t;
  }
  async #De(t, e) {
    const r = [];
    for (const n of t)
      if (null != n.result) {
        const { tag: t, value: s } = Xo(e.method, n.result);
        r.push({ tag: t, value: s, weight: n.config.weight });
      }
    if (!(r.reduce((t, e) => t + e.weight, 0) < this.quorum)) {
      switch (e.method) {
        case "getBlockNumber": {
          -2 === this.#_e &&
            (this.#_e = Math.ceil(
              Z(
                tc(
                  this.quorum,
                  this.#Ce
                    .filter((t) => !t._lastFatalError)
                    .map((t) => ({ value: t.blockNumber, tag: Z(t.blockNumber).toString(), weight: t.weight }))
                )
              )
            ));
          const t = (function (t, e) {
            if (1 === t) return Z(tc(t, e), "%internal");
            const r = new Map(),
              n = (t, e) => {
                const n = r.get(t) || { result: t, weight: 0 };
                (n.weight += e), r.set(t, n);
              };
            for (const { weight: t, value: r } of e) {
              const e = Z(r);
              n(e - 1, t), n(e, t), n(e + 1, t);
            }
            let s,
              i = 0;
            for (const { weight: e, result: n } of r.values())
              e >= t && (e > i || (null != s && e === i && n > s)) && ((i = e), (s = n));
            return s;
          })(this.quorum, r);
          if (void 0 === t) return;
          return t > this.#_e && (this.#_e = t), this.#_e;
        }
        case "getGasPrice":
        case "getPriorityFee":
        case "estimateGas":
          return tc(this.quorum, r);
        case "getBlock":
          return "blockTag" in e && "pending" === e.blockTag ? ec(this.quorum, r) : Qo(this.quorum, r);
        case "call":
        case "chainId":
        case "getBalance":
        case "getTransactionCount":
        case "getCode":
        case "getStorage":
        case "getTransaction":
        case "getTransactionReceipt":
        case "getLogs":
          return Qo(this.quorum, r);
        case "broadcastTransaction":
          return ec(this.quorum, r);
      }
      k(!1, "unsupported method", "UNSUPPORTED_OPERATION", { operation: `_perform(${Jo(e.method)})` });
    }
  }
  async #Ge(t, e) {
    if (0 === t.size) throw new Error("no runners?!");
    const r = [];
    let n = 0;
    for (const e of t)
      e.perform && r.push(e.perform), e.staller ? r.push(e.staller) : e.didBump || ((e.didBump = !0), n++);
    const s = await this.#De(t, e);
    if (void 0 !== s) {
      if (s instanceof Error) throw s;
      return s;
    }
    for (let r = 0; r < n; r++) this.#Le(t, e);
    return (
      k(r.length > 0, "quorum not met", "SERVER_ERROR", {
        request: "%sub-requests",
        info: { request: e, results: Array.from(t).map((t) => Jo(t.result)) },
      }),
      await Promise.race(r),
      await this.#Ge(t, e)
    );
  }
  async _perform(t) {
    if ("broadcastTransaction" === t.method) {
      const e = this.#Ce.map((t) => null),
        r = this.#Ce.map(async ({ provider: r, weight: n }, s) => {
          try {
            const i = await r._perform(t);
            e[s] = Object.assign(Xo(t.method, { result: i }), { weight: n });
          } catch (r) {
            e[s] = Object.assign(Xo(t.method, { error: r }), { weight: n });
          }
        });
      for (;;) {
        const t = e.filter((t) => null != t);
        for (const { value: e } of t) if (!(e instanceof Error)) return e;
        const n = Qo(
          this.quorum,
          e.filter((t) => null != t)
        );
        if (b(n, "INSUFFICIENT_FUNDS")) throw n;
        const s = r.filter((t, r) => null == e[r]);
        if (0 === s.length) break;
        await Promise.race(s);
      }
      const n = ec(this.quorum, e);
      if (
        (k(void 0 !== n, "problem multi-broadcasting", "SERVER_ERROR", {
          request: "%sub-requests",
          info: { request: t, results: e.map(Jo) },
        }),
        n instanceof Error)
      )
        throw n;
      return n;
    }
    await this.#Be();
    const e = new Set();
    let r = 0;
    for (;;) {
      const n = this.#Le(e, t);
      if (null == n) break;
      if (((r += n.config.weight), r >= this.quorum)) break;
    }
    const n = await this.#Ge(e, t);
    for (const t of e) t.perform && null == t.result && t.config.lateResponses++;
    return n;
  }
  async destroy() {
    for (const { provider: t } of this.#Ce) t.destroy();
    super.destroy();
  }
}
const nc = "goerli kovan sepolia classicKotti optimism-goerli arbitrum-goerli matic-mumbai bnbt".split(" ");
function sc(t, e) {
  null == e && (e = {});
  const r = (t) =>
    "-" !== e[t] &&
    ("string" == typeof e.exclusive ? t === e.exclusive : !Array.isArray(e.exclusive) || -1 !== e.exclusive.indexOf(t));
  if ("string" == typeof t && t.match(/^https?:/)) return new bo(t);
  if (
    ("string" == typeof t && t.match(/^wss?:/)) ||
    ((n = t) && "function" == typeof n.send && "function" == typeof n.close)
  )
    return new Go(t);
  var n;
  let s = null;
  try {
    s = Ta.from(t);
  } catch (t) {}
  const i = [];
  if (
    (r("publicPolygon") &&
      s &&
      ("matic" === s.name
        ? i.push(new bo("https://polygon-rpc.com/", s, { staticNetwork: s }))
        : "matic-amoy" === s.name && i.push(new bo("https://rpc-amoy.polygon.technology/", s, { staticNetwork: s }))),
    r("alchemy"))
  )
    try {
      i.push(new No(t, e.alchemy));
    } catch (t) {}
  if (r("ankr") && null != e.ankr)
    try {
      i.push(new Eo(t, e.ankr));
    } catch (t) {}
  if (r("chainstack"))
    try {
      i.push(new To(t, e.chainstack));
    } catch (t) {}
  if (r("cloudflare"))
    try {
      i.push(new Oo(t));
    } catch (t) {}
  if (r("etherscan"))
    try {
      i.push(new Co(t, e.etherscan));
    } catch (t) {}
  if (r("infura"))
    try {
      let r,
        n = e.infura;
      "object" == typeof n && ((r = n.projectSecret), (n = n.projectId)), i.push(new jo(t, n, r));
    } catch (t) {}
  if (r("quicknode"))
    try {
      let r = e.quicknode;
      i.push(new Vo(t, r));
    } catch (t) {}
  if (
    (k(i.length, "unsupported default network", "UNSUPPORTED_OPERATION", { operation: "getDefaultProvider" }),
    1 === i.length)
  )
    return i[0];
  let a = Math.floor(i.length / 2);
  return (
    a > 2 && (a = 2),
    s && -1 !== nc.indexOf(s.name) && (a = 1),
    e && e.quorum && (a = e.quorum),
    new rc(i, void 0, { quorum: a })
  );
}
class ic extends eo {
  signer;
  #$e;
  #Me;
  constructor(t) {
    super(t.provider), m(this, { signer: t }), (this.#$e = null), (this.#Me = 0);
  }
  async getAddress() {
    return this.signer.getAddress();
  }
  connect(t) {
    return new ic(this.signer.connect(t));
  }
  async getNonce(t) {
    if ("pending" === t) {
      null == this.#$e && (this.#$e = super.getNonce("pending"));
      const t = this.#Me;
      return (await this.#$e) + t;
    }
    return super.getNonce(t);
  }
  increment() {
    this.#Me++;
  }
  reset() {
    (this.#Me = 0), (this.#$e = null);
  }
  async sendTransaction(t) {
    const e = this.getNonce("pending");
    return (
      this.increment(),
      ((t = await this.signer.populateTransaction(t)).nonce = await e),
      await this.signer.sendTransaction(t)
    );
  }
  signTransaction(t) {
    return this.signer.signTransaction(t);
  }
  signMessage(t) {
    return this.signer.signMessage(t);
  }
  signTypedData(t, e, r) {
    return this.signer.signTypedData(t, e, r);
  }
}
class ac extends yo {
  #k;
  #je;
  constructor(t, e, r) {
    const n = Object.assign({}, null != r ? r : {}, { batchMaxCount: 1 });
    E(t && t.request, "invalid EIP-1193 provider", "ethereum", t),
      super(e, n),
      (this.#je = null),
      r && r.providerInfo && (this.#je = r.providerInfo),
      (this.#k = async (e, r) => {
        const n = { method: e, params: r };
        this.emit("debug", { action: "sendEip1193Request", payload: n });
        try {
          const e = await t.request(n);
          return this.emit("debug", { action: "receiveEip1193Result", result: e }), e;
        } catch (t) {
          const e = new Error(t.message);
          throw (
            ((e.code = t.code),
            (e.data = t.data),
            (e.payload = n),
            this.emit("debug", { action: "receiveEip1193Error", error: e }),
            e)
          );
        }
      });
  }
  get providerInfo() {
    return this.#je;
  }
  async send(t, e) {
    return await this._start(), await super.send(t, e);
  }
  async _send(t) {
    E(!Array.isArray(t), "EIP-1193 does not support batch request", "payload", t);
    try {
      const e = await this.#k(t.method, t.params || []);
      return [{ id: t.id, result: e }];
    } catch (e) {
      return [{ id: t.id, error: { code: e.code, data: e.data, message: e.message } }];
    }
  }
  getRpcError(t, e) {
    switch ((e = JSON.parse(JSON.stringify(e))).error.code || -1) {
      case 4001:
        e.error.message = `ethers-user-denied: ${e.error.message}`;
        break;
      case 4200:
        e.error.message = `ethers-unsupported: ${e.error.message}`;
    }
    return super.getRpcError(t, e);
  }
  async hasSigner(t) {
    null == t && (t = 0);
    const e = await this.send("eth_accounts", []);
    return "number" == typeof t
      ? e.length > t
      : ((t = t.toLowerCase()), 0 !== e.filter((e) => e.toLowerCase() === t).length);
  }
  async getSigner(t) {
    if ((null == t && (t = 0), !(await this.hasSigner(t))))
      try {
        await this.#k("eth_requestAccounts", []);
      } catch (t) {
        const e = t.payload;
        throw this.getRpcError(e, { id: e.id, error: t });
      }
    return await super.getSigner(t);
  }
  static async discover(t) {
    if ((null == t && (t = {}), t.provider)) return new ac(t.provider);
    const e = t.window ? t.window : "undefined" != typeof window ? window : null;
    if (null == e) return null;
    const r = t.anyProvider;
    if (r && e.ethereum) return new ac(e.ethereum);
    if (!("addEventListener" in e && "dispatchEvent" in e && "removeEventListener" in e)) return null;
    const n = t.timeout ? t.timeout : 300;
    return 0 === n
      ? null
      : await new Promise((s, i) => {
          let a = [];
          const o = (t) => {
              a.push(t.detail), r && c();
            },
            c = () => {
              if ((clearTimeout(l), a.length))
                if (t && t.filter) {
                  const e = t.filter(a.map((t) => Object.assign({}, t.info)));
                  if (null == e) s(null);
                  else if (e instanceof ac) s(e);
                  else {
                    let t = null;
                    if (e.uuid) {
                      t = a.filter((t) => e.uuid === t.info.uuid)[0];
                    }
                    if (t) {
                      const { provider: e, info: r } = t;
                      s(new ac(e, void 0, { providerInfo: r }));
                    } else i(v("filter returned unknown info", "UNSUPPORTED_OPERATION", { value: e }));
                  }
                } else {
                  const { provider: t, info: e } = a[0];
                  s(new ac(t, void 0, { providerInfo: e }));
                }
              else s(null);
              e.removeEventListener("eip6963:announceProvider", o);
            },
            l = setTimeout(() => {
              c();
            }, n);
          e.addEventListener("eip6963:announceProvider", o), e.dispatchEvent(new Event("eip6963:requestProvider"));
        });
  }
}
class oc extends bo {
  apiKey;
  constructor(t, e) {
    null == t && (t = "mainnet");
    const r = Ta.from(t);
    null == e && (e = null);
    super(oc.getRequest(r), r, { staticNetwork: r }), m(this, { apiKey: e });
  }
  _getProvider(t) {
    try {
      return new oc(t, this.apiKey);
    } catch (t) {}
    return super._getProvider(t);
  }
  isCommunityResource() {
    return null === this.apiKey;
  }
  getRpcRequest(t) {
    const e = super.getRpcRequest(t);
    return (
      e && "eth_estimateGas" === e.method && 1 == e.args.length && ((e.args = e.args.slice()), e.args.push("latest")), e
    );
  }
  getRpcError(t, e) {
    const r = e ? e.error : null;
    if (r && -32015 === r.code && !A(r.data || "", !0)) {
      const t = {
        "assert(false)": "01",
        "arithmetic underflow or overflow": "11",
        "division or modulo by zero": "12",
        "out-of-bounds array access; popping on an empty array": "31",
        "out-of-bounds access of an array or bytesN": "32",
      };
      let e = "";
      "VM execution error." === r.message ? (e = t[r.data] || "") : t[r.message || ""] && (e = t[r.message || ""]),
        e &&
          ((r.message += ` (reverted: ${r.data})`),
          (r.data = "0x4e487b7100000000000000000000000000000000000000000000000000000000000000" + e));
    } else r && -32e3 === r.code && "wrong transaction nonce" === r.message && (r.message += " (nonce too low)");
    return super.getRpcError(t, e);
  }
  static getRequest(t) {
    const e = new It(
      (function (t) {
        switch (t) {
          case "mainnet":
            return "https://eth.blockscout.com/api/eth-rpc";
          case "sepolia":
            return "https://eth-sepolia.blockscout.com/api/eth-rpc";
          case "holesky":
            return "https://eth-holesky.blockscout.com/api/eth-rpc";
          case "classic":
            return "https://etc.blockscout.com/api/eth-rpc";
          case "arbitrum":
            return "https://arbitrum.blockscout.com/api/eth-rpc";
          case "base":
            return "https://base.blockscout.com/api/eth-rpc";
          case "base-sepolia":
            return "https://base-sepolia.blockscout.com/api/eth-rpc";
          case "matic":
            return "https://polygon.blockscout.com/api/eth-rpc";
          case "optimism":
            return "https://optimism.blockscout.com/api/eth-rpc";
          case "optimism-sepolia":
            return "https://optimism-sepolia.blockscout.com/api/eth-rpc";
          case "xdai":
            return "https://gnosis.blockscout.com/api/eth-rpc";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)
    );
    return (e.allowGzip = !0), e;
  }
}
const cc = "62e1ad51b37b8e00394bda3b";
class lc extends bo {
  applicationId;
  applicationSecret;
  constructor(t, e, r) {
    null == t && (t = "mainnet");
    const n = Ta.from(t);
    null == e && (e = cc), null == r && (r = null);
    const s = { staticNetwork: n };
    super(lc.getRequest(n, e, r), n, s), m(this, { applicationId: e, applicationSecret: r });
  }
  _getProvider(t) {
    try {
      return new lc(t, this.applicationId, this.applicationSecret);
    } catch (t) {}
    return super._getProvider(t);
  }
  static getRequest(t, e, r) {
    null == e && (e = cc);
    const n = new It(
      `https://${(function (t) {
        switch (t) {
          case "mainnet":
            return "eth-mainnet.gateway.pokt.network";
          case "goerli":
            return "eth-goerli.gateway.pokt.network";
          case "matic":
            return "poly-mainnet.gateway.pokt.network";
          case "matic-mumbai":
            return "polygon-mumbai-rpc.gateway.pokt.network";
        }
        E(!1, "unsupported network", "network", t);
      })(t.name)}/v1/lb/${e}`
    );
    return (
      (n.allowGzip = !0),
      r && n.setCredentials("", r),
      e === cc && (n.retryFunc = async (t, e, r) => (so("PocketProvider"), !0)),
      n
    );
  }
  isCommunityResource() {
    return this.applicationId === cc;
  }
}
const uc = void 0;
class hc extends eo {
  address;
  #ze;
  constructor(t, e) {
    super(e), E(t && "function" == typeof t.sign, "invalid private key", "privateKey", "[ REDACTED ]"), (this.#ze = t);
    m(this, { address: un(this.signingKey.publicKey) });
  }
  get signingKey() {
    return this.#ze;
  }
  get privateKey() {
    return this.signingKey.privateKey;
  }
  async getAddress() {
    return this.address;
  }
  connect(t) {
    return new hc(this.#ze, t);
  }
  async signTransaction(t) {
    t = ki(t);
    const { to: e, from: r } = await g({
      to: t.to ? Br(t.to, this) : void 0,
      from: t.from ? Br(t.from, this) : void 0,
    });
    null != e && (t.to = e),
      null != r && (t.from = r),
      null != t.from &&
        (E(Ar(t.from) === this.address, "transaction from address mismatch", "tx.from", t.from), delete t.from);
    const n = In.from(t);
    return (n.signature = this.signingKey.sign(n.unsignedHash)), n.serialized;
  }
  async signMessage(t) {
    return this.signMessageSync(t);
  }
  signMessageSync(t) {
    return this.signingKey.sign($n(t)).serialized;
  }
  authorizeSync(t) {
    E("string" == typeof t.address, "invalid address for authorizeSync", "auth.address", t);
    const e = this.signingKey.sign(An(t));
    return Object.assign(
      {},
      { address: Ar(t.address), nonce: q(t.nonce || 0), chainId: q(t.chainId || 0) },
      { signature: e }
    );
  }
  async authorize(t) {
    return (
      (t = Object.assign({}, t, { address: await Br(t.address, this) })),
      this.authorizeSync(await this.populateAuthorization(t))
    );
  }
  async signTypedData(t, e, r) {
    const n = await ls.resolveNames(t, e, r, async (t) => {
      k(null != this.provider, "cannot resolve ENS names without a provider", "UNSUPPORTED_OPERATION", {
        operation: "resolveName",
        info: { name: t },
      });
      const e = await this.provider.resolveName(t);
      return k(null != e, "unconfigured ENS name", "UNCONFIGURED_NAME", { value: t }), e;
    });
    return this.signingKey.sign(ls.hash(n.domain, e, n.value)).serialized;
  }
}
const dc = " !#$%&'()*+,-./<=>?@[]^_`{|}~",
  fc = /^[a-z]*$/i;
function pc(t, e) {
  let r = 97;
  return t.reduce(
    (t, n) => (n === e ? r++ : n.match(fc) ? t.push(String.fromCharCode(r) + n) : ((r = 97), t.push(n)), t),
    []
  );
}
function gc(t) {
  return (
    E("0" === t[0], "unsupported auwl data", "data", t),
    (function (t, e) {
      for (let r = 28; r >= 0; r--) t = t.split(dc[r]).join(e.substring(2 * r, 2 * r + 2));
      const r = [],
        n = t.replace(/(:|([0-9])|([A-Z][a-z]*))/g, (t, e, n, s) => {
          if (n) for (let t = parseInt(n); t >= 0; t--) r.push(";");
          else r.push(e.toLowerCase());
          return "";
        });
      if (n) throw new Error(`leftovers: ${JSON.stringify(n)}`);
      return pc(pc(r, ";"), ":");
    })(t.substring(59), t.substring(1, 59))
  );
}
class mc {
  locale;
  constructor(t) {
    m(this, { locale: t });
  }
  split(t) {
    return t.toLowerCase().split(/\s+/g);
  }
  join(t) {
    return t.join(" ");
  }
}
class yc extends mc {
  #_;
  #Ve;
  constructor(t, e, r) {
    super(t), (this.#_ = e), (this.#Ve = r), (this.#Ke = null);
  }
  get _data() {
    return this.#_;
  }
  _decodeWords() {
    return gc(this.#_);
  }
  #Ke;
  #He() {
    if (null == this.#Ke) {
      const t = this._decodeWords();
      if (Cn(t.join("\n") + "\n") !== this.#Ve) throw new Error(`BIP39 Wordlist for ${this.locale} FAILED`);
      this.#Ke = t;
    }
    return this.#Ke;
  }
  getWord(t) {
    const e = this.#He();
    return E(t >= 0 && t < e.length, `invalid word index: ${t}`, "index", t), e[t];
  }
  getWordIndex(t) {
    return this.#He().indexOf(t);
  }
}
let bc = null;
class wc extends yc {
  constructor() {
    super(
      "en",
      "0erleonalorenseinceregesticitStanvetearctssi#ch2Athck&tneLl0And#Il.yLeOutO=S|S%b/ra@SurdU'0Ce[Cid|CountCu'Hie=IdOu,-Qui*Ro[TT]T%T*[Tu$0AptDD-tD*[Ju,M.UltV<)Vi)0Rob-0FairF%dRaid0A(EEntRee0Ead0MRRp%tS!_rmBumCoholErtI&LLeyLowMo,O}PhaReadySoT Ways0A>urAz(gOngOuntU'd0Aly,Ch%Ci|G G!GryIm$K!Noun)Nu$O` Sw T&naTiqueXietyY1ArtOlogyPe?P!Pro=Ril1ChCt-EaEnaGueMMedM%MyOundR<+Re,Ri=RowTTefa@Ti,Tw%k0KPe@SaultSetSi,SumeThma0H!>OmTa{T&dT.udeTra@0Ct]D.Gu,NtTh%ToTumn0Era+OcadoOid0AkeA*AyEsomeFulKw?d0Is:ByChel%C#D+GL<)Lc#y~MbooN<aNn RRelyRga(R*lSeS-SketTt!3A^AnAutyCau'ComeEfF%eG(Ha=H(dLie=LowLtN^Nef./TrayTt Twe&Y#d3Cyc!DKeNdOlogyRdR`Tt _{AdeAmeAnketA,EakE[IndOodO[omOu'UeUrUsh_rdAtDyIlMbNeNusOkO,Rd R(gRrowSsTtomUn)XY_{etA(AndA[A=EadEezeI{Id+IefIghtIngIskOccoliOk&OnzeOomO` OwnUsh2Bb!DdyD+tFf$oIldLbLkL!tNd!Nk Rd&Rg R,SS(e[SyTt Y Zz:Bba+B(B!CtusGeKe~LmM aMpNN$N)lNdyNn#NoeNvasNy#Pab!P.$Pta(RRb#RdRgoRpetRryRtSeShS(o/!Su$TT$ogT^Teg%yTt!UghtU'Ut]Ve3Il(gL yM|NsusNturyRe$Rta(_irAlkAmp]An+AosApt Ar+A'AtEapE{Ee'EfErryE,I{&IefIldIm}yOi)Oo'R#-U{!UnkUrn0G?Nnam#Rc!Tiz&TyVil_imApArifyAwAyE<ErkEv I{I|IffImbIn-IpO{OgO'O`OudOwnUbUmpU, Ut^_^A,C#utDeFfeeIlInL!@L%LumnMb(eMeMf%tM-Mm#Mp<yNc tNdu@NfirmNg*[N}@Nsid NtrolNv()OkOlPp PyR$ReRnR*@/Tt#U^UntryUp!Ur'Us(V Yo>_{Ad!AftAmA}AshAt AwlAzyEamEd.EekEwI{etImeIspIt-OpO[Ou^OwdUci$UelUi'Umb!Un^UshYY,$2BeLtu*PPbo?dRiousRr|Rta(R=Sh]/omTe3C!:DMa+MpN)Ng R(gShUght WnY3AlBa>BrisCadeCemb CideCl(eC%a>C*a'ErF&'F(eFyG*eLayLiv M<dMi'Ni$Nti,NyP?tP&dPos.P`PutyRi=ScribeS tSignSkSpair/royTailTe@VelopVi)Vo>3AgramAlAm#dAryCeE'lEtFf G.$Gn.yLemmaNn NosaurRe@RtSag*eScov Sea'ShSmi[S%d Splay/<)V tVideV%)Zzy5Ct%Cum|G~Lph(Ma(Na>NkeyN%OrSeUb!Ve_ftAg#AmaA,-AwEamE[IftIllInkIpI=OpUmY2CkMbNeR(g/T^Ty1Arf1Nam-:G G!RlyRnR`Sily/Sy1HoOlogyOnomy0GeItUca>1F%t0G1GhtTh 2BowD E@r-Eg<tEm|Eph<tEvat%I>Se0B?kBodyBra)Er+Ot]PloyPow Pty0Ab!A@DD![D%'EmyErgyF%)Ga+G(eH<)JoyLi,OughR-hRollSu*T Ti*TryVelope1Isode0U$Uip0AA'OdeOs]R%Upt0CapeSayS&)Ta>0Ern$H-s1Id&)IlOkeOl=1A@Amp!Ce[Ch<+C.eCludeCu'Ecu>Erci'Hau,Hib.I!I,ItOt-P<dPe@Pi*Pla(Po'P*[T&dTra0EEbrow:Br-CeCultyDeIntI`~L'MeMilyMousNNcyNtasyRmSh]TT$Th TigueUltV%.e3Atu*Bru?yD $EEdElMa!N)/iv$T^V W3B Ct]EldGu*LeLmLt N$NdNeNg NishReRmR,Sc$ShTT}[X_gAmeAshAtAv%EeIghtIpOatO{O%Ow UidUshY_mCusGIlLd~owOdOtR)Re,R+tRkRtu}RumRw?dSsil/ UndX_gi!AmeEqu|EshI&dIn+OgOntO,OwnOz&U.2ElNNnyRna)RyTu*:D+tInLaxy~ yMePRa+Rba+Rd&Rl-Rm|SSpTeTh U+Ze3N $NiusN*Nt!Nu(e/u*2O,0AntFtGg!Ng RaffeRlVe_dAn)A*A[IdeImp'ObeOomOryO=OwUe_tDde[LdOdO'RillaSpelSsipV nWn_bA)A(AntApeA[Av.yEatE&IdIefItOc yOupOwUnt_rdE[IdeIltIt?N3M:B.IrLfMm M, NdPpyRb%RdRshR=,TVeWkZ?d3AdAl`ArtAvyD+hogIght~oLmetLpNRo3Dd&Gh~NtPRe/%y5BbyCkeyLdLeLiday~owMeNeyOdPeRnRr%R'Sp.$/TelUrV 5BGeM<Mb!M%Nd*dNgryNtRd!RryRtSb<d3Brid:1EOn0EaEntifyLe2N%e4LLeg$L}[0A+Ita>M&'Mu}Pa@Po'Pro=Pul'0ChCludeComeC*a'DexD-a>Do%Du,ryF<tFl-tF%mHa!H .Iti$Je@JuryMa>N Noc|PutQuiryS<eSe@SideSpi*/$lTa@T e,ToVe,V.eVol=3On0L<dOla>Sue0Em1Ory:CketGu?RZz3AlousAns~yWel9BInKeUr}yY5D+I)MpNg!Ni%Nk/:Ng?oo3EnEpT^upY3CkDD}yNdNgdomSsTT^&TeTt&Wi4EeIfeO{Ow:BBelB%Dd DyKeMpNgua+PtopR+T T(UghUndryVaWWnWsu.Y Zy3Ad AfArnA=Ctu*FtGG$G&dIsu*M#NdNg`NsOp?dSs#Tt Vel3ArB tyBr?yC&'FeFtGhtKeMbM.NkOnQuid/Tt!VeZ?d5AdAnB, C$CkG-NelyNgOpTt yUdUn+VeY$5CkyGga+Mb N?N^Xury3R-s:Ch(eDG-G}tIdIlInJ%KeMm$NNa+Nda>NgoNs]Nu$P!Rb!R^Rg(R(eRketRria+SkSs/ T^T i$ThTrixTt XimumZe3AdowAnAsu*AtCh<-D$DiaLodyLtMb M%yNt]NuRcyR+R.RryShSsa+T$Thod3Dd!DnightLk~]M-NdNimumN%Nu>Rac!Rr%S ySs/akeXXedXtu*5Bi!DelDifyMM|N.%NkeyN, N`OnR$ReRn(gSqu.oTh T]T%Unta(U'VeVie5ChFf(LeLtiplySc!SeumShroomS-/Tu$3Self/ yTh:I=MePk(Rrow/yT]Tu*3ArCkEdGati=G!@I` PhewR=/TTw%kUtr$V WsXt3CeGht5B!I'M(eeOd!Rm$R`SeTab!TeTh(gTi)VelW5C!?Mb R'T:K0EyJe@Li+Scu*S =Ta(Vious0CurE<Tob 0Or1FF Fi)T&2L1Ay0DI=Ymp-0It0CeEI#L(eLy1EnEraIn]Po'T]1An+B.Ch?dD D(?yG<I|Ig($Ph<0Tr-h0H 0Tdo%T TputTside0AlEnEr0NN 0Yg&0/ 0O}:CtDd!GeIrLa)LmNdaNelN-N` P RadeR|RkRrotRtySsT^ThTi|TrolTt nU'VeYm|3A)AnutArAs<tL-<NN$tyNcilOp!Pp Rfe@Rm.Rs#T2O}OtoRa'Ys-$0AnoCn-Ctu*E)GGe#~LotNkO} Pe/olT^Zza_)A}tA,-A>AyEa'Ed+U{UgUn+2EmEtIntL?LeLi)NdNyOlPul?Rt]S.]Ssib!/TatoTt yV tyWd W _@i)Ai'Ed-tEf Epa*Es|EttyEv|I)IdeIm?yIntI%.yIs#Iva>IzeOb!mO)[Odu)Of.OgramOje@Omo>OofOp tyOsp O>@OudOvide2Bl-Dd(g~LpL'Mpk(N^PilPpyR^a'R.yRpo'R'ShTZz!3Ramid:99Al.yAntumArt E,]I{ItIzO>:Bb.Cco#CeCkD?DioIlInI'~yMpN^NdomN+PidReTeTh V&WZ%3AdyAlAs#BelBuildC$lCei=CipeC%dCyc!Du)F!@F%mFu'G]G*tGul?Je@LaxLea'LiefLyMa(Memb M(dMo=Nd NewNtOp&PairPeatPla)P%tQui*ScueSemb!Si,Sour)Sp#'SultTi*T*atTurnUn]Ve$ViewW?d2Y`m0BBb#CeChDeD+F!GhtGidNgOtPp!SkTu$V$V 5AdA,BotBu,CketM<)OfOkieOmSeTa>UghUndU>Y$5Bb DeGLeNNwayR$:DDd!D}[FeIlLadLm#L#LtLu>MeMp!NdTisfyToshiU)Usa+VeY1A!AnA*Att E}HemeHoolI&)I[%sOrp]OutRapRe&RiptRub1AAr^As#AtC#dC*tCt]Cur.yEdEkGm|Le@~M(?Ni%N'Nt&)RiesRvi)Ss]Tt!TupV&_dowAftAllowA*EdEllEriffIeldIftI}IpIv O{OeOotOpOrtOuld O=RimpRugUff!Y0Bl(gCkDeE+GhtGnL|Lk~yLv Mil?Mp!N)NgR&/ Tua>XZe1A>Et^IIllInIrtUll0AbAmEepEnd I)IdeIghtImOg<OtOwUsh0AllArtI!OkeOo`0A{AkeApIffOw0ApCc Ci$CkDaFtL?Ldi LidLut]L=Me#eNgOnRryRtUlUndUpUr)U`0A)A*Ati$AwnEakEci$EedEllEndH eI)Id IkeInIr.L.OilOns%O#OrtOtRayReadR(gY0Ua*UeezeUir*l_b!AdiumAffA+AirsAmpAndArtA>AyEakEelEmEpE*oI{IllIngO{Oma^O}OolOryO=Ra>gyReetRikeR#gRugg!Ud|UffUmb!Y!0Bje@Bm.BwayC)[ChDd&Ff G?G+,ItMm NNnyN'tP PplyP*meReRfa)R+Rpri'RroundR=ySpe@/a(1AllowAmpApArmE?EetIftImIngIt^Ord1MbolMptomRup/em:B!Ck!GIlL|LkNkPeR+tSk/eTtooXi3A^Am~NN<tNnisNtRm/Xt_nkAtEmeEnE%yE*EyIngIsOughtReeRi=RowUmbUnd 0CketDeG LtMb MeNyPRedSsueT!5A,BaccoDayDdl EGe` I!tK&MatoM%rowNeNgueNightOlO`PP-Pp!R^RnadoRtoi'SsT$Uri,W?dW WnY_{AdeAff-Ag-A(Ansf ApAshA=lAyEatEeEndI$IbeI{Igg ImIpOphyOub!U{UeUlyUmpetU,U`Y2BeIt]Mb!NaN}lRkeyRnRt!1El=EntyI)InI,O1PeP-$:5Ly5B*lla0Ab!Awa*C!Cov D DoFairFoldHappyIf%mIqueItIv 'KnownLo{TilUsu$Veil1Da>GradeHoldOnP Set1B<Ge0A+EEdEfulE![U$0Il.y:C<tCuumGueLidL!yL=NNishP%Rious/Ult3H-!L=tNd%Ntu*NueRbRifyRs]RyS'lT <3Ab!Br<tCiousCt%yDeoEw~a+Nta+Ol(Rtu$RusSaS.Su$T$Vid5C$I)IdLc<oLumeTeYa+:GeG#ItLk~LnutNtRfa*RmRri%ShSp/eT VeY3Al`Ap#ArA'lA` BDd(gEk&dIrdLcome/T_!AtEatEelEnE*IpIsp 0DeD`FeLd~NNdowNeNgNkNn Nt ReSdomSeShT}[5LfM<Nd OdOlRdRkRldRryR`_pE{E,!I,I>Ong::Rd3Ar~ow9UUngU`:3BraRo9NeO",
      "0x3c8acc1e7b08d8e76f9fda015ef48dc8c710a73cb7e0f77b2c18a9b5a7adde60"
    );
  }
  static wordlist() {
    return null == bc && (bc = new wc()), bc;
  }
}
function vc(t) {
  return (((1 << t) - 1) << (8 - t)) & 255;
}
function kc(t, e) {
  R("NFKD"), null == e && (e = wc.wordlist());
  const r = e.split(t);
  E(r.length % 3 == 0 && r.length >= 12 && r.length <= 24, "invalid mnemonic length", "mnemonic", "[ REDACTED ]");
  const n = new Uint8Array(Math.ceil((11 * r.length) / 8));
  let s = 0;
  for (let t = 0; t < r.length; t++) {
    let i = e.getWordIndex(r[t].normalize("NFKD"));
    E(i >= 0, `invalid mnemonic word at index ${t}`, "mnemonic", "[ REDACTED ]");
    for (let t = 0; t < 11; t++) i & (1 << (10 - t)) && (n[s >> 3] |= 1 << (7 - (s % 8))), s++;
  }
  const i = (32 * r.length) / 3,
    a = vc(r.length / 3);
  return (
    E(
      (x(rr(n.slice(0, i / 8)))[0] & a) === (n[n.length - 1] & a),
      "invalid mnemonic checksum",
      "mnemonic",
      "[ REDACTED ]"
    ),
    _(n.slice(0, i / 8))
  );
}
function Ec(t, e) {
  E(t.length % 4 == 0 && t.length >= 16 && t.length <= 32, "invalid entropy size", "entropy", "[ REDACTED ]"),
    null == e && (e = wc.wordlist());
  const r = [0];
  let n = 11;
  for (let e = 0; e < t.length; e++)
    n > 8
      ? ((r[r.length - 1] <<= 8), (r[r.length - 1] |= t[e]), (n -= 8))
      : ((r[r.length - 1] <<= n),
        (r[r.length - 1] |= t[e] >> (8 - n)),
        r.push(t[e] & (((1 << (8 - n)) - 1) & 255)),
        (n += 3));
  const s = t.length / 4,
    i = parseInt(rr(t).substring(2, 4), 16) & vc(s);
  return (r[r.length - 1] <<= s), (r[r.length - 1] |= i >> (8 - s)), e.join(r.map((t) => e.getWord(t)));
}
const Pc = {};
class Nc {
  phrase;
  password;
  wordlist;
  entropy;
  constructor(t, e, r, n, s) {
    null == n && (n = ""),
      null == s && (s = wc.wordlist()),
      T(t, Pc, "Mnemonic"),
      m(this, { phrase: r, password: n, wordlist: s, entropy: e });
  }
  computeSeed() {
    const t = gt("mnemonic" + this.password, "NFKD");
    return Be(gt(this.phrase, "NFKD"), t, 2048, 64, "sha512");
  }
  static fromPhrase(t, e, r) {
    const n = kc(t, r);
    return (t = Ec(x(n), r)), new Nc(Pc, n, t, e, r);
  }
  static fromEntropy(t, e, r) {
    const n = x(t, "entropy"),
      s = Ec(n, r);
    return new Nc(Pc, _(n), s, e, r);
  }
  static entropyToPhrase(t, e) {
    return Ec(x(t, "entropy"), e);
  }
  static phraseToEntropy(t, e) {
    return kc(t, e);
  }
  static isValidMnemonic(t, e) {
    try {
      return kc(t, e), !0;
    } catch (t) {}
    return !1;
  }
}
function Rc(t) {
  return "string" != typeof t || t.startsWith("0x") || (t = "0x" + t), I(t);
}
function Tc(t, e) {
  for (t = String(t); t.length < e; ) t = "0" + t;
  return t;
}
function Oc(t) {
  return "string" == typeof t ? gt(t, "NFKC") : I(t);
}
function xc(t, e) {
  const r = e.match(/^([a-z0-9$_.-]*)(:([a-z]+))?(!)?$/i);
  E(null != r, "invalid path", "path", e);
  const n = r[1],
    s = r[3],
    i = "!" === r[4];
  let a = t;
  for (const t of n.toLowerCase().split(".")) {
    if (Array.isArray(a)) {
      if (!t.match(/^[0-9]+$/)) break;
      a = a[parseInt(t)];
    } else if ("object" == typeof a) {
      let e = null;
      for (const r in a)
        if (r.toLowerCase() === t) {
          e = a[r];
          break;
        }
      a = e;
    } else a = null;
    if (null == a) break;
  }
  if ((E(!i || null != a, "missing required value", "path", n), s && null != a)) {
    if ("int" === s) {
      if ("string" == typeof a && a.match(/^-?[0-9]+$/)) return parseInt(a);
      if (Number.isSafeInteger(a)) return a;
    }
    if ("number" === s && "string" == typeof a && a.match(/^-?[0-9.]*$/)) return parseFloat(a);
    if ("data" === s && "string" == typeof a) return Rc(a);
    if ("array" === s && Array.isArray(a)) return a;
    if (s === typeof a) return a;
    E(!1, `wrong type found for ${s} `, "path", n);
  }
  return a;
}
const Ic = "m/44'/60'/0'/0/0";
function Ac(t) {
  try {
    const e = JSON.parse(t);
    if (3 === (null != e.version ? parseInt(e.version) : 0)) return !0;
  } catch (t) {}
  return !1;
}
function Sc(t, e) {
  const r = x(e),
    n = xc(t, "crypto.ciphertext:data!");
  E(
    _(Ie(F([r.slice(16, 32), n]))).substring(2) === xc(t, "crypto.mac:string!").toLowerCase(),
    "incorrect password",
    "password",
    "[ REDACTED ]"
  );
  const s = (function (t, e, r) {
      if ("aes-128-ctr" === xc(t, "crypto.cipher:string")) {
        const n = xc(t, "crypto.cipherparams.iv:data!");
        return _(new u(e, n).decrypt(r));
      }
      k(!1, "unsupported cipher", "UNSUPPORTED_OPERATION", { operation: "decrypt" });
    })(t, r.slice(0, 16), n),
    i = un(s);
  if (t.address) {
    let e = t.address.toLowerCase();
    e.startsWith("0x") || (e = "0x" + e), E(Ar(e) === i, "keystore address/privateKey mismatch", "address", t.address);
  }
  const a = { address: i, privateKey: s };
  if ("0.1" === xc(t, "x-ethers.version:string")) {
    const e = r.slice(32, 64),
      n = xc(t, "x-ethers.mnemonicCiphertext:data!"),
      s = xc(t, "x-ethers.mnemonicCounter:data!"),
      i = new u(e, s);
    a.mnemonic = {
      path: xc(t, "x-ethers.path:string") || Ic,
      locale: xc(t, "x-ethers.locale:string") || "en",
      entropy: _(x(i.decrypt(n))),
    };
  }
  return a;
}
function Cc(t) {
  const e = xc(t, "crypto.kdf:string");
  if (e && "string" == typeof e) {
    if ("scrypt" === e.toLowerCase()) {
      const r = xc(t, "crypto.kdfparams.salt:data!"),
        n = xc(t, "crypto.kdfparams.n:int!"),
        s = xc(t, "crypto.kdfparams.r:int!"),
        i = xc(t, "crypto.kdfparams.p:int!");
      E(n > 0 && !(n & (n - 1)), "invalid kdf.N", "kdf.N", n), E(s > 0 && i > 0, "invalid kdf", "kdf", e);
      const a = xc(t, "crypto.kdfparams.dklen:int!");
      return E(32 === a, "invalid kdf.dklen", "kdf.dflen", a), { name: "scrypt", salt: r, N: n, r: s, p: i, dkLen: 64 };
    }
    if ("pbkdf2" === e.toLowerCase()) {
      const e = xc(t, "crypto.kdfparams.salt:data!"),
        r = xc(t, "crypto.kdfparams.prf:string!"),
        n = r.split("-").pop();
      E("sha256" === n || "sha512" === n, "invalid kdf.pdf", "kdf.pdf", r);
      const s = xc(t, "crypto.kdfparams.c:int!"),
        i = xc(t, "crypto.kdfparams.dklen:int!");
      return (
        E(32 === i, "invalid kdf.dklen", "kdf.dklen", i), { name: "pbkdf2", salt: e, count: s, dkLen: i, algorithm: n }
      );
    }
  }
  E(!1, "unsupported key-derivation function", "kdf", e);
}
function _c(t, e) {
  const r = JSON.parse(t),
    n = Oc(e),
    s = Cc(r);
  if ("pbkdf2" === s.name) {
    const { salt: t, count: e, dkLen: i, algorithm: a } = s;
    return Sc(r, Be(n, t, e, i, a));
  }
  k("scrypt" === s.name, "cannot be reached", "UNKNOWN_ERROR", { params: s });
  const { salt: i, N: a, r: o, p: c, dkLen: l } = s;
  return Sc(r, We(n, i, a, o, c, l));
}
function Fc(t) {
  return new Promise((e) => {
    setTimeout(() => {
      e();
    }, t);
  });
}
async function Uc(t, e, r) {
  const n = JSON.parse(t),
    s = Oc(e),
    i = Cc(n);
  if ("pbkdf2" === i.name) {
    r && (r(0), await Fc(0));
    const { salt: t, count: e, dkLen: a, algorithm: o } = i,
      c = Be(s, t, e, a, o);
    return r && (r(1), await Fc(0)), Sc(n, c);
  }
  k("scrypt" === i.name, "cannot be reached", "UNKNOWN_ERROR", { params: i });
  const { salt: a, N: o, r: c, p: l, dkLen: u } = i;
  return Sc(n, await Je(s, a, o, c, l, u, r));
}
function Lc(t) {
  const e = null != t.salt ? x(t.salt, "options.salt") : Me(32);
  let r = 1 << 17,
    n = 8,
    s = 1;
  return (
    t.scrypt && (t.scrypt.N && (r = t.scrypt.N), t.scrypt.r && (n = t.scrypt.r), t.scrypt.p && (s = t.scrypt.p)),
    E(
      "number" == typeof r && r > 0 && Number.isSafeInteger(r) && (BigInt(r) & BigInt(r - 1)) === BigInt(0),
      "invalid scrypt N parameter",
      "options.N",
      r
    ),
    E("number" == typeof n && n > 0 && Number.isSafeInteger(n), "invalid scrypt r parameter", "options.r", n),
    E("number" == typeof s && s > 0 && Number.isSafeInteger(s), "invalid scrypt p parameter", "options.p", s),
    { name: "scrypt", dkLen: 32, salt: e, N: r, r: n, p: s }
  );
}
function Bc(t, e, r, n) {
  const s = x(r.privateKey, "privateKey"),
    i = null != n.iv ? x(n.iv, "options.iv") : Me(16);
  E(16 === i.length, "invalid options.iv length", "options.iv", n.iv);
  const a = null != n.uuid ? x(n.uuid, "options.uuid") : Me(16);
  E(16 === a.length, "invalid options.uuid length", "options.uuid", n.iv);
  const o = t.slice(0, 16),
    c = t.slice(16, 32),
    l = x(new u(o, i).encrypt(s)),
    h = Ie(F([c, l])),
    d = {
      address: r.address.substring(2).toLowerCase(),
      id: re(a),
      version: 3,
      Crypto: {
        cipher: "aes-128-ctr",
        cipherparams: { iv: _(i).substring(2) },
        ciphertext: _(l).substring(2),
        kdf: "scrypt",
        kdfparams: { salt: _(e.salt).substring(2), n: e.N, dklen: 32, p: e.p, r: e.r },
        mac: h.substring(2),
      },
    };
  if (r.mnemonic) {
    const e = null != n.client ? n.client : `ethers/${f}`,
      s = r.mnemonic.path || Ic,
      i = r.mnemonic.locale || "en",
      a = t.slice(32, 64),
      o = x(r.mnemonic.entropy, "account.mnemonic.entropy"),
      c = Me(16),
      l = x(new u(a, c).encrypt(o)),
      h = new Date(),
      p =
        "UTC--" +
        (h.getUTCFullYear() +
          "-" +
          Tc(h.getUTCMonth() + 1, 2) +
          "-" +
          Tc(h.getUTCDate(), 2) +
          "T" +
          Tc(h.getUTCHours(), 2) +
          "-" +
          Tc(h.getUTCMinutes(), 2) +
          "-" +
          Tc(h.getUTCSeconds(), 2) +
          ".0Z") +
        "--" +
        d.address;
    d["x-ethers"] = {
      client: e,
      gethFilename: p,
      path: s,
      locale: i,
      mnemonicCounter: _(c).substring(2),
      mnemonicCiphertext: _(l).substring(2),
      version: "0.1",
    };
  }
  return JSON.stringify(d);
}
function Dc(t, e, r) {
  null == r && (r = {});
  const n = Oc(e),
    s = Lc(r);
  return Bc(x(We(n, s.salt, s.N, s.r, s.p, 64)), s, t, r);
}
async function Gc(t, e, r) {
  null == r && (r = {});
  const n = Oc(e),
    s = Lc(r);
  return Bc(x(await Je(n, s.salt, s.N, s.r, s.p, 64, r.progressCallback)), s, t, r);
}
const $c = "m/44'/60'/0'/0/0",
  Mc = new Uint8Array([66, 105, 116, 99, 111, 105, 110, 32, 115, 101, 101, 100]),
  jc = 2147483648,
  zc = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141");
function Vc(t, e) {
  let r = "";
  for (; t; ) (r = "0123456789abcdef"[t % 16] + r), (t = Math.trunc(t / 16));
  for (; r.length < 2 * e; ) r = "0" + r;
  return "0x" + r;
}
function Kc(t) {
  const e = x(t);
  return ot(F([e, L(rr(rr(e)), 0, 4)]));
}
const Hc = {};
function qc(t, e, r, n) {
  const s = new Uint8Array(37);
  t & jc
    ? (k(null != n, "cannot derive child of neutered node", "UNSUPPORTED_OPERATION", { operation: "deriveChild" }),
      s.set(x(n), 1))
    : s.set(x(r));
  for (let e = 24; e >= 0; e -= 8) s[33 + (e >> 3)] = (t >> (24 - e)) & 255;
  const i = x(Re("sha512", e, s));
  return { IL: i.slice(0, 32), IR: i.slice(32) };
}
function Jc(t, e) {
  const r = e.split("/");
  E(r.length > 0, "invalid path", "path", e),
    "m" === r[0] &&
      (E(
        0 === t.depth,
        `cannot derive root path (i.e. path starting with "m/") for a node at non-zero depth ${t.depth}`,
        "path",
        e
      ),
      r.shift());
  let n = t;
  for (let t = 0; t < r.length; t++) {
    const e = r[t];
    if (e.match(/^[0-9]+'$/)) {
      const r = parseInt(e.substring(0, e.length - 1));
      E(r < jc, "invalid path index", `path[${t}]`, e), (n = n.deriveChild(jc + r));
    } else if (e.match(/^[0-9]+$/)) {
      const r = parseInt(e);
      E(r < jc, "invalid path index", `path[${t}]`, e), (n = n.deriveChild(r));
    } else E(!1, "invalid path component", `path[${t}]`, e);
  }
  return n;
}
class Wc extends hc {
  publicKey;
  fingerprint;
  parentFingerprint;
  mnemonic;
  chainCode;
  path;
  index;
  depth;
  constructor(t, e, r, n, s, i, a, o, c) {
    super(e, c), T(t, Hc, "HDNodeWallet"), m(this, { publicKey: e.compressedPublicKey });
    m(this, {
      parentFingerprint: r,
      fingerprint: L(_e(rr(this.publicKey)), 0, 4),
      chainCode: n,
      path: s,
      index: i,
      depth: a,
    }),
      m(this, { mnemonic: o });
  }
  connect(t) {
    return new Wc(
      Hc,
      this.signingKey,
      this.parentFingerprint,
      this.chainCode,
      this.path,
      this.index,
      this.depth,
      this.mnemonic,
      t
    );
  }
  #qe() {
    const t = { address: this.address, privateKey: this.privateKey },
      e = this.mnemonic;
    return (
      this.path &&
        e &&
        "en" === e.wordlist.locale &&
        "" === e.password &&
        (t.mnemonic = { path: this.path, locale: "en", entropy: e.entropy }),
      t
    );
  }
  async encrypt(t, e) {
    return await Gc(this.#qe(), t, { progressCallback: e });
  }
  encryptSync(t) {
    return Dc(this.#qe(), t);
  }
  get extendedKey() {
    return (
      k(this.depth < 256, "Depth too deep", "UNSUPPORTED_OPERATION", { operation: "extendedKey" }),
      Kc(
        F([
          "0x0488ADE4",
          Vc(this.depth, 1),
          this.parentFingerprint,
          Vc(this.index, 4),
          this.chainCode,
          F(["0x00", this.privateKey]),
        ])
      )
    );
  }
  hasPath() {
    return null != this.path;
  }
  neuter() {
    return new Yc(
      Hc,
      this.address,
      this.publicKey,
      this.parentFingerprint,
      this.chainCode,
      this.path,
      this.index,
      this.depth,
      this.provider
    );
  }
  deriveChild(t) {
    const e = Z(t, "index");
    E(e <= 4294967295, "invalid index", "index", e);
    let r = this.path;
    r && ((r += "/" + (2147483647 & e)), e & jc && (r += "'"));
    const { IR: n, IL: s } = qc(e, this.chainCode, this.publicKey, this.privateKey),
      i = new Er(Q((Y(s) + BigInt(this.privateKey)) % zc, 32));
    return new Wc(Hc, i, this.fingerprint, _(n), r, e, this.depth + 1, this.mnemonic, this.provider);
  }
  derivePath(t) {
    return Jc(this, t);
  }
  static #Je(t, e) {
    E(S(t), "invalid seed", "seed", "[REDACTED]");
    const r = x(t, "seed");
    E(r.length >= 16 && r.length <= 64, "invalid seed", "seed", "[REDACTED]");
    const n = x(Re("sha512", Mc, r)),
      s = new Er(_(n.slice(0, 32)));
    return new Wc(Hc, s, "0x00000000", _(n.slice(32)), "m", 0, 0, e, null);
  }
  static fromExtendedKey(t) {
    const e = tt(ct(t));
    E(82 === e.length || Kc(e.slice(0, 78)) === t, "invalid extended key", "extendedKey", "[ REDACTED ]");
    const r = e[4],
      n = _(e.slice(5, 9)),
      s = parseInt(_(e.slice(9, 13)).substring(2), 16),
      i = _(e.slice(13, 45)),
      a = e.slice(45, 78);
    switch (_(e.slice(0, 4))) {
      case "0x0488b21e":
      case "0x043587cf": {
        const t = _(a);
        return new Yc(Hc, un(t), t, n, i, null, s, r, null);
      }
      case "0x0488ade4":
      case "0x04358394 ":
        if (0 !== a[0]) break;
        return new Wc(Hc, new Er(a.slice(1)), n, i, null, s, r, null, null);
    }
    E(!1, "invalid extended key prefix", "extendedKey", "[ REDACTED ]");
  }
  static createRandom(t, e, r) {
    null == t && (t = ""), null == e && (e = $c), null == r && (r = wc.wordlist());
    const n = Nc.fromEntropy(Me(16), t, r);
    return Wc.#Je(n.computeSeed(), n).derivePath(e);
  }
  static fromMnemonic(t, e) {
    return e || (e = $c), Wc.#Je(t.computeSeed(), t).derivePath(e);
  }
  static fromPhrase(t, e, r, n) {
    null == e && (e = ""), null == r && (r = $c), null == n && (n = wc.wordlist());
    const s = Nc.fromPhrase(t, e, n);
    return Wc.#Je(s.computeSeed(), s).derivePath(r);
  }
  static fromSeed(t) {
    return Wc.#Je(t, null);
  }
}
class Yc extends ro {
  publicKey;
  fingerprint;
  parentFingerprint;
  chainCode;
  path;
  index;
  depth;
  constructor(t, e, r, n, s, i, a, o, c) {
    super(e, c), T(t, Hc, "HDNodeVoidWallet"), m(this, { publicKey: r });
    m(this, {
      publicKey: r,
      fingerprint: L(_e(rr(r)), 0, 4),
      parentFingerprint: n,
      chainCode: s,
      path: i,
      index: a,
      depth: o,
    });
  }
  connect(t) {
    return new Yc(
      Hc,
      this.address,
      this.publicKey,
      this.parentFingerprint,
      this.chainCode,
      this.path,
      this.index,
      this.depth,
      t
    );
  }
  get extendedKey() {
    return (
      k(this.depth < 256, "Depth too deep", "UNSUPPORTED_OPERATION", { operation: "extendedKey" }),
      Kc(
        F(["0x0488B21E", Vc(this.depth, 1), this.parentFingerprint, Vc(this.index, 4), this.chainCode, this.publicKey])
      )
    );
  }
  hasPath() {
    return null != this.path;
  }
  deriveChild(t) {
    const e = Z(t, "index");
    E(e <= 4294967295, "invalid index", "index", e);
    let r = this.path;
    r && ((r += "/" + (2147483647 & e)), e & jc && (r += "'"));
    const { IR: n, IL: s } = qc(e, this.chainCode, this.publicKey, null),
      i = Er.addPoints(s, this.publicKey, !0),
      a = un(i);
    return new Yc(Hc, a, i, this.fingerprint, _(n), r, e, this.depth + 1, this.provider);
  }
  derivePath(t) {
    return Jc(this, t);
  }
}
function Zc(t) {
  const e = Z(t, "index");
  return E(e >= 0 && e < jc, "invalid account index", "index", e), `m/44'/60'/${e}'/0/0`;
}
function Xc(t) {
  const e = Z(t, "index");
  return E(e >= 0 && e < jc, "invalid account index", "index", e), `m/44'/60'/0'/0/${e}`;
}
function Qc(t) {
  try {
    if (JSON.parse(t).encseed) return !0;
  } catch (t) {}
  return !1;
}
function tl(t, e) {
  const r = JSON.parse(t),
    n = Oc(e),
    s = Ar(xc(r, "ethaddr:string!")),
    i = Rc(xc(r, "encseed:string!"));
  E(i && i.length % 16 == 0, "invalid encseed", "json", t);
  const a = x(Be(n, n, 2e3, 32, "sha256")).slice(0, 16),
    o = i.slice(0, 16),
    c = i.slice(16),
    l = new h(a, o),
    u = d(x(l.decrypt(c)));
  let f = "";
  for (let t = 0; t < u.length; t++) f += String.fromCharCode(u[t]);
  return { address: s, privateKey: Cn(f) };
}
function el(t) {
  return new Promise((e) => {
    setTimeout(() => {
      e();
    }, t);
  });
}
class rl extends hc {
  constructor(t, e) {
    "string" != typeof t || t.startsWith("0x") || (t = "0x" + t), super("string" == typeof t ? new Er(t) : t, e);
  }
  connect(t) {
    return new rl(this.signingKey, t);
  }
  async encrypt(t, e) {
    const r = { address: this.address, privateKey: this.privateKey };
    return await Gc(r, t, { progressCallback: e });
  }
  encryptSync(t) {
    return Dc({ address: this.address, privateKey: this.privateKey }, t);
  }
  static #We(t) {
    if (
      (E(t, "invalid JSON wallet", "json", "[ REDACTED ]"), "mnemonic" in t && t.mnemonic && "en" === t.mnemonic.locale)
    ) {
      const e = Nc.fromEntropy(t.mnemonic.entropy),
        r = Wc.fromMnemonic(e, t.mnemonic.path);
      if (r.address === t.address && r.privateKey === t.privateKey) return r;
      console.log("WARNING: JSON mismatch address/privateKey != mnemonic; fallback onto private key");
    }
    const e = new rl(t.privateKey);
    return E(e.address === t.address, "address/privateKey mismatch", "json", "[ REDACTED ]"), e;
  }
  static async fromEncryptedJson(t, e, r) {
    let n = null;
    return (
      Ac(t) ? (n = await Uc(t, e, r)) : Qc(t) && (r && (r(0), await el(0)), (n = tl(t, e)), r && (r(1), await el(0))),
      rl.#We(n)
    );
  }
  static fromEncryptedJsonSync(t, e) {
    let r = null;
    return (
      Ac(t) ? (r = _c(t, e)) : Qc(t) ? (r = tl(t, e)) : E(!1, "invalid JSON wallet", "json", "[ REDACTED ]"), rl.#We(r)
    );
  }
  static createRandom(t) {
    const e = Wc.createRandom();
    return t ? e.connect(t) : e;
  }
  static fromPhrase(t, e) {
    const r = Wc.fromPhrase(t);
    return e ? r.connect(e) : r;
  }
}
class nl extends yc {
  #Ye;
  constructor(t, e, r, n) {
    super(t, e, n), (this.#Ye = r);
  }
  get _accent() {
    return this.#Ye;
  }
  _decodeWords() {
    return (function (t, e) {
      let r = gc(t).join(",");
      return (
        e.split(/,/g).forEach((t) => {
          const n = t.match(/^([a-z]*)([0-9]+)([0-9])(.*)$/);
          E(null !== n, "internal error parsing accents", "accents", e);
          let s = 0;
          const i = (function (t, e) {
              const r = (1 << t) - 1,
                n = [];
              let s = 0,
                i = 0,
                a = 0;
              for (let o = 0; o < e.length; o++)
                for (
                  s = (s << 6) | ")!@#$%^&*(ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_".indexOf(e[o]),
                    i += 6;
                  i >= t;

                ) {
                  const e = s >> (i - t);
                  (s &= (1 << (i - t)) - 1), (i -= t), 0 === e ? (a += r) : (n.push(e + a), (a = 0));
                }
              return n;
            })(parseInt(n[3]), n[4]),
            a = parseInt(n[2]),
            o = new RegExp(`([${n[1]}])`, "g");
          r = r.replace(o, (t, e) => (0 == --i[s] && ((e = String.fromCharCode(e.charCodeAt(0), a)), s++), e));
        }),
        r.split(",")
      );
    })(this._data, this._accent);
  }
}
const sl = { en: wc.wordlist() };
var il = Object.freeze({
  __proto__: null,
  version: f,
  decodeBytes32String: li,
  encodeBytes32String: ci,
  AbiCoder: oi,
  ConstructorFragment: Xs,
  ErrorFragment: Ys,
  EventFragment: Zs,
  Fragment: qs,
  FallbackFragment: Qs,
  FunctionFragment: ti,
  NamedFragment: Js,
  ParamType: Hs,
  StructFragment: ei,
  checkResultErrors: fe,
  ErrorDescription: di,
  Indexed: fi,
  Interface: mi,
  LogDescription: ui,
  Result: de,
  TransactionDescription: hi,
  Typed: jr,
  getAddress: Ar,
  getIcapAddress: Sr,
  getCreateAddress: Cr,
  getCreate2Address: _r,
  isAddressable: Fr,
  isAddress: Ur,
  resolveAddress: Br,
  ZeroAddress: sr,
  WeiPerEther: or,
  MaxUint256: cr,
  MinInt256: lr,
  MaxInt256: ur,
  N: ar,
  ZeroHash: ir,
  EtherSymbol: "Ξ",
  MessagePrefix: dr,
  BaseContract: ea,
  Contract: ra,
  ContractFactory: na,
  ContractEventPayload: _i,
  ContractTransactionReceipt: Ai,
  ContractTransactionResponse: Si,
  ContractUnknownEventPayload: Ci,
  EventLog: xi,
  UndecodedEventLog: Ii,
  computeHmac: Re,
  randomBytes: Me,
  keccak256: Ie,
  ripemd160: _e,
  sha256: rr,
  sha512: nr,
  pbkdf2: Be,
  scrypt: Je,
  scryptSync: We,
  lock: Pr,
  Signature: kr,
  SigningKey: Er,
  id: Cn,
  ensNormalize: Ln,
  isValidName: Bn,
  namehash: Dn,
  dnsEncode: Gn,
  hashAuthorization: An,
  verifyAuthorization: Sn,
  hashMessage: $n,
  verifyMessage: Mn,
  solidityPacked: Hn,
  solidityPackedKeccak256: qn,
  solidityPackedSha256: Jn,
  TypedDataEncoder: ls,
  verifyTypedData: us,
  getDefaultProvider: sc,
  Block: Ei,
  FeeData: vi,
  Log: Pi,
  TransactionReceipt: Ni,
  TransactionResponse: Ri,
  AbstractSigner: eo,
  NonceManager: ic,
  VoidSigner: ro,
  AbstractProvider: Ka,
  FallbackProvider: rc,
  JsonRpcApiProvider: mo,
  JsonRpcProvider: bo,
  JsonRpcSigner: go,
  BrowserProvider: ac,
  AlchemyProvider: No,
  AnkrProvider: Eo,
  BlockscoutProvider: oc,
  ChainstackProvider: To,
  CloudflareProvider: Oo,
  EtherscanProvider: Co,
  InfuraProvider: jo,
  InfuraWebSocketProvider: Mo,
  PocketProvider: lc,
  QuickNodeProvider: Vo,
  IpcSocketProvider: uc,
  SocketProvider: Do,
  WebSocketProvider: Go,
  EnsResolver: ca,
  Network: Ta,
  EnsPlugin: Ea,
  EtherscanPlugin: Io,
  FeeDataNetworkPlugin: Pa,
  FetchUrlFeeDataNetworkPlugin: Na,
  GasCostPlugin: ka,
  NetworkPlugin: va,
  MulticoinProviderPlugin: ia,
  SocketBlockSubscriber: Uo,
  SocketEventSubscriber: Bo,
  SocketPendingSubscriber: Lo,
  SocketSubscriber: Fo,
  UnmanagedSubscriber: $a,
  copyRequest: ki,
  showThrottleMessage: so,
  accessListify: cn,
  authorizationify: ln,
  computeAddress: un,
  recoverAddress: hn,
  Transaction: In,
  decodeBase58: ct,
  encodeBase58: ot,
  decodeBase64: lt,
  encodeBase64: ut,
  concat: F,
  dataLength: U,
  dataSlice: L,
  getBytes: x,
  getBytesCopy: I,
  hexlify: _,
  isHexString: A,
  isBytesLike: S,
  stripZerosLeft: B,
  zeroPadBytes: $,
  zeroPadValue: G,
  defineProperties: m,
  resolveProperties: g,
  assert: k,
  assertArgument: E,
  assertArgumentCount: P,
  assertNormalize: R,
  assertPrivate: T,
  makeError: v,
  isCallException: w,
  isError: b,
  EventPayload: ht,
  FetchRequest: It,
  FetchResponse: At,
  FetchCancelSignal: Ot,
  FixedNumber: Mt,
  getBigInt: q,
  getNumber: Z,
  getUint: J,
  toBeArray: tt,
  toBigInt: Y,
  toBeHex: Q,
  toNumber: X,
  toQuantity: et,
  fromTwos: V,
  toTwos: K,
  mask: H,
  formatEther: te,
  parseEther: ee,
  formatUnits: Xt,
  parseUnits: Qt,
  toUtf8Bytes: gt,
  toUtf8CodePoints: yt,
  toUtf8String: mt,
  Utf8ErrorFuncs: ft,
  decodeRlp: Ht,
  encodeRlp: Yt,
  uuidV4: re,
  Mnemonic: Nc,
  BaseWallet: hc,
  HDNodeWallet: Wc,
  HDNodeVoidWallet: Yc,
  Wallet: rl,
  defaultPath: $c,
  getAccountPath: Zc,
  getIndexedAccountPath: Xc,
  isCrowdsaleJson: Qc,
  isKeystoreJson: Ac,
  decryptCrowdsaleJson: tl,
  decryptKeystoreJsonSync: _c,
  decryptKeystoreJson: Uc,
  encryptKeystoreJson: Gc,
  encryptKeystoreJsonSync: Dc,
  Wordlist: mc,
  LangEn: wc,
  WordlistOwl: yc,
  WordlistOwlA: nl,
  wordlists: sl,
});
export {
  oi as AbiCoder,
  Ka as AbstractProvider,
  eo as AbstractSigner,
  No as AlchemyProvider,
  Eo as AnkrProvider,
  ea as BaseContract,
  hc as BaseWallet,
  Ei as Block,
  oc as BlockscoutProvider,
  ac as BrowserProvider,
  To as ChainstackProvider,
  Oo as CloudflareProvider,
  Xs as ConstructorFragment,
  ra as Contract,
  _i as ContractEventPayload,
  na as ContractFactory,
  Ai as ContractTransactionReceipt,
  Si as ContractTransactionResponse,
  Ci as ContractUnknownEventPayload,
  Ea as EnsPlugin,
  ca as EnsResolver,
  di as ErrorDescription,
  Ys as ErrorFragment,
  hr as EtherSymbol,
  Io as EtherscanPlugin,
  Co as EtherscanProvider,
  Zs as EventFragment,
  xi as EventLog,
  ht as EventPayload,
  Qs as FallbackFragment,
  rc as FallbackProvider,
  vi as FeeData,
  Pa as FeeDataNetworkPlugin,
  Ot as FetchCancelSignal,
  It as FetchRequest,
  At as FetchResponse,
  Na as FetchUrlFeeDataNetworkPlugin,
  Mt as FixedNumber,
  qs as Fragment,
  ti as FunctionFragment,
  ka as GasCostPlugin,
  Yc as HDNodeVoidWallet,
  Wc as HDNodeWallet,
  fi as Indexed,
  jo as InfuraProvider,
  Mo as InfuraWebSocketProvider,
  mi as Interface,
  uc as IpcSocketProvider,
  mo as JsonRpcApiProvider,
  bo as JsonRpcProvider,
  go as JsonRpcSigner,
  wc as LangEn,
  Pi as Log,
  ui as LogDescription,
  ur as MaxInt256,
  cr as MaxUint256,
  dr as MessagePrefix,
  lr as MinInt256,
  Nc as Mnemonic,
  ia as MulticoinProviderPlugin,
  ar as N,
  Js as NamedFragment,
  Ta as Network,
  va as NetworkPlugin,
  ic as NonceManager,
  Hs as ParamType,
  lc as PocketProvider,
  Vo as QuickNodeProvider,
  de as Result,
  kr as Signature,
  Er as SigningKey,
  Uo as SocketBlockSubscriber,
  Bo as SocketEventSubscriber,
  Lo as SocketPendingSubscriber,
  Do as SocketProvider,
  Fo as SocketSubscriber,
  ei as StructFragment,
  In as Transaction,
  hi as TransactionDescription,
  Ni as TransactionReceipt,
  Ri as TransactionResponse,
  jr as Typed,
  ls as TypedDataEncoder,
  Ii as UndecodedEventLog,
  $a as UnmanagedSubscriber,
  ft as Utf8ErrorFuncs,
  ro as VoidSigner,
  rl as Wallet,
  Go as WebSocketProvider,
  or as WeiPerEther,
  mc as Wordlist,
  yc as WordlistOwl,
  nl as WordlistOwlA,
  sr as ZeroAddress,
  ir as ZeroHash,
  cn as accessListify,
  k as assert,
  E as assertArgument,
  P as assertArgumentCount,
  R as assertNormalize,
  T as assertPrivate,
  ln as authorizationify,
  fe as checkResultErrors,
  un as computeAddress,
  Re as computeHmac,
  F as concat,
  ki as copyRequest,
  U as dataLength,
  L as dataSlice,
  ct as decodeBase58,
  lt as decodeBase64,
  li as decodeBytes32String,
  Ht as decodeRlp,
  tl as decryptCrowdsaleJson,
  Uc as decryptKeystoreJson,
  _c as decryptKeystoreJsonSync,
  $c as defaultPath,
  m as defineProperties,
  Gn as dnsEncode,
  ot as encodeBase58,
  ut as encodeBase64,
  ci as encodeBytes32String,
  Yt as encodeRlp,
  Gc as encryptKeystoreJson,
  Dc as encryptKeystoreJsonSync,
  Ln as ensNormalize,
  il as ethers,
  te as formatEther,
  Xt as formatUnits,
  V as fromTwos,
  Zc as getAccountPath,
  Ar as getAddress,
  q as getBigInt,
  x as getBytes,
  I as getBytesCopy,
  _r as getCreate2Address,
  Cr as getCreateAddress,
  sc as getDefaultProvider,
  Sr as getIcapAddress,
  Xc as getIndexedAccountPath,
  Z as getNumber,
  J as getUint,
  An as hashAuthorization,
  $n as hashMessage,
  _ as hexlify,
  Cn as id,
  Ur as isAddress,
  Fr as isAddressable,
  S as isBytesLike,
  w as isCallException,
  Qc as isCrowdsaleJson,
  b as isError,
  A as isHexString,
  Ac as isKeystoreJson,
  Bn as isValidName,
  Ie as keccak256,
  Pr as lock,
  v as makeError,
  H as mask,
  Dn as namehash,
  ee as parseEther,
  Qt as parseUnits,
  Be as pbkdf2,
  Me as randomBytes,
  hn as recoverAddress,
  Br as resolveAddress,
  g as resolveProperties,
  _e as ripemd160,
  Je as scrypt,
  We as scryptSync,
  rr as sha256,
  nr as sha512,
  so as showThrottleMessage,
  Hn as solidityPacked,
  qn as solidityPackedKeccak256,
  Jn as solidityPackedSha256,
  B as stripZerosLeft,
  tt as toBeArray,
  Q as toBeHex,
  Y as toBigInt,
  X as toNumber,
  et as toQuantity,
  K as toTwos,
  gt as toUtf8Bytes,
  yt as toUtf8CodePoints,
  mt as toUtf8String,
  re as uuidV4,
  Sn as verifyAuthorization,
  Mn as verifyMessage,
  us as verifyTypedData,
  f as version,
  sl as wordlists,
  $ as zeroPadBytes,
  G as zeroPadValue,
};
export default null;
