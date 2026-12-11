/**!
 * FlexSearch.js v0.8.215 (Bundle/Debug)
 * Author and Copyright: Thomas Wilkerling
 * Licence: Apache-2.0
 * Hosted by Nextapps GmbH
 * https://github.com/nextapps-de/flexsearch
 */
(function(self){'use strict';
var z;
function J(a, c, b) {
  const e = typeof b, d = typeof a;
  if (e !== "undefined") {
    if (d !== "undefined") {
      if (b) {
        if (d === "function" && e === d) {
          return function(k) {
            return a(b(k));
          };
        }
        c = a.constructor;
        if (c === b.constructor) {
          if (c === Array) {
            return b.concat(a);
          }
          if (c === Map) {
            var f = new Map(b);
            for (var g of a) {
              f.set(g[0], g[1]);
            }
            return f;
          }
          if (c === Set) {
            g = new Set(b);
            for (f of a.values()) {
              g.add(f);
            }
            return g;
          }
        }
      }
      return a;
    }
    return b;
  }
  return d === "undefined" ? c : a;
}
function K(a, c) {
  return typeof a === "undefined" ? c : a;
}
function M() {
  return Object.create(null);
}
function N(a) {
  return typeof a === "string";
}
function aa(a) {
  return typeof a === "object";
}
function ba(a, c) {
  if (N(c)) {
    a = a[c];
  } else {
    for (let b = 0; a && b < c.length; b++) {
      a = a[c[b]];
    }
  }
  return a;
}
;const ca = /[^\p{L}\p{N}]+/u, da = /(\d{3})/g, ha = /(\D)(\d{3})/g, ia = /(\d{3})(\D)/g, ja = /[\u0300-\u036f]/g;
function Q(a = {}) {
  if (!this || this.constructor !== Q) {
    return new Q(...arguments);
  }
  if (arguments.length) {
    for (a = 0; a < arguments.length; a++) {
      this.assign(arguments[a]);
    }
  } else {
    this.assign(a);
  }
}
z = Q.prototype;
z.assign = function(a) {
  this.normalize = J(a.normalize, !0, this.normalize);
  let c = a.include, b = c || a.exclude || a.split, e;
  if (b || b === "") {
    if (typeof b === "object" && b.constructor !== RegExp) {
      let d = "";
      e = !c;
      c || (d += "\\p{Z}");
      b.letter && (d += "\\p{L}");
      b.number && (d += "\\p{N}", e = !!c);
      b.symbol && (d += "\\p{S}");
      b.punctuation && (d += "\\p{P}");
      b.control && (d += "\\p{C}");
      if (b = b.char) {
        d += typeof b === "object" ? b.join("") : b;
      }
      try {
        this.split = new RegExp("[" + (c ? "^" : "") + d + "]+", "u");
      } catch (f) {
        console.error("Your split configuration:", b, "is not supported on this platform. It falls back to using simple whitespace splitter instead: /s+/."), this.split = /\s+/;
      }
    } else {
      this.split = b, e = b === !1 || "a1a".split(b).length < 2;
    }
    this.numeric = J(a.numeric, e);
  } else {
    try {
      this.split = J(this.split, ca);
    } catch (d) {
      console.warn("This platform does not support unicode regex. It falls back to using simple whitespace splitter instead: /s+/."), this.split = /\s+/;
    }
    this.numeric = J(a.numeric, J(this.numeric, !0));
  }
  this.prepare = J(a.prepare, null, this.prepare);
  this.finalize = J(a.finalize, null, this.finalize);
  b = a.filter;
  this.filter = typeof b === "function" ? b : J(b && new Set(b), null, this.filter);
  this.dedupe = J(a.dedupe, !0, this.dedupe);
  this.matcher = J((b = a.matcher) && new Map(b), null, this.matcher);
  this.mapper = J((b = a.mapper) && new Map(b), null, this.mapper);
  this.stemmer = J((b = a.stemmer) && new Map(b), null, this.stemmer);
  this.replacer = J(a.replacer, null, this.replacer);
  this.minlength = J(a.minlength, 1, this.minlength);
  this.maxlength = J(a.maxlength, 1024, this.maxlength);
  this.rtl = J(a.rtl, !1, this.rtl);
  if (this.cache = b = J(a.cache, !0, this.cache)) {
    this.D = null, this.K = typeof b === "number" ? b : 2e5, this.B = new Map(), this.C = new Map(), this.H = this.G = 128;
  }
  this.h = "";
  this.I = null;
  this.A = "";
  this.J = null;
  if (this.matcher) {
    for (const d of this.matcher.keys()) {
      this.h += (this.h ? "|" : "") + d;
    }
  }
  if (this.stemmer) {
    for (const d of this.stemmer.keys()) {
      this.A += (this.A ? "|" : "") + d;
    }
  }
  return this;
};
z.addStemmer = function(a, c) {
  this.stemmer || (this.stemmer = new Map());
  this.stemmer.set(a, c);
  this.A += (this.A ? "|" : "") + a;
  this.J = null;
  this.cache && R(this);
  return this;
};
z.addFilter = function(a) {
  typeof a === "function" ? this.filter = a : (this.filter || (this.filter = new Set()), this.filter.add(a));
  this.cache && R(this);
  return this;
};
z.addMapper = function(a, c) {
  if (typeof a === "object") {
    return this.addReplacer(a, c);
  }
  if (a.length > 1) {
    return this.addMatcher(a, c);
  }
  this.mapper || (this.mapper = new Map());
  this.mapper.set(a, c);
  this.cache && R(this);
  return this;
};
z.addMatcher = function(a, c) {
  if (typeof a === "object") {
    return this.addReplacer(a, c);
  }
  if (a.length < 2 && (this.dedupe || this.mapper)) {
    return this.addMapper(a, c);
  }
  this.matcher || (this.matcher = new Map());
  this.matcher.set(a, c);
  this.h += (this.h ? "|" : "") + a;
  this.I = null;
  this.cache && R(this);
  return this;
};
z.addReplacer = function(a, c) {
  if (typeof a === "string") {
    return this.addMatcher(a, c);
  }
  this.replacer || (this.replacer = []);
  this.replacer.push(a, c);
  this.cache && R(this);
  return this;
};
z.encode = function(a, c) {
  if (this.cache && a.length <= this.G) {
    if (this.D) {
      if (this.B.has(a)) {
        return this.B.get(a);
      }
    } else {
      this.D = setTimeout(R, 50, this);
    }
  }
  this.normalize && (typeof this.normalize === "function" ? a = this.normalize(a) : a = ja ? a.normalize("NFKD").replace(ja, "").toLowerCase() : a.toLowerCase());
  this.prepare && (a = this.prepare(a));
  this.numeric && a.length > 3 && (a = a.replace(ha, "$1 $2").replace(ia, "$1 $2").replace(da, "$1 "));
  const b = !(this.dedupe || this.mapper || this.filter || this.matcher || this.stemmer || this.replacer);
  let e = [], d = M(), f, g, k = this.split || this.split === "" ? a.split(this.split) : [a];
  for (let m = 0, l, B; m < k.length; m++) {
    if ((l = B = k[m]) && !(l.length < this.minlength || l.length > this.maxlength)) {
      if (c) {
        if (d[l]) {
          continue;
        }
        d[l] = 1;
      } else {
        if (f === l) {
          continue;
        }
        f = l;
      }
      if (b) {
        e.push(l);
      } else {
        if (!this.filter || (typeof this.filter === "function" ? this.filter(l) : !this.filter.has(l))) {
          if (this.cache && l.length <= this.H) {
            if (this.D) {
              var h = this.C.get(l);
              if (h || h === "") {
                h && e.push(h);
                continue;
              }
            } else {
              this.D = setTimeout(R, 50, this);
            }
          }
          if (this.stemmer) {
            this.J || (this.J = new RegExp("(?!^)(" + this.A + ")$"));
            let x;
            for (; x !== l && l.length > 2;) {
              x = l, l = l.replace(this.J, u => this.stemmer.get(u));
            }
          }
          if (l && (this.mapper || this.dedupe && l.length > 1)) {
            h = "";
            for (let x = 0, u = "", p, w; x < l.length; x++) {
              p = l.charAt(x), p === u && this.dedupe || ((w = this.mapper && this.mapper.get(p)) || w === "" ? w === u && this.dedupe || !(u = w) || (h += w) : h += u = p);
            }
            l = h;
          }
          this.matcher && l.length > 1 && (this.I || (this.I = new RegExp("(" + this.h + ")", "g")), l = l.replace(this.I, x => this.matcher.get(x)));
          if (l && this.replacer) {
            for (h = 0; l && h < this.replacer.length; h += 2) {
              l = l.replace(this.replacer[h], this.replacer[h + 1]);
            }
          }
          this.cache && B.length <= this.H && (this.C.set(B, l), this.C.size > this.K && (this.C.clear(), this.H = this.H / 1.1 | 0));
          if (l) {
            if (l !== B) {
              if (c) {
                if (d[l]) {
                  continue;
                }
                d[l] = 1;
              } else {
                if (g === l) {
                  continue;
                }
                g = l;
              }
            }
            e.push(l);
          }
        }
      }
    }
  }
  this.finalize && (e = this.finalize(e) || e);
  this.cache && a.length <= this.G && (this.B.set(a, e), this.B.size > this.K && (this.B.clear(), this.G = this.G / 1.1 | 0));
  return e;
};
function R(a) {
  a.D = null;
  a.B.clear();
  a.C.clear();
}
;function ka(a, c, b) {
  b || (c || typeof a !== "object" ? typeof c === "object" && (b = c, c = 0) : b = a);
  b && (a = b.query || a, c = b.limit || c);
  let e = "" + (c || 0);
  b && (e += (b.offset || 0) + !!b.context + !!b.suggest + (b.resolve !== !1) + (b.resolution || this.resolution) + (b.boost || 0));
  a = ("" + a).toLowerCase();
  this.cache || (this.cache = new T());
  let d = this.cache.get(a + e);
  if (!d) {
    const f = b && b.cache;
    f && (b.cache = !1);
    d = this.search(a, c, b);
    f && (b.cache = f);
    this.cache.set(a + e, d);
  }
  return d;
}
function T(a) {
  this.limit = a && a !== !0 ? a : 1000;
  this.cache = new Map();
  this.h = "";
}
T.prototype.set = function(a, c) {
  this.cache.set(this.h = a, c);
  this.cache.size > this.limit && this.cache.delete(this.cache.keys().next().value);
};
T.prototype.get = function(a) {
  const c = this.cache.get(a);
  c && this.h !== a && (this.cache.delete(a), this.cache.set(this.h = a, c));
  return c;
};
T.prototype.remove = function(a) {
  for (const c of this.cache) {
    const b = c[0];
    c[1].includes(a) && this.cache.delete(b);
  }
};
T.prototype.clear = function() {
  this.cache.clear();
  this.h = "";
};
const na = {normalize:!1, numeric:!1, dedupe:!1};
const oa = {};
const pa = new Map([["b", "p"], ["v", "f"], ["w", "f"], ["z", "s"], ["x", "s"], ["d", "t"], ["n", "m"], ["c", "k"], ["g", "k"], ["j", "k"], ["q", "k"], ["i", "e"], ["y", "e"], ["u", "o"]]);
const qa = new Map([["ae", "a"], ["oe", "o"], ["sh", "s"], ["kh", "k"], ["th", "t"], ["ph", "f"], ["pf", "f"]]), ra = [/([^aeo])h(.)/g, "$1$2", /([aeo])h([^aeo]|$)/g, "$1$2", /(.)\1+/g, "$1"];
const sa = {a:"", e:"", i:"", o:"", u:"", y:"", b:1, f:1, p:1, v:1, c:2, g:2, j:2, k:2, q:2, s:2, x:2, z:2, "\u00df":2, d:3, t:3, l:4, m:5, n:5, r:6};
var ta = {Exact:na, Default:oa, Normalize:oa, LatinBalance:{mapper:pa}, LatinAdvanced:{mapper:pa, matcher:qa, replacer:ra}, LatinExtra:{mapper:pa, replacer:ra.concat([/(?!^)[aeo]/g, ""]), matcher:qa}, LatinSoundex:{dedupe:!1, include:{letter:!0}, finalize:function(a) {
  for (let b = 0; b < a.length; b++) {
    var c = a[b];
    let e = c.charAt(0), d = sa[e];
    for (let f = 1, g; f < c.length && (g = c.charAt(f), g === "h" || g === "w" || !(g = sa[g]) || g === d || (e += g, d = g, e.length !== 4)); f++) {
    }
    a[b] = e;
  }
}}, CJK:{split:""}, LatinExact:na, LatinDefault:oa, LatinSimple:oa};
function ua(a) {
  va.call(a, "add");
  va.call(a, "append");
  va.call(a, "search");
  va.call(a, "update");
  va.call(a, "remove");
  va.call(a, "searchCache");
}
let wa, za, Aa;
function Ba() {
  wa = Aa = 0;
}
function va(a) {
  this[a + "Async"] = function() {
    const c = arguments;
    var b = c[c.length - 1];
    let e;
    typeof b === "function" && (e = b, delete c[c.length - 1]);
    wa ? Aa || (Aa = Date.now() - za >= this.priority * this.priority * 3) : (wa = setTimeout(Ba, 0), za = Date.now());
    if (Aa) {
      const f = this;
      return new Promise(g => {
        setTimeout(function() {
          g(f[a + "Async"].apply(f, c));
        }, 0);
      });
    }
    const d = this[a].apply(this, c);
    b = d.then ? d : new Promise(f => f(d));
    e && b.then(e);
    return b;
  };
}
;U.prototype.add = function(a, c, b) {
  aa(a) && (c = a, a = ba(c, this.key));
  if (c && (a || a === 0)) {
    if (!b && this.reg.has(a)) {
      return this.update(a, c);
    }
    for (let k = 0, h; k < this.field.length; k++) {
      h = this.tree[k];
      var e = this.index.get(this.field[k]);
      if (typeof h === "function") {
        var d = h(c);
        d && e.add(a, d, b, !0);
      } else {
        if (d = h.F, !d || d(c)) {
          h.constructor === String ? h = ["" + h] : N(h) && (h = [h]), Ca(c, h, this.A, 0, e, a, h[0], b);
        }
      }
    }
    if (this.tag) {
      for (e = 0; e < this.tagtree.length; e++) {
        var f = this.tagtree[e], g = this.tagfield[e];
        d = this.tag.get(g);
        let k = M();
        if (typeof f === "function") {
          if (f = f(c), !f) {
            continue;
          }
        } else {
          const h = f.F;
          if (h && !h(c)) {
            continue;
          }
          f.constructor === String && (f = "" + f);
          f = ba(c, f);
        }
        if (d && f) {
          N(f) && (f = [f]);
          for (let h = 0, m, l; h < f.length; h++) {
            m = f[h], k[m] || (k[m] = 1, (g = d.get(m)) ? l = g : d.set(m, l = []), b && l.includes(a) || (l.push(a), this.fastupdate && ((g = this.reg.get(a)) ? g.push(l) : this.reg.set(a, [l]))));
          }
        } else {
          d || console.warn("Tag '" + g + "' was not found");
        }
      }
    }
    if (this.store && (!b || !this.store.has(a))) {
      let k;
      if (this.h) {
        k = M();
        for (let h = 0, m; h < this.h.length; h++) {
          m = this.h[h];
          if ((b = m.F) && !b(c)) {
            continue;
          }
          let l;
          if (typeof m === "function") {
            l = m(c);
            if (!l) {
              continue;
            }
            m = [m.L];
          } else if (N(m) || m.constructor === String) {
            k[m] = c[m];
            continue;
          }
          Da(c, k, m, 0, m[0], l);
        }
      }
      this.store.set(a, k || c);
    }
  }
  return this;
};
function Da(a, c, b, e, d, f) {
  a = a[d];
  if (e === b.length - 1) {
    c[d] = f || a;
  } else if (a) {
    if (a.constructor === Array) {
      for (c = c[d] = Array(a.length), d = 0; d < a.length; d++) {
        Da(a, c, b, e, d);
      }
    } else {
      c = c[d] || (c[d] = M()), d = b[++e], Da(a, c, b, e, d);
    }
  }
}
function Ca(a, c, b, e, d, f, g, k) {
  if (a = a[g]) {
    if (e === c.length - 1) {
      if (a.constructor === Array) {
        if (b[e]) {
          for (c = 0; c < a.length; c++) {
            d.add(f, a[c], !0, !0);
          }
          return;
        }
        a = a.join(" ");
      }
      d.add(f, a, k, !0);
    } else {
      if (a.constructor === Array) {
        for (g = 0; g < a.length; g++) {
          Ca(a, c, b, e, d, f, g, k);
        }
      } else {
        g = c[++e], Ca(a, c, b, e, d, f, g, k);
      }
    }
  }
}
;function Ea(a, c, b) {
  if (!a.length) {
    return a;
  }
  if (a.length === 1) {
    return a = a[0], a = b || a.length > c ? a.slice(b, b + c) : a;
  }
  let e = [];
  for (let d = 0, f, g; d < a.length; d++) {
    if ((f = a[d]) && (g = f.length)) {
      if (b) {
        if (b >= g) {
          b -= g;
          continue;
        }
        f = f.slice(b, b + c);
        g = f.length;
        b = 0;
      }
      g > c && (f = f.slice(0, c), g = c);
      if (!e.length && g >= c) {
        return f;
      }
      e.push(f);
      c -= g;
      if (!c) {
        break;
      }
    }
  }
  return e = e.length > 1 ? [].concat.apply([], e) : e[0];
}
;function Fa(a, c, b, e, d) {
  let f, g, k;
  typeof d === "string" ? (f = d, d = "") : f = d.template;
  if (!f) {
    throw Error('No template pattern was specified by the search option "highlight"');
  }
  g = f.indexOf("$1");
  if (g === -1) {
    throw Error('Invalid highlight template. The replacement pattern "$1" was not found in template: ' + f);
  }
  k = f.substring(g + 2);
  g = f.substring(0, g);
  let h = d && d.boundary, m = !d || d.clip !== !1, l = d && d.merge && k && g && new RegExp(k + " " + g, "g");
  d = d && d.ellipsis;
  var B = 0;
  if (typeof d === "object") {
    var x = d.template;
    B = x.length - 2;
    d = d.pattern;
  }
  typeof d !== "string" && (d = d === !1 ? "" : "...");
  B && (d = x.replace("$1", d));
  x = d.length - B;
  let u, p;
  typeof h === "object" && (u = h.before, u === 0 && (u = -1), p = h.after, p === 0 && (p = -1), h = h.total || 9e5);
  B = new Map();
  for (let xa = 0, W, Qa, ea; xa < c.length; xa++) {
    let fa;
    if (e) {
      fa = c, ea = e;
    } else {
      var w = c[xa];
      ea = w.field;
      if (!ea) {
        continue;
      }
      fa = w.result;
    }
    Qa = b.get(ea);
    W = Qa.encoder;
    w = B.get(W);
    typeof w !== "string" && (w = W.encode(a), B.set(W, w));
    for (let la = 0; la < fa.length; la++) {
      var n = fa[la].doc;
      if (!n) {
        continue;
      }
      n = ba(n, ea);
      if (!n) {
        continue;
      }
      var v = n.trim().split(/\s+/);
      if (!v.length) {
        continue;
      }
      n = "";
      var q = [];
      let ma = [];
      var C = -1, A = -1, t = 0;
      for (var y = 0; y < v.length; y++) {
        var F = v[y], D = W.encode(F);
        D = D.length > 1 ? D.join(" ") : D[0];
        let r;
        if (D && F) {
          var E = F.length, I = (W.split ? F.replace(W.split, "") : F).length - D.length, L = "", S = 0;
          for (var X = 0; X < w.length; X++) {
            var O = w[X];
            if (O) {
              var H = O.length;
              H += I < 0 ? 0 : I;
              S && H <= S || (O = D.indexOf(O), O > -1 && (L = (O ? F.substring(0, O) : "") + g + F.substring(O, O + H) + k + (O + H < E ? F.substring(O + H) : ""), S = H, r = !0));
            }
          }
          L && (h && (C < 0 && (C = n.length + (n ? 1 : 0)), A = n.length + (n ? 1 : 0) + L.length, t += E, ma.push(q.length), q.push({match:L})), n += (n ? " " : "") + L);
        }
        if (!r) {
          F = v[y], n += (n ? " " : "") + F, h && q.push({text:F});
        } else if (h && t >= h) {
          break;
        }
      }
      t = ma.length * (f.length - 2);
      if (u || p || h && n.length - t > h) {
        if (t = h + t - x * 2, y = A - C, u > 0 && (y += u), p > 0 && (y += p), y <= t) {
          v = u ? C - (u > 0 ? u : 0) : C - ((t - y) / 2 | 0), q = p ? A + (p > 0 ? p : 0) : v + t, m || (v > 0 && n.charAt(v) !== " " && n.charAt(v - 1) !== " " && (v = n.indexOf(" ", v), v < 0 && (v = 0)), q < n.length && n.charAt(q - 1) !== " " && n.charAt(q) !== " " && (q = n.lastIndexOf(" ", q), q < A ? q = A : ++q)), n = (v ? d : "") + n.substring(v, q) + (q < n.length ? d : "");
        } else {
          A = [];
          C = {};
          t = {};
          y = {};
          F = {};
          D = {};
          L = I = E = 0;
          for (X = S = 1;;) {
            var P = void 0;
            for (let r = 0, G; r < ma.length; r++) {
              G = ma[r];
              if (L) {
                if (I !== L) {
                  if (y[r + 1]) {
                    continue;
                  }
                  G += L;
                  if (C[G]) {
                    E -= x;
                    t[r + 1] = 1;
                    y[r + 1] = 1;
                    continue;
                  }
                  if (G >= q.length - 1) {
                    if (G >= q.length) {
                      y[r + 1] = 1;
                      G >= v.length && (t[r + 1] = 1);
                      continue;
                    }
                    E -= x;
                  }
                  n = q[G].text;
                  if (H = p && D[r]) {
                    if (H > 0) {
                      if (n.length > H) {
                        if (y[r + 1] = 1, m) {
                          n = n.substring(0, H);
                        } else {
                          continue;
                        }
                      }
                      (H -= n.length) || (H = -1);
                      D[r] = H;
                    } else {
                      y[r + 1] = 1;
                      continue;
                    }
                  }
                  if (E + n.length + 1 <= h) {
                    n = " " + n, A[r] += n;
                  } else if (m) {
                    P = h - E - 1, P > 0 && (n = " " + n.substring(0, P), A[r] += n), y[r + 1] = 1;
                  } else {
                    y[r + 1] = 1;
                    continue;
                  }
                } else {
                  if (y[r]) {
                    continue;
                  }
                  G -= I;
                  if (C[G]) {
                    E -= x;
                    y[r] = 1;
                    t[r] = 1;
                    continue;
                  }
                  if (G <= 0) {
                    if (G < 0) {
                      y[r] = 1;
                      t[r] = 1;
                      continue;
                    }
                    E -= x;
                  }
                  n = q[G].text;
                  if (H = u && F[r]) {
                    if (H > 0) {
                      if (n.length > H) {
                        if (y[r] = 1, m) {
                          n = n.substring(n.length - H);
                        } else {
                          continue;
                        }
                      }
                      (H -= n.length) || (H = -1);
                      F[r] = H;
                    } else {
                      y[r] = 1;
                      continue;
                    }
                  }
                  if (E + n.length + 1 <= h) {
                    n += " ", A[r] = n + A[r];
                  } else if (m) {
                    P = n.length + 1 - (h - E), P >= 0 && P < n.length && (n = n.substring(P) + " ", A[r] = n + A[r]), y[r] = 1;
                  } else {
                    y[r] = 1;
                    continue;
                  }
                }
              } else {
                n = q[G].match;
                u && (F[r] = u);
                p && (D[r] = p);
                r && E++;
                let ya;
                G ? !r && x && (E += x) : (t[r] = 1, y[r] = 1);
                G >= v.length - 1 ? ya = 1 : G < q.length - 1 && q[G + 1].match ? ya = 1 : x && (E += x);
                E -= f.length - 2;
                if (!r || E + n.length <= h) {
                  A[r] = n;
                } else {
                  P = S = X = t[r] = 0;
                  break;
                }
                ya && (t[r + 1] = 1, y[r + 1] = 1);
              }
              E += n.length;
              P = C[G] = 1;
            }
            if (P) {
              I === L ? L++ : I++;
            } else {
              I === L ? S = 0 : X = 0;
              if (!S && !X) {
                break;
              }
              S ? (I++, L = I) : L++;
            }
          }
          n = "";
          for (let r = 0, G; r < A.length; r++) {
            G = (t[r] ? r ? " " : "" : (r && !d ? " " : "") + d) + A[r], n += G;
          }
          d && !t[A.length] && (n += d);
        }
      }
      l && (n = n.replace(l, " "));
      fa[la].highlight = n;
    }
    if (e) {
      break;
    }
  }
  return c;
}
;function Ga(a, c, b, e) {
  const d = M(), f = [];
  for (let g = 0, k; g < c.length; g++) {
    k = c[g];
    for (let h = 0; h < k.length; h++) {
      d[k[h]] = 1;
    }
  }
  for (let g = 0, k; g < a.length; g++) {
    if (k = a[g], d[k]) {
      if (e) {
        e--;
      } else {
        if (f.push(k), d[k] = 0, b && --b === 0) {
          break;
        }
      }
    }
  }
  return f;
}
;M();
U.prototype.search = function(a, c, b, e) {
  b || (!c && aa(a) ? (b = a, a = "") : aa(c) && (b = c, c = 0));
  let d = [];
  var f = [];
  let g;
  let k, h, m, l;
  let B = 0, x = !0, u;
  if (b) {
    b.constructor === Array && (b = {index:b});
    a = b.query || a;
    var p = b.pluck;
    var w = b.merge;
    m = p || b.field || (m = b.index) && (m.index ? null : m);
    l = this.tag && b.tag;
    k = b.suggest;
    x = !0;
    h = b.cache;
    this.store && b.highlight && !x ? console.warn("Highlighting results can only be done within a resolver stage (and/or/not/xor) or when calling .resolve({ highlight: ... })") : this.store && b.enrich && !x && console.warn("Enrich results can only be done on a final resolver task or when calling .resolve({ enrich: true })");
    u = x && this.store && b.highlight;
    g = !!u || x && this.store && b.enrich;
    c = b.limit || c;
    var n = b.offset || 0;
    c || (c = x ? 100 : 0);
    if (l) {
      l.constructor !== Array && (l = [l]);
      var v = [];
      for (let A = 0, t; A < l.length; A++) {
        t = l[A];
        if (N(t)) {
          throw Error("A tag option can't be a string, instead it needs a { field: tag } format.");
        }
        if (t.field && t.tag) {
          var q = t.tag;
          if (q.constructor === Array) {
            for (var C = 0; C < q.length; C++) {
              v.push(t.field, q[C]);
            }
          } else {
            v.push(t.field, q);
          }
        } else {
          q = Object.keys(t);
          for (let y = 0, F, D; y < q.length; y++) {
            if (F = q[y], D = t[F], D.constructor === Array) {
              for (C = 0; C < D.length; C++) {
                v.push(F, D[C]);
              }
            } else {
              v.push(F, D);
            }
          }
        }
      }
      if (!v.length) {
        throw Error("Your tag definition within the search options is probably wrong. No valid tags found.");
      }
      l = v;
      if (!a) {
        f = [];
        if (v.length) {
          for (p = 0; p < v.length; p += 2) {
            w = Ha.call(this, v[p], v[p + 1], c, n, g), d.push({field:v[p], tag:v[p + 1], result:w});
          }
        }
        return f.length ? Promise.all(f).then(function(A) {
          for (let t = 0; t < A.length; t++) {
            d[t].result = A[t];
          }
          return d;
        }) : d;
      }
    }
    m && m.constructor !== Array && (m = [m]);
  }
  m || (m = this.field);
  v = !1;
  for (let A = 0, t, y, F; A < m.length; A++) {
    y = m[A];
    let D;
    N(y) || (D = y, y = D.field, a = D.query || a, c = K(D.limit, c), n = K(D.offset, n), k = K(D.suggest, k), u = x && this.store && K(D.highlight, u), g = !!u || x && this.store && K(D.enrich, g), h = K(D.cache, h));
    if (e) {
      t = e[A];
    } else {
      q = D || b || {};
      C = q.enrich;
      const E = this.index.get(y);
      l && (C && (q.enrich = !1), q.limit = 0, q.offset = 0);
      t = h ? E.searchCache(a, l ? 0 : c, q) : E.search(a, l ? 0 : c, q);
      l && (q.limit = c, q.offset = n);
      C && (q.enrich = C);
      if (v) {
        v[A] = t;
        continue;
      }
    }
    F = (t = t.result || t) && t.length;
    if (l && F) {
      q = [];
      C = 0;
      for (let E = 0, I, L; E < l.length; E += 2) {
        I = this.tag.get(l[E]);
        if (!I) {
          if (console.warn("Tag '" + l[E] + ":" + l[E + 1] + "' will be skipped because there is no field '" + l[E] + "'."), k) {
            continue;
          } else {
            return d;
          }
        }
        if (L = (I = I && I.get(l[E + 1])) && I.length) {
          C++, q.push(I);
        } else if (!k) {
          return d;
        }
      }
      if (C) {
        t = Ga(t, q, c, n);
        F = t.length;
        if (!F && !k) {
          return t;
        }
        C--;
      }
    }
    if (F) {
      f[B] = y, d.push(t), B++;
    } else if (m.length === 1) {
      return d;
    }
  }
  if (v) {
    const A = this;
    return Promise.all(v).then(function(t) {
      b && (b.resolve = x);
      t.length && (t = A.search(a, c, b, t));
      return t;
    });
  }
  if (!B) {
    return d;
  }
  if (p && (!g || !this.store)) {
    return d = d[0];
  }
  v = [];
  for (n = 0; n < f.length; n++) {
    e = d[n];
    g && e.length && typeof e[0].doc === "undefined" && (e = Ia.call(this, e));
    if (p) {
      return u ? Fa(a, e, this.index, p, u) : e;
    }
    d[n] = {field:f[n], result:e};
  }
  u && (d = Fa(a, d, this.index, p, u));
  return w ? Ja(d) : d;
};
function Ja(a) {
  const c = [], b = M(), e = M();
  for (let d = 0, f, g, k, h, m, l, B; d < a.length; d++) {
    f = a[d];
    g = f.field;
    k = f.result;
    for (let x = 0; x < k.length; x++) {
      if (m = k[x], typeof m !== "object" ? m = {id:h = m} : h = m.id, (l = b[h]) ? l.push(g) : (m.field = b[h] = [g], c.push(m)), B = m.highlight) {
        l = e[h], l || (e[h] = l = {}, m.highlight = l), l[g] = B;
      }
    }
  }
  return c;
}
function Ha(a, c, b, e, d) {
  a = this.tag.get(a);
  if (!a) {
    return [];
  }
  a = a.get(c);
  if (!a) {
    return [];
  }
  c = a.length - e;
  if (c > 0) {
    if (b && c > b || e) {
      a = a.slice(e, e + b);
    }
    d && (a = Ia.call(this, a));
  }
  return a;
}
function Ia(a) {
  if (!this || !this.store) {
    return a;
  }
  const c = Array(a.length);
  for (let b = 0, e; b < a.length; b++) {
    e = a[b], c[b] = {id:e, doc:this.store.get(e)};
  }
  return c;
}
;function U(a) {
  if (!this || this.constructor !== U) {
    return new U(a);
  }
  const c = a.document || a.doc || a;
  var b;
  this.tree = this.tree = [];
  this.field = [];
  this.A = [];
  this.key = (b = c.key || c.id) && Ka(b, this.A) || "id";
  this._cfgKey = c.key || c.id || null;
  this.reg = (this.fastupdate = !!a.fastupdate) ? new Map() : new Set();
  this.h = (b = c.store || null) && b && b !== !0 && [];
  this.store = b ? new Map() : null;
  this.cache = (b = a.cache || null) && new T(b);
  a.cache = !1;
  this.priority = a.priority || 4;
  b = new Map();
  let e = c.index || c.field || c;
  N(e) && (e = [e]);
  for (let d = 0, f, g; d < e.length; d++) {
    f = e[d], N(f) || (g = f, f = f.field), g = aa(g) ? Object.assign({}, a, g) : a, b.set(f, new V(g, this.reg)), g.custom ? this.tree[d] = g.custom : (this.tree[d] = Ka(f, this.A), g.filter && (typeof this.tree[d] === "string" && (this.tree[d] = new String(this.tree[d])), this.tree[d].F = g.filter)), this.field[d] = f;
  }
  if (this.h) {
    a = c.store;
    N(a) && (a = [a]);
    for (let d = 0, f, g; d < a.length; d++) {
      f = a[d], g = f.field || f, f.custom ? (this.h[d] = f.custom, f.custom.L = g) : (this.h[d] = Ka(g, this.A), f.filter && (typeof this.h[d] === "string" && (this.h[d] = new String(this.h[d])), this.h[d].F = f.filter));
    }
  }
  this.index = b;
  this.tag = null;
  if (b = c.tag) {
    if (typeof b === "string" && (b = [b]), b.length) {
      this.tag = new Map();
      this.tagtree = [];
      this.tagfield = [];
      this.tagtree = this.tagtree;
      this.tagfield = this.tagfield;
      for (let d = 0, f, g; d < b.length; d++) {
        f = b[d];
        g = f.field || f;
        if (!g) {
          throw Error("The tag field from the document descriptor is undefined.");
        }
        f.custom ? this.tagtree[d] = f.custom : (this.tagtree[d] = Ka(g, this.A), f.filter && (typeof this.tagtree[d] === "string" && (this.tagtree[d] = new String(this.tagtree[d])), this.tagtree[d].F = f.filter));
        this.tagfield[d] = g;
        this.tag.set(g, new Map());
      }
    }
  }
}
function Ka(a, c) {
  const b = a.split(":");
  let e = 0;
  for (let d = 0; d < b.length; d++) {
    a = b[d], a[a.length - 1] === "]" && (a = a.substring(0, a.length - 2)) && (c[e] = !0), a && (b[e++] = a);
  }
  e < b.length && (b.length = e);
  return e > 1 ? b : b[0];
}
z = U.prototype;
z.append = function(a, c) {
  return this.add(a, c, !0);
};
z.update = function(a, c) {
  return this.remove(a).add(a, c);
};
z.remove = function(a) {
  aa(a) && (a = ba(a, this.key));
  for (var c of this.index.values()) {
    c.remove(a, !0);
  }
  if (this.reg.has(a)) {
    if (this.tag && !this.fastupdate) {
      for (let b of this.tag.values()) {
        for (let e of b) {
          c = e[0];
          const d = e[1], f = d.indexOf(a);
          f > -1 && (d.length > 1 ? d.splice(f, 1) : b.delete(c));
        }
      }
    }
    this.store && this.store.delete(a);
    this.reg.delete(a);
  }
  this.cache && this.cache.remove(a);
  return this;
};
z.clear = function() {
  const a = [];
  for (const c of this.index.values()) {
    const b = c.clear();
    b.then && a.push(b);
  }
  if (this.tag) {
    for (const c of this.tag.values()) {
      c.clear();
    }
  }
  this.store && this.store.clear();
  this.cache && this.cache.clear();
  return a.length ? Promise.all(a) : this;
};
z.contain = function(a) {
  return this.reg.has(a);
};
z.cleanup = function() {
  for (const a of this.index.values()) {
    a.cleanup();
  }
  return this;
};
z.get = function(a) {
  return this.store.get(a) || null;
};
z.set = function(a, c) {
  typeof a === "object" && (c = a, a = ba(c, this.key));
  this.store.set(a, c);
  return this;
};
z.searchCache = ka;
z.export = La;
z.import = Ma;
z.exportDocumentBulk = Na;
z.importDocumentBulk = Oa;
z.serialize = Pa;
ua(U.prototype);
function Ra() {
}
function Sa() {
}
function Ta() {
}
function Ua() {
}
function Y(a) {
  return a.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function Va(a, c = 0) {
  let b = [], e = [];
  c && (c = 250000 / c * 5000 | 0);
  for (const d of a.entries()) {
    e.push(d), e.length === c && (b.push(e), e = []);
  }
  e.length && b.push(e);
  return b;
}
function Wa(a, c) {
  c || (c = new Map());
  for (let b = 0, e; b < a.length; b++) {
    e = a[b], c.set(e[0], e[1]);
  }
  return c;
}
function Xa(a, c = 0) {
  let b = [], e = [];
  c && (c = 250000 / c * 1000 | 0);
  for (const d of a.entries()) {
    e.push([d[0], Va(d[1])[0] || []]), e.length === c && (b.push(e), e = []);
  }
  e.length && b.push(e);
  return b;
}
function Ya(a, c) {
  c || (c = new Map());
  for (let b = 0, e, d; b < a.length; b++) {
    e = a[b], d = c.get(e[0]), c.set(e[0], Wa(e[1], d));
  }
  return c;
}
function Za(a) {
  let c = [], b = [];
  for (const e of a.keys()) {
    b.push(e), b.length === 250000 && (c.push(b), b = []);
  }
  b.length && c.push(b);
  return c;
}
function $a(a, c) {
  c || (c = new Set());
  for (let b = 0; b < a.length; b++) {
    c.add(a[b]);
  }
  return c;
}
function ab(a) {
  if (!a || typeof a === "string") {
    return null;
  }
  const c = Object.keys(ta);
  for (let b = 0; b < c.length; b++) {
    if (ta[c[b]] === a) {
      return c[b];
    }
  }
  return null;
}
function bb(a) {
  const c = [];
  a.tokenize && a.tokenize !== "strict" && c.push('tokenize:"' + a.tokenize + '"');
  a.resolution !== void 0 && a.resolution !== 9 && c.push("resolution:" + a.resolution);
  if (a.depth) {
    var b = ["depth:" + a.depth];
    a.bidirectional || b.push("bidirectional:false");
    a.resolution_ctx !== void 0 && a.resolution_ctx !== 3 && b.push("resolution:" + a.resolution_ctx);
    c.push("context:{" + b.join(",") + "}");
  }
  a.rtl && c.push("rtl:true");
  if (a._encoderOpt) {
    if (b = a._encoderOpt) {
      if (typeof b === "string") {
        b = 'Charset["' + b + '"]';
      } else {
        var e = ab(b);
        b = e ? 'Charset["' + e + '"]' : typeof b === "function" ? b.toString() : null;
      }
    } else {
      b = null;
    }
    b && c.push("encoder:" + b);
  }
  a.score && c.push("score:" + a.score.toString());
  a.priority && a.priority !== 4 && c.push("priority:" + a.priority);
  return "{" + c.join(",") + "}";
}
function cb(a) {
  const c = new Sa();
  a.tokenize && a.tokenize !== "strict" && (c.tokenize = a.tokenize);
  a.resolution !== 9 && (c.resolution = a.resolution);
  if (a.depth) {
    var b = new Ra();
    b.depth = a.depth;
    a.bidirectional || (b.bidirectional = !1);
    a.resolution_ctx !== 3 && (b.resolution = a.resolution_ctx);
    c.context = b;
  }
  a.rtl && (c.rtl = !0);
  if (a._encoderOpt) {
    if (b = a._encoderOpt) {
      if (typeof b !== "string") {
        var e = ab(b);
        b = e ? e : typeof b === "function" ? b.toString() : null;
      }
    } else {
      b = null;
    }
    b && (c.encoder = b);
  }
  a.score && (c.score = a.score.toString());
  a.priority && a.priority !== 4 && (c.priority = a.priority);
  return c;
}
function db(a) {
  const c = new Ua();
  c.id = a._cfgKey || a.key || "id";
  c.fields = [];
  for (let b = 0; b < a.field.length; b++) {
    const e = a.field[b], d = a.index.get(e), f = new Ta();
    f.field = e;
    d && Object.assign(f, cb(d));
    c.fields.push(f);
  }
  a.tagfield && a.tagfield.length && (c.tagfields = a.tagfield.slice());
  a.store !== null && (c.store = !0);
  return c;
}
function eb(a, c) {
  c.tokenize && (a.tokenize = c.tokenize);
  c.resolution !== void 0 && (a.resolution = c.resolution);
  c.context && (a.depth = c.context.depth || 0, c.context.bidirectional !== void 0 && (a.bidirectional = c.context.bidirectional), c.context.resolution !== void 0 && (a.resolution_ctx = c.context.resolution));
  c.rtl !== void 0 && (a.rtl = c.rtl);
  if (c.encoder) {
    let b;
    const e = c.encoder;
    if (typeof e === "string" && ta[e]) {
      b = ta[e];
    } else if (typeof e === "string") {
      try {
        b = (new Function("return (" + e + ")"))();
      } catch (d) {
      }
    }
    b && (a.encoder = b.encode ? b : typeof b === "object" ? new Q(b) : {encode:b}, a._encoderOpt = c.encoder);
  }
  if (c.score && typeof c.score === "string") {
    try {
      const b = (new Function("return (" + c.score + ")"))();
      typeof b === "function" && (a.score = b);
    } catch (b) {
    }
  }
  c.priority !== void 0 && (a.priority = c.priority);
}
function fb(a, c, b, e, d, f, g = 0, k = !1) {
  const h = e && e.constructor === Array;
  var m = h ? e.shift() : e;
  if (!m) {
    return this.export(a, c, d, f + 1, k);
  }
  if ((m = a((c ? c + "." : "") + (g + 1) + "." + b, k ? m : JSON.stringify(m))) && m.then) {
    const l = this;
    return m.then(function() {
      return fb.call(l, a, c, b, h ? e : null, d, f, g + 1, k);
    });
  }
  return fb.call(this, a, c, b, h ? e : null, d, f, g + 1, k);
}
function gb(a, c, b = 0, e = 0, d = !1) {
  let f, g;
  switch(e) {
    case 0:
      f = "reg";
      g = Za(this.reg);
      break;
    case 1:
      f = "cfg";
      g = [cb(this)];
      break;
    case 2:
      f = "map";
      g = Va(this.map, this.reg.size);
      break;
    case 3:
      f = "ctx";
      g = Xa(this.ctx, this.reg.size);
      break;
    default:
      return;
  }
  return fb.call(this, a, c, f, g, b, e, 0, d);
}
function hb(a, c) {
  if (a && (a instanceof Map || Array.isArray(a))) {
    for (const [b, e] of a) {
      hb.call(this, b, e);
    }
  } else {
    if (c) {
      switch(typeof c === "string" && (c = JSON.parse(c)), a = a.split("."), a[a.length - 1] === "json" && a.pop(), a.length === 3 && a.shift(), a = a.length > 1 ? a[1] : a[0], a) {
        case "cfg":
          eb(this, c);
          break;
        case "reg":
          this.fastupdate = !1;
          this.reg = $a(c, this.reg);
          break;
        case "map":
          this.map = Wa(c, this.map);
          break;
        case "ctx":
          this.ctx = Ya(c, this.ctx);
      }
    }
  }
}
function La(a, c, b = -1, e = 0, d = !1) {
  if (b === -1) {
    e = db(this);
    if ((e = a("1.cfg", d ? e : JSON.stringify(e))) && e.then) {
      const k = this;
      return e.then(function() {
        return k.export(a, null, 0, 0, d);
      });
    }
    return this.export(a, null, 0, 0, d);
  }
  if (b < this.field.length) {
    const k = this.field[b];
    if ((c = this.index.get(k).export(a, k, b, e = 1, d)) && c.then) {
      const h = this;
      return c.then(function() {
        return h.export(a, k, b + 1, 0, d);
      });
    }
    return this.export(a, k, b + 1, 0, d);
  }
  let f, g;
  switch(e) {
    case 0:
      f = "reg";
      g = Za(this.reg);
      c = null;
      break;
    case 1:
      f = "tag";
      g = this.tag && Xa(this.tag, this.reg.size);
      c = null;
      break;
    case 2:
      f = "doc";
      g = this.store && Va(this.store);
      c = null;
      break;
    default:
      return;
  }
  return fb.call(this, a, c, f, g || null, b, e, 0, d);
}
function Ma(a, c) {
  if (a && (a instanceof Map || Array.isArray(a))) {
    for (const [d, f] of a) {
      Ma.call(this, d, f);
    }
  } else {
    var b = a.split(".");
    b[b.length - 1] === "json" && b.pop();
    a = b.length > 2 ? b[0] : "";
    b = b.length > 2 ? b[2] : b[1];
    if (c) {
      typeof c === "string" && (c = JSON.parse(c));
      if (a) {
        return this.index.get(a).import(b, c);
      }
      switch(b) {
        case "reg":
          this.fastupdate = !1;
          this.reg = $a(c, this.reg);
          for (let d = 0, f; d < this.field.length; d++) {
            f = this.index.get(this.field[d]), f.fastupdate = !1, f.reg = this.reg;
          }
          break;
        case "tag":
          this.tag = Ya(c, this.tag);
          break;
        case "doc":
          this.store = Wa(c, this.store);
          break;
        case "cfg":
          if (c.id || c.key) {
            this.key = c.id || c.key;
          }
          if (!this.field.length && c.fields && c.fields.length) {
            for (a = 0; a < c.fields.length; a++) {
              b = c.fields[a];
              const d = typeof b === "string" ? b : b.field;
              this.field.push(d);
              var e = d.split(":");
              this.tree[a] = e.length > 1 ? e : e[0];
              this.index.has(d) || (e = new V({}, this.reg), typeof b === "object" && eb(e, b), this.index.set(d, e));
            }
          }
          if (c.tagfields && c.tagfields.length && !this.tag) {
            for (this.tagtree || (this.tagtree = []), this.tag = new Map(), this.tagfield = c.tagfields, a = 0; a < c.tagfields.length; a++) {
              b = c.tagfields[a].split(":"), this.tagtree[a] = b.length > 1 ? b : b[0], this.tag.set(c.tagfields[a], new Map());
            }
          }
          c.store && !this.store && (this.store = new Map());
      }
    }
  }
}
function ib(a, c) {
  let b = "";
  for (const e of a.entries()) {
    a = e[0];
    const d = e[1];
    let f = "";
    for (let g = 0, k; g < d.length; g++) {
      k = d[g];
      let h = "";
      if (k && k.length) {
        for (let m = 0; m < k.length; m++) {
          h += (h ? "," : "") + (c === "string" ? '"' + Y(k[m]) + '"' : k[m]);
        }
        h = "[" + h + "]";
      } else {
        h = "null";
      }
      f += (f ? "," : "") + h;
    }
    f = '["' + Y(a) + '",[' + f + "]]";
    b += (b ? "," : "") + f;
  }
  return b;
}
function jb(a, c = "string") {
  let b = "";
  for (const e of a.entries()) {
    a = e[0];
    const d = e[1];
    let f = "";
    for (let g = 0; g < d.length; g++) {
      f += (f ? "," : "") + (c === "string" ? '"' + Y(d[g]) + '"' : d[g]);
    }
    b += (b ? "," : "") + '["' + Y(a) + '",[' + f + "]]";
  }
  return b;
}
function Pa(a = !0, c = !1, b = !1) {
  var e = "", d = void 0;
  if (this.reg && this.reg.size) {
    var f = "";
    for (var g of this.reg.keys()) {
      d || (d = typeof g), f += (f ? "," : "") + (d === "string" ? '"' + Y(g) + '"' : g);
    }
    e += "doc.reg=new Set([" + f + "]);";
    for (var k of this.field) {
      e += 'doc.index.get("' + Y(k) + '").reg=doc.reg;';
    }
  }
  if (this.index && this.index.size) {
    for (var h of this.field) {
      if ((g = this.index.get(h)) && g.map && g.map.size && ((f = ib(g.map, d)) && (e += 'doc.index.get("' + Y(h) + '").map=new Map([' + f + "]);"), g.ctx && g.ctx.size)) {
        f = "";
        for (var m of g.ctx.entries()) {
          if (g = m[0], k = ib(m[1], d)) {
            k = "new Map([" + k + "])", k = '["' + Y(g) + '",' + k + "]", f += (f ? "," : "") + k;
          }
        }
        f && (e += 'doc.index.get("' + Y(h) + '").ctx=new Map([' + f + "]);");
      }
    }
  }
  if (this.tag && this.tagfield) {
    for (h = 0; h < this.tagfield.length; h++) {
      m = this.tagfield[h], (f = this.tag.get(m)) && f.size && (f = jb(f, d)) && (e += 'doc.tag.set("' + Y(m) + '",new Map([' + f + "]));");
    }
  }
  if (this.store && this.store.size) {
    d = "";
    for (var l of this.store.entries()) {
      h = l[0], m = JSON.stringify(l[1]), d += (d ? "," : "") + "[" + (typeof h === "string" ? '"' + Y(h) + '"' : h) + "," + m + "]";
    }
    d && (e += "doc.store=new Map([" + d + "]);");
  }
  if (b) {
    l = this._cfgKey || this.key || "id";
    b = "";
    for (d = 0; d < this.field.length; d++) {
      h = this.field[d], m = (m = this.index.get(h)) ? bb(m).slice(1, -1) : "", b += (b ? "," : "") + '{field:"' + h + '"' + (m ? "," + m : "") + "}";
    }
    l = ['id:"' + l + '"'];
    b && l.push("index:[" + b + "]");
    if (this.tagfield && this.tagfield.length) {
      b = "";
      for (d = 0; d < this.tagfield.length; d++) {
        b += (b ? "," : "") + '{field:"' + this.tagfield[d] + '"}';
      }
      l.push("tag:[" + b + "]");
    }
    this.store !== null && l.push("store:true");
    e = "const {Document,Charset}=FlexSearch;const doc=new Document({document:{" + (l.join(",") + "}});") + e + "return doc;";
    a = a ? "function inject(FlexSearch){" + e + "}" : e;
    return c ? kb(a) : a;
  }
  a = a ? "function inject(doc){" + e + "}" : e;
  return c ? kb(a) : a;
}
async function Na(a = !1) {
  const c = new Map();
  await La.call(this, (e, d) => {
    c.set(e, d);
    return null;
  }, null, -1, 0, !0);
  const b = JSON.stringify([...c]);
  return a ? kb(b) : b;
}
async function Oa(a, c = !1) {
  if (c) {
    if (typeof a === "string" || !a) {
      throw new TypeError("Compressed import expects a Uint8Array source.");
    }
    a = await lb(a);
  } else {
    if (a === null) {
      throw new TypeError("Import source must not be null.");
    }
    a = typeof a === "string" ? a : (new TextDecoder()).decode(a);
  }
  a = JSON.parse(a);
  return Ma.call(this, a);
}
async function kb(a) {
  var c = new CompressionStream("gzip");
  const b = c.writable.getWriter(), e = new TextEncoder();
  c = (new Response(c.readable)).arrayBuffer();
  try {
    await b.write(e.encode(a)), await b.close();
  } catch (d) {
    throw c.catch(() => {
    }), d;
  }
  return new Uint8Array(await c);
}
async function lb(a) {
  var c = new DecompressionStream("gzip");
  const b = c.writable.getWriter();
  c = (new Response(c.readable)).arrayBuffer();
  try {
    await b.write(a), await b.close();
  } catch (e) {
    throw c.catch(() => {
    }), e;
  }
  return (new TextDecoder()).decode(await c);
}
;V.prototype.remove = function(a, c) {
  const b = this.reg.size && (this.fastupdate ? this.reg.get(a) : this.reg.has(a));
  if (b) {
    if (this.fastupdate) {
      for (let e = 0, d, f; e < b.length; e++) {
        if ((d = b[e]) && (f = d.length)) {
          if (d[f - 1] === a) {
            d.pop();
          } else {
            const g = d.indexOf(a);
            g >= 0 && d.splice(g, 1);
          }
        }
      }
    } else {
      mb(this.map, a), this.depth && mb(this.ctx, a);
    }
    c || this.reg.delete(a);
  }
  this.cache && this.cache.remove(a);
  return this;
};
function mb(a, c) {
  let b = 0;
  var e = typeof c === "undefined";
  if (a.constructor === Array) {
    for (let d = 0, f, g, k; d < a.length; d++) {
      if ((f = a[d]) && f.length) {
        if (e) {
          return 1;
        }
        g = f.indexOf(c);
        if (g >= 0) {
          if (f.length > 1) {
            return f.splice(g, 1), 1;
          }
          delete a[d];
          if (b) {
            return 1;
          }
          k = 1;
        } else {
          if (k) {
            return 1;
          }
          b++;
        }
      }
    }
  } else {
    for (let d of a.entries()) {
      e = d[0], mb(d[1], c) ? b++ : a.delete(e);
    }
  }
  return b;
}
;const nb = {memory:{resolution:1}, performance:{resolution:3, fastupdate:!0, context:{depth:1, resolution:1}}, match:{tokenize:"full"}, score:{resolution:9, context:{depth:2, resolution:3}}};
V.prototype.add = function(a, c, b, e) {
  if (c && (a || a === 0)) {
    if (!e && !b && this.reg.has(a)) {
      return this.update(a, c);
    }
    e = this.depth;
    c = this.encoder.encode(c, !e);
    const m = c.length;
    if (m) {
      const l = M(), B = M(), x = this.resolution;
      for (let u = 0; u < m; u++) {
        let p = c[this.rtl ? m - 1 - u : u];
        var d = p.length;
        if (d && (e || !B[p])) {
          var f = this.score ? this.score(c, p, u, null, 0) : ob(x, m, u), g = "";
          switch(this.tokenize) {
            case "tolerant":
              Z(this, B, p, f, a, b);
              if (d > 2) {
                for (let w = 1, n, v, q, C; w < d - 1; w++) {
                  n = p.charAt(w), v = p.charAt(w + 1), q = p.substring(0, w) + v, C = p.substring(w + 2), g = q + n + C, Z(this, B, g, f, a, b), g = q + C, Z(this, B, g, f, a, b);
                }
                Z(this, B, p.substring(0, p.length - 1), f, a, b);
              }
              break;
            case "full":
              if (d > 2) {
                for (let w = 0, n; w < d; w++) {
                  for (f = d; f > w; f--) {
                    g = p.substring(w, f);
                    n = this.rtl ? d - 1 - w : w;
                    var k = this.score ? this.score(c, p, u, g, n) : ob(x, m, u, d, n);
                    Z(this, B, g, k, a, b);
                  }
                }
                break;
              }
            case "bidirectional":
            case "reverse":
              if (d > 1) {
                for (k = d - 1; k > 0; k--) {
                  g = p[this.rtl ? d - 1 - k : k] + g;
                  var h = this.score ? this.score(c, p, u, g, k) : ob(x, m, u, d, k);
                  Z(this, B, g, h, a, b);
                }
                g = "";
              }
            case "forward":
              if (d > 1) {
                for (k = 0; k < d; k++) {
                  g += p[this.rtl ? d - 1 - k : k], Z(this, B, g, f, a, b);
                }
                break;
              }
            default:
              if (Z(this, B, p, f, a, b), e && m > 1 && u < m - 1) {
                for (d = this.resolution_ctx, g = p, f = Math.min(e + 1, this.rtl ? u + 1 : m - u), k = 1; k < f; k++) {
                  p = c[this.rtl ? m - 1 - u - k : u + k];
                  h = this.bidirectional && p > g;
                  const w = this.score ? this.score(c, g, u, p, k - 1) : ob(d + (m / 2 > d ? 0 : 1), m, u, f - 1, k - 1);
                  Z(this, l, h ? g : p, w, a, b, h ? p : g);
                }
              }
          }
        }
      }
      this.fastupdate || this.reg.add(a);
    }
  }
  return this;
};
function Z(a, c, b, e, d, f, g) {
  let k, h;
  if (!(k = c[b]) || g && !k[g]) {
    g ? (c = k || (c[b] = M()), c[g] = 1, h = a.ctx, (k = h.get(g)) ? h = k : h.set(g, h = new Map())) : (h = a.map, c[b] = 1);
    (k = h.get(b)) ? h = k : h.set(b, h = k = []);
    if (f) {
      for (let m = 0, l; m < k.length; m++) {
        if ((l = k[m]) && l.includes(d)) {
          if (m <= e) {
            return;
          }
          l.splice(l.indexOf(d), 1);
          a.fastupdate && (c = a.reg.get(d)) && c.splice(c.indexOf(l), 1);
          break;
        }
      }
    }
    h = h[e] || (h[e] = []);
    h.push(d);
    a.fastupdate && ((e = a.reg.get(d)) ? e.push(h) : a.reg.set(d, [h]));
  }
}
function ob(a, c, b, e, d) {
  return b && a > 1 ? c + (e || 0) <= a ? b + (d || 0) : (a - 1) / (c + (e || 0)) * (b + (d || 0)) + 1 | 0 : 0;
}
;V.prototype.search = function(a, c, b) {
  b || (c || typeof a !== "object" ? typeof c === "object" && (b = c, c = 0) : (b = a, a = ""));
  if (b && b.cache) {
    return b.cache = !1, c = this.searchCache(a, c, b), b.cache = !0, c;
  }
  var e = [], d = 0;
  if (b) {
    a = b.query || a;
    c = b.limit || c;
    d = b.offset || 0;
    var f = b.context;
    var g = b.suggest;
    var k = !0;
    var h = b.resolution;
  }
  typeof k === "undefined" && (k = !0);
  f = this.depth && f !== !1;
  b = this.encoder.encode(a, !f);
  a = b.length;
  c = c || (k ? 100 : 0);
  if (a === 1) {
    return g = d, (d = pb(this, b[0], "")) && d.length ? Ea.call(this, d, c, g) : [];
  }
  if (a === 2 && f && !g) {
    return g = d, (d = pb(this, b[1], b[0])) && d.length ? Ea.call(this, d, c, g) : [];
  }
  k = M();
  var m = 0;
  if (f) {
    var l = b[0];
    m = 1;
  }
  h || h === 0 || (h = l ? this.resolution_ctx : this.resolution);
  for (let p, w; m < a; m++) {
    if ((w = b[m]) && !k[w]) {
      k[w] = 1;
      p = pb(this, w, l);
      a: {
        f = p;
        var B = e, x = g, u = h;
        let n = [];
        if (f && f.length) {
          if (f.length <= u) {
            B.push(f);
            p = void 0;
            break a;
          }
          for (let v = 0, q; v < u; v++) {
            if (q = f[v]) {
              n[v] = q;
            }
          }
          if (n.length) {
            B.push(n);
            p = void 0;
            break a;
          }
        }
        p = x ? void 0 : n;
      }
      if (p) {
        e = p;
        break;
      }
      l && (g && p && e.length || (l = w));
    }
    g && l && m === a - 1 && !e.length && (h = this.resolution, l = "", m = -1, k = M());
  }
  a: {
    b = e;
    e = b.length;
    l = b;
    if (e > 1) {
      b: {
        e = g;
        l = b.length;
        g = [];
        a = M();
        for (let p = 0, w, n, v, q; p < h; p++) {
          for (m = 0; m < l; m++) {
            if (v = b[m], p < v.length && (w = v[p])) {
              for (f = 0; f < w.length; f++) {
                if (n = w[f], (k = a[n]) ? a[n]++ : (k = 0, a[n] = 1), q = g[k] || (g[k] = []), q.push(n), c && k === l - 1 && q.length - d === c) {
                  l = d ? q.slice(d) : q;
                  break b;
                }
              }
            }
          }
        }
        if (b = g.length) {
          if (e) {
            if (g.length > 1) {
              c: {
                for (b = [], h = M(), e = g.length, k = e - 1; k >= 0; k--) {
                  if (a = (e = g[k]) && e.length) {
                    for (m = 0; m < a; m++) {
                      if (l = e[m], !h[l]) {
                        if (h[l] = 1, d) {
                          d--;
                        } else {
                          if (b.push(l), b.length === c) {
                            break c;
                          }
                        }
                      }
                    }
                  }
                }
              }
            } else {
              b = (g = g[0]) && c && g.length > c || d ? g.slice(d, c + d) : g;
            }
            g = b;
          } else {
            if (b < l) {
              l = [];
              break b;
            }
            g = g[b - 1];
            if (c || d) {
              if (g.length > c || d) {
                g = g.slice(d, c + d);
              }
            }
          }
        }
        l = g;
      }
    } else if (e === 1) {
      c = Ea.call(null, b[0], c, d);
      break a;
    }
    c = l;
  }
  return c;
};
function pb(a, c, b) {
  let e;
  b && (e = a.bidirectional && c > b) && (e = b, b = c, c = e);
  a = b ? (a = a.ctx.get(b)) && a.get(c) : a.map.get(c);
  return a;
}
;function V(a, c) {
  if (!this || this.constructor !== V) {
    return new V(a);
  }
  if (a) {
    var b = N(a) ? a : a.preset;
    b && (nb[b] || console.warn("Preset not found: " + b), a = Object.assign({}, nb[b], a));
  } else {
    a = {};
  }
  b = a.context;
  const e = b === !0 ? {depth:1} : b || {}, d = N(a.encoder) ? ta[a.encoder] : a.encode || a.encoder || {};
  this.encoder = d.encode ? d : typeof d === "object" ? new Q(d) : {encode:d};
  this._encoderOpt = a.encoder || a.encode || null;
  this.resolution = a.resolution || 9;
  this.tokenize = b = (b = a.tokenize) && b !== "default" && b !== "exact" && b || "strict";
  this.depth = b === "strict" && e.depth || 0;
  this.bidirectional = e.bidirectional !== !1;
  this.fastupdate = !!a.fastupdate;
  this.score = a.score || null;
  e && e.depth && this.tokenize !== "strict" && console.warn('Context-Search could not applied, because it is just supported when using the tokenizer "strict".');
  b = !1;
  this.map = new Map();
  this.ctx = new Map();
  this.reg = c || (this.fastupdate ? new Map() : new Set());
  this.resolution_ctx = e.resolution || 3;
  this.rtl = d.rtl || a.rtl || !1;
  this.cache = (b = a.cache || null) && new T(b);
  this.priority = a.priority || 4;
}
z = V.prototype;
z.clear = function() {
  this.map.clear();
  this.ctx.clear();
  this.reg.clear();
  this.cache && this.cache.clear();
  return this;
};
z.append = function(a, c) {
  return this.add(a, c, !0);
};
z.contain = function(a) {
  return this.reg.has(a);
};
z.update = function(a, c) {
  const b = this, e = this.remove(a);
  return e && e.then ? e.then(() => b.add(a, c)) : this.add(a, c);
};
z.cleanup = function() {
  if (!this.fastupdate) {
    return console.info('Cleanup the index isn\'t required when not using "fastupdate".'), this;
  }
  mb(this.map);
  this.depth && mb(this.ctx);
  return this;
};
z.searchCache = ka;
z.export = gb;
z.import = hb;
z.exportIndexBulk = async function(a = !1) {
  const c = new Map();
  await gb.call(this, (e, d) => {
    c.set(e, d);
    return null;
  }, null, 0, 0, !0);
  const b = JSON.stringify([...c]);
  return a ? kb(b) : b;
};
z.importIndexBulk = async function(a, c = !1) {
  if (c) {
    if (typeof a === "string" || !a) {
      throw new TypeError("Compressed import expects a Uint8Array source.");
    }
    a = await lb(a);
  } else {
    if (a === null) {
      throw new TypeError("Import source must not be null.");
    }
    a = typeof a === "string" ? a : (new TextDecoder()).decode(a);
  }
  a = JSON.parse(a);
  return hb.call(this, a);
};
z.serialize = function(a = !0, c = !1) {
  let b = "", e = "", d = "";
  if (this.reg.size) {
    let g;
    for (var f of this.reg.keys()) {
      g || (g = typeof f), b += (b ? "," : "") + (g === "string" ? '"' + Y(f) + '"' : f);
    }
    b = "index.reg=new Set([" + b + "]);";
    e = ib(this.map, g);
    e = "index.map=new Map([" + e + "]);";
    for (const k of this.ctx.entries()) {
      f = k[0];
      let h = ib(k[1], g);
      h = "new Map([" + h + "])";
      h = '["' + Y(f) + '",' + h + "]";
      d += (d ? "," : "") + h;
    }
    d = "index.ctx=new Map([" + d + "]);";
  }
  return c ? (c = "const {Index,Charset}=FlexSearch;const index=new Index(" + bb(this) + ");" + b + e + d + "return index;", a ? "function inject(FlexSearch){" + c + "}" : c) : a ? "function inject(index){" + b + e + d + "}" : b + e + d;
};
ua(V.prototype);
M();
const qb = {Index:V, Charset:ta, Encoder:Q, Document:U, Worker:null, Resolver:null, IndexedDB:null, compress:kb, decompress:lb, Language:{}}, rb = typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : self;
let sb;
(sb = rb.define) && sb.amd ? sb([], function() {
  return qb;
}) : typeof rb.exports === "object" ? rb.exports = qb : rb.FlexSearch = qb;
}(this||self));
