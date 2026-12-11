/**!
 * FlexSearch.js v0.8.215 (Bundle/Debug)
 * Author and Copyright: Thomas Wilkerling
 * Licence: Apache-2.0
 * Hosted by Nextapps GmbH
 * https://github.com/nextapps-de/flexsearch
 */
(function _f(self){'use strict';if(typeof module!=='undefined')self=module;else if(typeof process !== 'undefined' && typeof process.env !== 'undefined')self=process;self._factory=_f;
var w;
function H(a, c, b) {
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
function aa(a, c) {
  return typeof a === "undefined" ? c : a;
}
function I() {
  return Object.create(null);
}
function N(a) {
  return typeof a === "string";
}
function ba(a) {
  return typeof a === "object";
}
function ca(a, c) {
  if (N(c)) {
    a = a[c];
  } else {
    for (let b = 0; a && b < c.length; b++) {
      a = a[c[b]];
    }
  }
  return a;
}
;const da = /[^\p{L}\p{N}]+/u, ea = /(\d{3})/g, fa = /(\D)(\d{3})/g, ha = /(\d{3})(\D)/g, ja = /[\u0300-\u036f]/g;
function ka(a = {}) {
  if (!this || this.constructor !== ka) {
    return new ka(...arguments);
  }
  if (arguments.length) {
    for (a = 0; a < arguments.length; a++) {
      this.assign(arguments[a]);
    }
  } else {
    this.assign(a);
  }
}
w = ka.prototype;
w.assign = function(a) {
  this.normalize = H(a.normalize, !0, this.normalize);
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
    this.numeric = H(a.numeric, e);
  } else {
    try {
      this.split = H(this.split, da);
    } catch (d) {
      console.warn("This platform does not support unicode regex. It falls back to using simple whitespace splitter instead: /s+/."), this.split = /\s+/;
    }
    this.numeric = H(a.numeric, H(this.numeric, !0));
  }
  this.prepare = H(a.prepare, null, this.prepare);
  this.finalize = H(a.finalize, null, this.finalize);
  b = a.filter;
  this.filter = typeof b === "function" ? b : H(b && new Set(b), null, this.filter);
  this.dedupe = H(a.dedupe, !0, this.dedupe);
  this.matcher = H((b = a.matcher) && new Map(b), null, this.matcher);
  this.mapper = H((b = a.mapper) && new Map(b), null, this.mapper);
  this.stemmer = H((b = a.stemmer) && new Map(b), null, this.stemmer);
  this.replacer = H(a.replacer, null, this.replacer);
  this.minlength = H(a.minlength, 1, this.minlength);
  this.maxlength = H(a.maxlength, 1024, this.maxlength);
  this.rtl = H(a.rtl, !1, this.rtl);
  if (this.cache = b = H(a.cache, !0, this.cache)) {
    this.F = null, this.L = typeof b === "number" ? b : 2e5, this.C = new Map(), this.D = new Map(), this.I = this.H = 128;
  }
  this.h = "";
  this.J = null;
  this.A = "";
  this.K = null;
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
w.addStemmer = function(a, c) {
  this.stemmer || (this.stemmer = new Map());
  this.stemmer.set(a, c);
  this.A += (this.A ? "|" : "") + a;
  this.K = null;
  this.cache && la(this);
  return this;
};
w.addFilter = function(a) {
  typeof a === "function" ? this.filter = a : (this.filter || (this.filter = new Set()), this.filter.add(a));
  this.cache && la(this);
  return this;
};
w.addMapper = function(a, c) {
  if (typeof a === "object") {
    return this.addReplacer(a, c);
  }
  if (a.length > 1) {
    return this.addMatcher(a, c);
  }
  this.mapper || (this.mapper = new Map());
  this.mapper.set(a, c);
  this.cache && la(this);
  return this;
};
w.addMatcher = function(a, c) {
  if (typeof a === "object") {
    return this.addReplacer(a, c);
  }
  if (a.length < 2 && (this.dedupe || this.mapper)) {
    return this.addMapper(a, c);
  }
  this.matcher || (this.matcher = new Map());
  this.matcher.set(a, c);
  this.h += (this.h ? "|" : "") + a;
  this.J = null;
  this.cache && la(this);
  return this;
};
w.addReplacer = function(a, c) {
  if (typeof a === "string") {
    return this.addMatcher(a, c);
  }
  this.replacer || (this.replacer = []);
  this.replacer.push(a, c);
  this.cache && la(this);
  return this;
};
w.encode = function(a, c) {
  if (this.cache && a.length <= this.H) {
    if (this.F) {
      if (this.C.has(a)) {
        return this.C.get(a);
      }
    } else {
      this.F = setTimeout(la, 50, this);
    }
  }
  this.normalize && (typeof this.normalize === "function" ? a = this.normalize(a) : a = ja ? a.normalize("NFKD").replace(ja, "").toLowerCase() : a.toLowerCase());
  this.prepare && (a = this.prepare(a));
  this.numeric && a.length > 3 && (a = a.replace(fa, "$1 $2").replace(ha, "$1 $2").replace(ea, "$1 "));
  const b = !(this.dedupe || this.mapper || this.filter || this.matcher || this.stemmer || this.replacer);
  let e = [], d = I(), f, g, k = this.split || this.split === "" ? a.split(this.split) : [a];
  for (let l = 0, m, p; l < k.length; l++) {
    if ((m = p = k[l]) && !(m.length < this.minlength || m.length > this.maxlength)) {
      if (c) {
        if (d[m]) {
          continue;
        }
        d[m] = 1;
      } else {
        if (f === m) {
          continue;
        }
        f = m;
      }
      if (b) {
        e.push(m);
      } else {
        if (!this.filter || (typeof this.filter === "function" ? this.filter(m) : !this.filter.has(m))) {
          if (this.cache && m.length <= this.I) {
            if (this.F) {
              var h = this.D.get(m);
              if (h || h === "") {
                h && e.push(h);
                continue;
              }
            } else {
              this.F = setTimeout(la, 50, this);
            }
          }
          if (this.stemmer) {
            this.K || (this.K = new RegExp("(?!^)(" + this.A + ")$"));
            let u;
            for (; u !== m && m.length > 2;) {
              u = m, m = m.replace(this.K, r => this.stemmer.get(r));
            }
          }
          if (m && (this.mapper || this.dedupe && m.length > 1)) {
            h = "";
            for (let u = 0, r = "", t, n; u < m.length; u++) {
              t = m.charAt(u), t === r && this.dedupe || ((n = this.mapper && this.mapper.get(t)) || n === "" ? n === r && this.dedupe || !(r = n) || (h += n) : h += r = t);
            }
            m = h;
          }
          this.matcher && m.length > 1 && (this.J || (this.J = new RegExp("(" + this.h + ")", "g")), m = m.replace(this.J, u => this.matcher.get(u)));
          if (m && this.replacer) {
            for (h = 0; m && h < this.replacer.length; h += 2) {
              m = m.replace(this.replacer[h], this.replacer[h + 1]);
            }
          }
          this.cache && p.length <= this.I && (this.D.set(p, m), this.D.size > this.L && (this.D.clear(), this.I = this.I / 1.1 | 0));
          if (m) {
            if (m !== p) {
              if (c) {
                if (d[m]) {
                  continue;
                }
                d[m] = 1;
              } else {
                if (g === m) {
                  continue;
                }
                g = m;
              }
            }
            e.push(m);
          }
        }
      }
    }
  }
  this.finalize && (e = this.finalize(e) || e);
  this.cache && a.length <= this.H && (this.C.set(a, e), this.C.size > this.L && (this.C.clear(), this.H = this.H / 1.1 | 0));
  return e;
};
function la(a) {
  a.F = null;
  a.C.clear();
  a.D.clear();
}
;function ma(a, c, b) {
  b || (c || typeof a !== "object" ? typeof c === "object" && (b = c, c = 0) : b = a);
  b && (a = b.query || a, c = b.limit || c);
  let e = "" + (c || 0);
  b && (e += (b.offset || 0) + !!b.context + !!b.suggest + (b.resolve !== !1) + (b.resolution || this.resolution) + (b.boost || 0));
  a = ("" + a).toLowerCase();
  this.cache || (this.cache = new na());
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
function na(a) {
  this.limit = a && a !== !0 ? a : 1000;
  this.cache = new Map();
  this.h = "";
}
na.prototype.set = function(a, c) {
  this.cache.set(this.h = a, c);
  this.cache.size > this.limit && this.cache.delete(this.cache.keys().next().value);
};
na.prototype.get = function(a) {
  const c = this.cache.get(a);
  c && this.h !== a && (this.cache.delete(a), this.cache.set(this.h = a, c));
  return c;
};
na.prototype.remove = function(a) {
  for (const c of this.cache) {
    const b = c[0];
    c[1].includes(a) && this.cache.delete(b);
  }
};
na.prototype.clear = function() {
  this.cache.clear();
  this.h = "";
};
const oa = {normalize:!1, numeric:!1, dedupe:!1};
const pa = {};
const qa = new Map([["b", "p"], ["v", "f"], ["w", "f"], ["z", "s"], ["x", "s"], ["d", "t"], ["n", "m"], ["c", "k"], ["g", "k"], ["j", "k"], ["q", "k"], ["i", "e"], ["y", "e"], ["u", "o"]]);
const ta = new Map([["ae", "a"], ["oe", "o"], ["sh", "s"], ["kh", "k"], ["th", "t"], ["ph", "f"], ["pf", "f"]]), ua = [/([^aeo])h(.)/g, "$1$2", /([aeo])h([^aeo]|$)/g, "$1$2", /(.)\1+/g, "$1"];
const va = {a:"", e:"", i:"", o:"", u:"", y:"", b:1, f:1, p:1, v:1, c:2, g:2, j:2, k:2, q:2, s:2, x:2, z:2, "\u00df":2, d:3, t:3, l:4, m:5, n:5, r:6};
var wa = {Exact:oa, Default:pa, Normalize:pa, LatinBalance:{mapper:qa}, LatinAdvanced:{mapper:qa, matcher:ta, replacer:ua}, LatinExtra:{mapper:qa, replacer:ua.concat([/(?!^)[aeo]/g, ""]), matcher:ta}, LatinSoundex:{dedupe:!1, include:{letter:!0}, finalize:function(a) {
  for (let b = 0; b < a.length; b++) {
    var c = a[b];
    let e = c.charAt(0), d = va[e];
    for (let f = 1, g; f < c.length && (g = c.charAt(f), g === "h" || g === "w" || !(g = va[g]) || g === d || (e += g, d = g, e.length !== 4)); f++) {
    }
    a[b] = e;
  }
}}, CJK:{split:""}, LatinExact:oa, LatinDefault:pa, LatinSimple:pa};
function xa(a, c, b, e) {
  let d = [];
  for (let f = 0, g; f < a.index.length; f++) {
    if (g = a.index[f], c >= g.length) {
      c -= g.length;
    } else {
      c = g[e ? "splice" : "slice"](c, b);
      const k = c.length;
      if (k && (d = d.length ? d.concat(c) : c, b -= k, e && (a.length -= k), !b)) {
        break;
      }
      c = 0;
    }
  }
  return d;
}
function ya(a) {
  if (!this || this.constructor !== ya) {
    return new ya(a);
  }
  this.index = a ? [a] : [];
  this.length = a ? a.length : 0;
  const c = this;
  return new Proxy([], {get(b, e) {
    if (e === "length") {
      return c.length;
    }
    if (e === "push") {
      return function(d) {
        c.index[c.index.length - 1].push(d);
        c.length++;
      };
    }
    if (e === "pop") {
      return function() {
        if (c.length) {
          return c.length--, c.index[c.index.length - 1].pop();
        }
      };
    }
    if (e === "indexOf") {
      return function(d) {
        let f = 0;
        for (let g = 0, k, h; g < c.index.length; g++) {
          k = c.index[g];
          h = k.indexOf(d);
          if (h >= 0) {
            return f + h;
          }
          f += k.length;
        }
        return -1;
      };
    }
    if (e === "includes") {
      return function(d) {
        for (let f = 0; f < c.index.length; f++) {
          if (c.index[f].includes(d)) {
            return !0;
          }
        }
        return !1;
      };
    }
    if (e === "slice") {
      return function(d, f) {
        return xa(c, d || 0, f || c.length, !1);
      };
    }
    if (e === "splice") {
      return function(d, f) {
        return xa(c, d || 0, f || c.length, !0);
      };
    }
    if (e === "constructor") {
      return Array;
    }
    if (typeof e !== "symbol") {
      return (b = c.index[e / 2 ** 31 | 0]) && b[e];
    }
  }, set(b, e, d) {
    b = e / 2 ** 31 | 0;
    (c.index[b] || (c.index[b] = []))[e] = d;
    c.length++;
    return !0;
  }});
}
ya.prototype.clear = function() {
  this.index.length = 0;
};
ya.prototype.push = function() {
};
function P(a = 8) {
  if (!this || this.constructor !== P) {
    return new P(a);
  }
  this.index = I();
  this.h = [];
  this.size = 0;
  a > 32 ? (this.C = za, this.A = BigInt(a)) : (this.C = Aa, this.A = a);
}
P.prototype.get = function(a) {
  const c = this.index[this.C(a)];
  return c && c.get(a);
};
P.prototype.set = function(a, c) {
  var b = this.C(a);
  let e = this.index[b];
  e ? (b = e.size, e.set(a, c), (b -= e.size) && this.size++) : (this.index[b] = e = new Map([[a, c]]), this.h.push(e), this.size++);
};
function R(a = 8) {
  if (!this || this.constructor !== R) {
    return new R(a);
  }
  this.index = I();
  this.h = [];
  this.size = 0;
  a > 32 ? (this.C = za, this.A = BigInt(a)) : (this.C = Aa, this.A = a);
}
R.prototype.add = function(a) {
  var c = this.C(a);
  let b = this.index[c];
  b ? (c = b.size, b.add(a), (c -= b.size) && this.size++) : (this.index[c] = b = new Set([a]), this.h.push(b), this.size++);
};
w = P.prototype;
w.has = R.prototype.has = function(a) {
  const c = this.index[this.C(a)];
  return c && c.has(a);
};
w.delete = R.prototype.delete = function(a) {
  const c = this.index[this.C(a)];
  c && c.delete(a) && this.size--;
};
w.clear = R.prototype.clear = function() {
  this.index = I();
  this.h = [];
  this.size = 0;
};
w.values = R.prototype.values = function*() {
  for (let a = 0; a < this.h.length; a++) {
    for (let c of this.h[a].values()) {
      yield c;
    }
  }
};
w.keys = R.prototype.keys = function*() {
  for (let a = 0; a < this.h.length; a++) {
    for (let c of this.h[a].keys()) {
      yield c;
    }
  }
};
w.entries = R.prototype.entries = function*() {
  for (let a = 0; a < this.h.length; a++) {
    for (let c of this.h[a].entries()) {
      yield c;
    }
  }
};
function Aa(a) {
  let c = 2 ** this.A - 1;
  if (typeof a == "number") {
    return a & c;
  }
  let b = 0, e = this.A + 1;
  for (let d = 0; d < a.length; d++) {
    b = (b * e ^ a.charCodeAt(d)) & c;
  }
  return this.A === 32 ? b + 2 ** 31 : b;
}
function za(a) {
  let c = BigInt(2) ** this.A - BigInt(1);
  var b = typeof a;
  if (b === "bigint") {
    return a & c;
  }
  if (b === "number") {
    return BigInt(a) & c;
  }
  b = BigInt(0);
  let e = this.A + BigInt(1);
  for (let d = 0; d < a.length; d++) {
    b = (b * e ^ BigInt(a.charCodeAt(d))) & c;
  }
  return b;
}
;let Da, S;
async function Ea(a) {
  a = a.data;
  var c = a.task;
  const b = a.id;
  let e = a.args;
  switch(c) {
    case "init":
      S = a.options || {};
      (c = a.factory) ? (Function("return " + c)()(self), Da = new self.FlexSearch.Index(S), delete self.FlexSearch) : Da = new T(S);
      postMessage({id:b});
      break;
    default:
      let d;
      if (c === "export") {
        if (!S.export || typeof S.export !== "function") {
          throw Error('Either no extern configuration provided for the Worker-Index or no method was defined on the config property "export".');
        }
        e[1] ? (e[0] = S.export, e[2] = 0, e[3] = 1) : e = null;
      }
      if (c === "import") {
        if (!S.import || typeof S.import !== "function") {
          throw Error('Either no extern configuration provided for the Worker-Index or no method was defined on the config property "import".');
        }
        e[0] && (a = await S.import.call(Da, e[0]), Da.import(e[0], a));
      } else {
        (d = e && Da[c].apply(Da, e)) && d.then && (d = await d), d && d.await && (d = await d.await), c === "search" && d.result && (d = d.result);
      }
      postMessage(c === "search" ? {id:b, msg:d} : {id:b});
  }
}
;function Fa(a) {
  Ga.call(a, "add");
  Ga.call(a, "append");
  Ga.call(a, "search");
  Ga.call(a, "update");
  Ga.call(a, "remove");
  Ga.call(a, "searchCache");
}
let Ha, Ia, Ja;
function Ka() {
  Ha = Ja = 0;
}
function Ga(a) {
  this[a + "Async"] = function() {
    const c = arguments;
    var b = c[c.length - 1];
    let e;
    typeof b === "function" && (e = b, delete c[c.length - 1]);
    Ha ? Ja || (Ja = Date.now() - Ia >= this.priority * this.priority * 3) : (Ha = setTimeout(Ka, 0), Ia = Date.now());
    if (Ja) {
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
;let U = 0;
function La(a = {}, c) {
  function b(k) {
    function h(l) {
      l = l.data || l;
      const m = l.id, p = m && f.h[m];
      p && (p(l.msg), delete f.h[m]);
    }
    this.worker = k;
    this.h = I();
    if (this.worker) {
      d ? this.worker.on("message", h) : this.worker.onmessage = h;
      if (a.config) {
        return new Promise(function(l) {
          U > 1e9 && (U = 0);
          f.h[++U] = function() {
            l(f);
          };
          f.worker.postMessage({id:U, task:"init", factory:e, options:a});
        });
      }
      this.priority = a.priority || 4;
      this.encoder = c || null;
      this.worker.postMessage({task:"init", factory:e, options:a});
      return this;
    }
    console.warn("Worker is not available on this platform. Please report on Github: https://github.com/nextapps-de/flexsearch/issues");
  }
  if (!this || this.constructor !== La) {
    return new La(a);
  }
  let e = typeof self !== "undefined" ? self._factory : typeof window !== "undefined" ? window._factory : null;
  e && (e = e.toString());
  const d = typeof window === "undefined", f = this, g = Ma(e, d, a.worker);
  return g.then ? g.then(function(k) {
    return b.call(f, k);
  }) : b.call(this, g);
}
W("add");
W("append");
W("search");
W("update");
W("remove");
W("clear");
W("export");
W("import");
La.prototype.searchCache = ma;
Fa(La.prototype);
function W(a) {
  La.prototype[a] = function() {
    const c = this, b = [].slice.call(arguments);
    var e = b[b.length - 1];
    let d;
    typeof e === "function" && (d = e, b.pop());
    e = new Promise(function(f) {
      a === "export" && typeof b[0] === "function" && (b[0] = null);
      U > 1e9 && (U = 0);
      c.h[++U] = f;
      c.worker.postMessage({task:a, id:U, args:b});
    });
    return d ? (e.then(d), this) : e;
  };
}
function Ma(a, c, b) {
  return c ? typeof module !== "undefined" ? new(require("worker_threads")["Worker"])(__dirname+"/node/node.js") : import("worker_threads").then(function(worker){return new worker["Worker"]((1,eval)("import.meta.dirname")+"/node/node.mjs")}) : a ? new window.Worker(URL.createObjectURL(new Blob(["onmessage=" + Ea.toString()], {type:"text/javascript"}))) : new window.Worker(typeof b === "string" ? b : (0,eval)("import.meta.url").replace("/worker.js", "/worker/worker.js").replace("flexsearch.bundle.module.min.js", 
  "module/worker/worker.js").replace("flexsearch.bundle.module.min.mjs", "module/worker/worker.js"), {type:"module"});
}
;Na.prototype.add = function(a, c, b) {
  ba(a) && (c = a, a = ca(c, this.key));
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
        if (d = h.G, !d || d(c)) {
          h.constructor === String ? h = ["" + h] : N(h) && (h = [h]), Oa(c, h, this.A, 0, e, a, h[0], b);
        }
      }
    }
    if (this.tag) {
      for (e = 0; e < this.tagtree.length; e++) {
        var f = this.tagtree[e], g = this.tagfield[e];
        d = this.tag.get(g);
        let k = I();
        if (typeof f === "function") {
          if (f = f(c), !f) {
            continue;
          }
        } else {
          const h = f.G;
          if (h && !h(c)) {
            continue;
          }
          f.constructor === String && (f = "" + f);
          f = ca(c, f);
        }
        if (d && f) {
          N(f) && (f = [f]);
          for (let h = 0, l, m; h < f.length; h++) {
            if (l = f[h], !k[l] && (k[l] = 1, (g = d.get(l)) ? m = g : d.set(l, m = []), !b || !m.includes(a))) {
              if (m.length === 2 ** 31 - 1) {
                g = new ya(m);
                if (this.fastupdate) {
                  for (let p of this.reg.values()) {
                    p.includes(m) && (p[p.indexOf(m)] = g);
                  }
                }
                d.set(l, m = g);
              }
              m.push(a);
              this.fastupdate && ((g = this.reg.get(a)) ? g.push(m) : this.reg.set(a, [m]));
            }
          }
        } else {
          d || console.warn("Tag '" + g + "' was not found");
        }
      }
    }
    if (this.store && (!b || !this.store.has(a))) {
      let k;
      if (this.h) {
        k = I();
        for (let h = 0, l; h < this.h.length; h++) {
          l = this.h[h];
          if ((b = l.G) && !b(c)) {
            continue;
          }
          let m;
          if (typeof l === "function") {
            m = l(c);
            if (!m) {
              continue;
            }
            l = [l.N];
          } else if (N(l) || l.constructor === String) {
            k[l] = c[l];
            continue;
          }
          Pa(c, k, l, 0, l[0], m);
        }
      }
      this.store.set(a, k || c);
    }
    this.worker && (this.fastupdate || this.reg.add(a));
  }
  return this;
};
function Pa(a, c, b, e, d, f) {
  a = a[d];
  if (e === b.length - 1) {
    c[d] = f || a;
  } else if (a) {
    if (a.constructor === Array) {
      for (c = c[d] = Array(a.length), d = 0; d < a.length; d++) {
        Pa(a, c, b, e, d);
      }
    } else {
      c = c[d] || (c[d] = I()), d = b[++e], Pa(a, c, b, e, d);
    }
  }
}
function Oa(a, c, b, e, d, f, g, k) {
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
          Oa(a, c, b, e, d, f, g, k);
        }
      } else {
        g = c[++e], Oa(a, c, b, e, d, f, g, k);
      }
    }
  }
}
;function Qa(a, c, b, e) {
  if (!a.length) {
    return a;
  }
  if (a.length === 1) {
    return a = a[0], a = b || a.length > c ? a.slice(b, b + c) : a, e ? Ra.call(this, a) : a;
  }
  let d = [];
  for (let f = 0, g, k; f < a.length; f++) {
    if ((g = a[f]) && (k = g.length)) {
      if (b) {
        if (b >= k) {
          b -= k;
          continue;
        }
        g = g.slice(b, b + c);
        k = g.length;
        b = 0;
      }
      k > c && (g = g.slice(0, c), k = c);
      if (!d.length && k >= c) {
        return e ? Ra.call(this, g) : g;
      }
      d.push(g);
      c -= k;
      if (!c) {
        break;
      }
    }
  }
  d = d.length > 1 ? [].concat.apply([], d) : d[0];
  return e ? Ra.call(this, d) : d;
}
;function Ua(a, c, b, e) {
  var d = e[0];
  if (d[0] && d[0].query) {
    return a[c].apply(a, d);
  }
  if (!(c !== "and" && c !== "not" || a.result.length || a.await || d.suggest)) {
    return e.length > 1 && (d = e[e.length - 1]), (e = d.resolve) ? a.await || a.result : a;
  }
  let f = [], g = 0, k = 0, h, l, m, p, u;
  for (c = 0; c < e.length; c++) {
    if (d = e[c]) {
      var r = void 0;
      if (d.constructor === X) {
        r = d.await || d.result;
      } else if (d.then || d.constructor === Array) {
        r = d;
      } else {
        g = d.limit || 0;
        k = d.offset || 0;
        m = d.suggest;
        l = d.resolve;
        h = ((p = d.highlight || a.highlight) || d.enrich) && l;
        r = d.queue;
        let t = d.async || r, n = d.index, q = d.query;
        n ? a.index || (a.index = n) : n = a.index;
        if (q || d.tag) {
          if (!n) {
            throw Error("Resolver can't apply because the corresponding Index was never specified");
          }
          const x = d.field || d.pluck;
          if (x) {
            !q || a.query && !p || (a.query = q, a.field = x, a.highlight = p);
            if (!n.index) {
              throw Error("Resolver can't apply because the corresponding Document Index was not specified");
            }
            n = n.index.get(x);
            if (!n) {
              throw Error("Resolver can't apply because the specified Document Field '" + x + "' was not found");
            }
          }
          if (r && (u || a.await)) {
            u = 1;
            let v;
            const A = a.B.length, E = new Promise(function(F) {
              v = F;
            });
            (function(F, B) {
              E.h = function() {
                B.index = null;
                B.resolve = !1;
                B.enrich = !1;
                let C = t ? F.searchAsync(B) : F.search(B);
                if (C.then) {
                  return C.then(function(z) {
                    a.B[A] = z = z.result || z;
                    v(z);
                    return z;
                  });
                }
                C = C.result || C;
                v(C);
                return C;
              };
            })(n, Object.assign({}, d));
            a.B.push(E);
            f[c] = E;
            continue;
          } else {
            d.resolve = !1, d.enrich = !1, d.index = null, r = t ? n.searchAsync(d) : n.search(d), d.resolve = l, d.enrich = h, d.index = n;
          }
        } else if (d.and) {
          r = Va(d, "and", n);
        } else if (d.or) {
          r = Va(d, "or", n);
        } else if (d.not) {
          r = Va(d, "not", n);
        } else if (d.xor) {
          r = Va(d, "xor", n);
        } else {
          continue;
        }
      }
      r.await ? (u = 1, r = r.await) : r.then ? (u = 1, r = r.then(function(t) {
        return t.result || t;
      })) : r = r.result || r;
      f[c] = r;
    }
  }
  u && !a.await && (a.await = new Promise(function(t) {
    a.return = t;
  }));
  if (u) {
    const t = Promise.all(f).then(function(n) {
      for (let q = 0; q < a.B.length; q++) {
        if (a.B[q] === t) {
          a.B[q] = function() {
            return b.call(a, n, g, k, h, l, m, p);
          };
          break;
        }
      }
      Wa(a);
    });
    a.B.push(t);
  } else if (a.await) {
    a.B.push(function() {
      return b.call(a, f, g, k, h, l, m, p);
    });
  } else {
    return b.call(a, f, g, k, h, l, m, p);
  }
  return l ? a.await || a.result : a;
}
function Va(a, c, b) {
  a = a[c];
  const e = a[0] || a;
  e.index || (e.index = b);
  b = new X(e);
  a.length > 1 && (b = b[c].apply(b, a.slice(1)));
  return b;
}
;X.prototype.or = function() {
  return Ua(this, "or", Xa, arguments);
};
function Xa(a, c, b, e, d, f, g) {
  a.length && (this.result.length && a.push(this.result), a.length < 2 ? this.result = a[0] : (this.result = Ya(a, c, b, !1, this.h), b = 0));
  d && (this.await = null);
  return d ? this.resolve(c, b, e, g) : this;
}
;X.prototype.and = function() {
  return Ua(this, "and", Za, arguments);
};
function Za(a, c, b, e, d, f, g) {
  if (!f && !this.result.length) {
    return d ? this.result : this;
  }
  let k;
  if (a.length) {
    if (this.result.length && a.unshift(this.result), a.length < 2) {
      this.result = a[0];
    } else {
      let h = 0;
      for (let l = 0, m, p; l < a.length; l++) {
        if ((m = a[l]) && (p = m.length)) {
          h < p && (h = p);
        } else if (!f) {
          h = 0;
          break;
        }
      }
      h ? (this.result = $a(a, h, c, b, f, this.h, d), k = !0) : this.result = [];
    }
  } else {
    f || (this.result = a);
  }
  d && (this.await = null);
  return d ? this.resolve(c, b, e, g, k) : this;
}
;X.prototype.xor = function() {
  return Ua(this, "xor", ab, arguments);
};
function ab(a, c, b, e, d, f, g) {
  if (a.length) {
    if (this.result.length && a.unshift(this.result), a.length < 2) {
      this.result = a[0];
    } else {
      a: {
        f = b;
        var k = this.h;
        const h = [], l = I();
        let m = 0;
        for (let p = 0, u; p < a.length; p++) {
          if (u = a[p]) {
            m < u.length && (m = u.length);
            for (let r = 0, t; r < u.length; r++) {
              if (t = u[r]) {
                for (let n = 0, q; n < t.length; n++) {
                  q = t[n], l[q] = l[q] ? 2 : 1;
                }
              }
            }
          }
        }
        for (let p = 0, u, r = 0; p < m; p++) {
          for (let t = 0, n; t < a.length; t++) {
            if (n = a[t]) {
              if (u = n[p]) {
                for (let q = 0, x; q < u.length; q++) {
                  if (x = u[q], l[x] === 1) {
                    if (f) {
                      f--;
                    } else {
                      if (d) {
                        if (h.push(x), h.length === c) {
                          a = h;
                          break a;
                        }
                      } else {
                        const v = p + (t ? k : 0);
                        h[v] || (h[v] = []);
                        h[v].push(x);
                        if (++r === c) {
                          a = h;
                          break a;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        a = h;
      }
      this.result = a;
      k = !0;
    }
  } else {
    f || (this.result = a);
  }
  d && (this.await = null);
  return d ? this.resolve(c, b, e, g, k) : this;
}
;X.prototype.not = function() {
  return Ua(this, "not", bb, arguments);
};
function bb(a, c, b, e, d, f, g) {
  if (!f && !this.result.length) {
    return d ? this.result : this;
  }
  if (a.length && this.result.length) {
    a: {
      f = b;
      var k = [];
      a = new Set(a.flat().flat());
      for (let h = 0, l, m = 0; h < this.result.length; h++) {
        if (l = this.result[h]) {
          for (let p = 0, u; p < l.length; p++) {
            if (u = l[p], !a.has(u)) {
              if (f) {
                f--;
              } else {
                if (d) {
                  if (k.push(u), k.length === c) {
                    a = k;
                    break a;
                  }
                } else {
                  if (k[h] || (k[h] = []), k[h].push(u), ++m === c) {
                    a = k;
                    break a;
                  }
                }
              }
            }
          }
        }
      }
      a = k;
    }
    this.result = a;
    k = !0;
  }
  d && (this.await = null);
  return d ? this.resolve(c, b, e, g, k) : this;
}
;function cb(a, c, b, e, d) {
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
  let h = d && d.boundary, l = !d || d.clip !== !1, m = d && d.merge && k && g && new RegExp(k + " " + g, "g");
  d = d && d.ellipsis;
  var p = 0;
  if (typeof d === "object") {
    var u = d.template;
    p = u.length - 2;
    d = d.pattern;
  }
  typeof d !== "string" && (d = d === !1 ? "" : "...");
  p && (d = u.replace("$1", d));
  u = d.length - p;
  let r, t;
  typeof h === "object" && (r = h.before, r === 0 && (r = -1), t = h.after, t === 0 && (t = -1), h = h.total || 9e5);
  p = new Map();
  for (let Sa = 0, ia, mb, ra; Sa < c.length; Sa++) {
    let sa;
    if (e) {
      sa = c, ra = e;
    } else {
      var n = c[Sa];
      ra = n.field;
      if (!ra) {
        continue;
      }
      sa = n.result;
    }
    mb = b.get(ra);
    ia = mb.encoder;
    n = p.get(ia);
    typeof n !== "string" && (n = ia.encode(a), p.set(ia, n));
    for (let Ba = 0; Ba < sa.length; Ba++) {
      var q = sa[Ba].doc;
      if (!q) {
        continue;
      }
      q = ca(q, ra);
      if (!q) {
        continue;
      }
      var x = q.trim().split(/\s+/);
      if (!x.length) {
        continue;
      }
      q = "";
      var v = [];
      let Ca = [];
      var A = -1, E = -1, F = 0;
      for (var B = 0; B < x.length; B++) {
        var C = x[B], z = ia.encode(C);
        z = z.length > 1 ? z.join(" ") : z[0];
        let y;
        if (z && C) {
          var D = C.length, J = (ia.split ? C.replace(ia.split, "") : C).length - z.length, G = "", L = 0;
          for (var O = 0; O < n.length; O++) {
            var Q = n[O];
            if (Q) {
              var M = Q.length;
              M += J < 0 ? 0 : J;
              L && M <= L || (Q = z.indexOf(Q), Q > -1 && (G = (Q ? C.substring(0, Q) : "") + g + C.substring(Q, Q + M) + k + (Q + M < D ? C.substring(Q + M) : ""), L = M, y = !0));
            }
          }
          G && (h && (A < 0 && (A = q.length + (q ? 1 : 0)), E = q.length + (q ? 1 : 0) + G.length, F += D, Ca.push(v.length), v.push({match:G})), q += (q ? " " : "") + G);
        }
        if (!y) {
          C = x[B], q += (q ? " " : "") + C, h && v.push({text:C});
        } else if (h && F >= h) {
          break;
        }
      }
      F = Ca.length * (f.length - 2);
      if (r || t || h && q.length - F > h) {
        if (F = h + F - u * 2, B = E - A, r > 0 && (B += r), t > 0 && (B += t), B <= F) {
          x = r ? A - (r > 0 ? r : 0) : A - ((F - B) / 2 | 0), v = t ? E + (t > 0 ? t : 0) : x + F, l || (x > 0 && q.charAt(x) !== " " && q.charAt(x - 1) !== " " && (x = q.indexOf(" ", x), x < 0 && (x = 0)), v < q.length && q.charAt(v - 1) !== " " && q.charAt(v) !== " " && (v = q.lastIndexOf(" ", v), v < E ? v = E : ++v)), q = (x ? d : "") + q.substring(x, v) + (v < q.length ? d : "");
        } else {
          E = [];
          A = {};
          F = {};
          B = {};
          C = {};
          z = {};
          G = J = D = 0;
          for (O = L = 1;;) {
            var V = void 0;
            for (let y = 0, K; y < Ca.length; y++) {
              K = Ca[y];
              if (G) {
                if (J !== G) {
                  if (B[y + 1]) {
                    continue;
                  }
                  K += G;
                  if (A[K]) {
                    D -= u;
                    F[y + 1] = 1;
                    B[y + 1] = 1;
                    continue;
                  }
                  if (K >= v.length - 1) {
                    if (K >= v.length) {
                      B[y + 1] = 1;
                      K >= x.length && (F[y + 1] = 1);
                      continue;
                    }
                    D -= u;
                  }
                  q = v[K].text;
                  if (M = t && z[y]) {
                    if (M > 0) {
                      if (q.length > M) {
                        if (B[y + 1] = 1, l) {
                          q = q.substring(0, M);
                        } else {
                          continue;
                        }
                      }
                      (M -= q.length) || (M = -1);
                      z[y] = M;
                    } else {
                      B[y + 1] = 1;
                      continue;
                    }
                  }
                  if (D + q.length + 1 <= h) {
                    q = " " + q, E[y] += q;
                  } else if (l) {
                    V = h - D - 1, V > 0 && (q = " " + q.substring(0, V), E[y] += q), B[y + 1] = 1;
                  } else {
                    B[y + 1] = 1;
                    continue;
                  }
                } else {
                  if (B[y]) {
                    continue;
                  }
                  K -= J;
                  if (A[K]) {
                    D -= u;
                    B[y] = 1;
                    F[y] = 1;
                    continue;
                  }
                  if (K <= 0) {
                    if (K < 0) {
                      B[y] = 1;
                      F[y] = 1;
                      continue;
                    }
                    D -= u;
                  }
                  q = v[K].text;
                  if (M = r && C[y]) {
                    if (M > 0) {
                      if (q.length > M) {
                        if (B[y] = 1, l) {
                          q = q.substring(q.length - M);
                        } else {
                          continue;
                        }
                      }
                      (M -= q.length) || (M = -1);
                      C[y] = M;
                    } else {
                      B[y] = 1;
                      continue;
                    }
                  }
                  if (D + q.length + 1 <= h) {
                    q += " ", E[y] = q + E[y];
                  } else if (l) {
                    V = q.length + 1 - (h - D), V >= 0 && V < q.length && (q = q.substring(V) + " ", E[y] = q + E[y]), B[y] = 1;
                  } else {
                    B[y] = 1;
                    continue;
                  }
                }
              } else {
                q = v[K].match;
                r && (C[y] = r);
                t && (z[y] = t);
                y && D++;
                let Ta;
                K ? !y && u && (D += u) : (F[y] = 1, B[y] = 1);
                K >= x.length - 1 ? Ta = 1 : K < v.length - 1 && v[K + 1].match ? Ta = 1 : u && (D += u);
                D -= f.length - 2;
                if (!y || D + q.length <= h) {
                  E[y] = q;
                } else {
                  V = L = O = F[y] = 0;
                  break;
                }
                Ta && (F[y + 1] = 1, B[y + 1] = 1);
              }
              D += q.length;
              V = A[K] = 1;
            }
            if (V) {
              J === G ? G++ : J++;
            } else {
              J === G ? L = 0 : O = 0;
              if (!L && !O) {
                break;
              }
              L ? (J++, G = J) : G++;
            }
          }
          q = "";
          for (let y = 0, K; y < E.length; y++) {
            K = (F[y] ? y ? " " : "" : (y && !d ? " " : "") + d) + E[y], q += K;
          }
          d && !F[E.length] && (q += d);
        }
      }
      m && (q = q.replace(m, " "));
      sa[Ba].highlight = q;
    }
    if (e) {
      break;
    }
  }
  return c;
}
;function X(a, c) {
  if (!this || this.constructor !== X) {
    return new X(a, c);
  }
  let b = 0, e, d, f, g, k, h;
  if (a && a.index) {
    const l = a;
    c = l.index;
    b = l.boost || 0;
    if (d = l.query) {
      f = l.field || l.pluck;
      g = l.highlight;
      const m = l.resolve;
      a = l.async || l.queue;
      l.resolve = !1;
      l.highlight = "";
      l.index = null;
      a = a ? c.searchAsync(l) : c.search(l);
      l.resolve = m;
      l.highlight = g;
      l.index = c;
      a = a.result || a;
    } else {
      a = [];
    }
  }
  if (a && a.then) {
    const l = this;
    a = a.then(function(m) {
      l.B[0] = l.result = m.result || m;
      Wa(l);
    });
    e = [a];
    a = [];
    k = new Promise(function(m) {
      h = m;
    });
  }
  this.index = c || null;
  this.result = a || [];
  this.h = b;
  this.B = e || [];
  this.await = k || null;
  this.return = h || null;
  this.highlight = g || null;
  this.query = d || "";
  this.field = f || "";
}
w = X.prototype;
w.limit = function(a) {
  if (this.await) {
    const c = this;
    this.B.push(function() {
      return c.limit(a).result;
    });
  } else {
    if (this.result.length) {
      const c = [];
      for (let b = 0, e; b < this.result.length; b++) {
        if (e = this.result[b]) {
          if (e.length <= a) {
            if (c[b] = e, a -= e.length, !a) {
              break;
            }
          } else {
            c[b] = e.slice(0, a);
            break;
          }
        }
      }
      this.result = c;
    }
  }
  return this;
};
w.offset = function(a) {
  if (this.await) {
    const c = this;
    this.B.push(function() {
      return c.offset(a).result;
    });
  } else {
    if (this.result.length) {
      const c = [];
      for (let b = 0, e; b < this.result.length; b++) {
        if (e = this.result[b]) {
          e.length <= a ? a -= e.length : (c[b] = e.slice(a), a = 0);
        }
      }
      this.result = c;
    }
  }
  return this;
};
w.boost = function(a) {
  if (this.await) {
    const c = this;
    this.B.push(function() {
      return c.boost(a).result;
    });
  } else {
    this.h += a;
  }
  return this;
};
function Wa(a, c) {
  let b = a.result;
  var e = a.await;
  a.await = null;
  for (let d = 0, f; d < a.B.length; d++) {
    if (f = a.B[d]) {
      if (typeof f === "function") {
        b = f(), a.B[d] = b = b.result || b, d--;
      } else if (f.h) {
        b = f.h(), a.B[d] = b = b.result || b, d--;
      } else if (f.then) {
        return a.await = e;
      }
    }
  }
  e = a.return;
  a.B = [];
  a.return = null;
  c || e(b);
  return b;
}
w.resolve = function(a, c, b, e, d) {
  let f = this.await ? Wa(this, !0) : this.result;
  if (f.then) {
    const g = this;
    return f.then(function() {
      return g.resolve(a, c, b, e, d);
    });
  }
  f.length && (typeof a === "object" ? (e = a.highlight || this.highlight, b = !!e || a.enrich, c = a.offset, a = a.limit) : (e = e || this.highlight, b = !!e || b), f = d ? b ? Ra.call(this.index, f) : f : Qa.call(this.index, f, a || 100, c, b));
  return this.finalize(f, e);
};
w.finalize = function(a, c) {
  if (a.then) {
    const e = this;
    return a.then(function(d) {
      return e.finalize(d, c);
    });
  }
  c && !this.query && console.warn('There was no query specified for highlighting. Please specify a query within the highlight resolver stage like { query: "...", highlight: ... }.');
  c && a.length && this.query && (a = cb(this.query, a, this.index.index, this.field, c));
  const b = this.return;
  this.highlight = this.index = this.result = this.B = this.await = this.return = null;
  this.query = this.field = "";
  b && b(a);
  return a;
};
function $a(a, c, b, e, d, f, g) {
  const k = a.length;
  let h = [], l, m;
  l = I();
  for (let p = 0, u, r, t, n; p < c; p++) {
    for (let q = 0; q < k; q++) {
      if (t = a[q], p < t.length && (u = t[p])) {
        for (let x = 0; x < u.length; x++) {
          r = u[x];
          (m = l[r]) ? l[r]++ : (m = 0, l[r] = 1);
          n = h[m] || (h[m] = []);
          if (!g) {
            let v = p + (q || !d ? 0 : f || 0);
            n = n[v] || (n[v] = []);
          }
          n.push(r);
          if (g && b && m === k - 1 && n.length - e === b) {
            return e ? n.slice(e) : n;
          }
        }
      }
    }
  }
  if (a = h.length) {
    if (d) {
      h = h.length > 1 ? Ya(h, b, e, g, f) : (h = h[0]) && b && h.length > b || e ? h.slice(e, b + e) : h;
    } else {
      if (a < k) {
        return [];
      }
      h = h[a - 1];
      if (b || e) {
        if (g) {
          if (h.length > b || e) {
            h = h.slice(e, b + e);
          }
        } else {
          d = [];
          for (let p = 0, u; p < h.length; p++) {
            if (u = h[p]) {
              if (e && u.length > e) {
                e -= u.length;
              } else {
                if (b && u.length > b || e) {
                  u = u.slice(e, b + e), b -= u.length, e && (e -= u.length);
                }
                d.push(u);
                if (!b) {
                  break;
                }
              }
            }
          }
          h = d;
        }
      }
    }
  }
  return h;
}
function Ya(a, c, b, e, d) {
  const f = [], g = I();
  let k;
  var h = a.length;
  let l;
  if (e) {
    for (d = h - 1; d >= 0; d--) {
      if (l = (e = a[d]) && e.length) {
        for (h = 0; h < l; h++) {
          if (k = e[h], !g[k]) {
            if (g[k] = 1, b) {
              b--;
            } else {
              if (f.push(k), f.length === c) {
                return f;
              }
            }
          }
        }
      }
    }
  } else {
    for (let m = h - 1, p, u = 0; m >= 0; m--) {
      p = a[m];
      for (let r = 0; r < p.length; r++) {
        if (l = (e = p[r]) && e.length) {
          for (let t = 0; t < l; t++) {
            if (k = e[t], !g[k]) {
              if (g[k] = 1, b) {
                b--;
              } else {
                let n = (r + (m < h - 1 ? d || 0 : 0)) / (m + 1) | 0;
                (f[n] || (f[n] = [])).push(k);
                if (++u === c) {
                  return f;
                }
              }
            }
          }
        }
      }
    }
  }
  return f;
}
function db(a, c, b, e, d) {
  const f = I(), g = [];
  for (let k = 0, h; k < c.length; k++) {
    h = c[k];
    for (let l = 0; l < h.length; l++) {
      f[h[l]] = 1;
    }
  }
  if (d) {
    for (let k = 0, h; k < a.length; k++) {
      if (h = a[k], f[h]) {
        if (e) {
          e--;
        } else {
          if (g.push(h), f[h] = 0, b && --b === 0) {
            break;
          }
        }
      }
    }
  } else {
    a = a.result || a;
    for (let k = 0, h, l; k < a.length; k++) {
      for (h = a[k], c = 0; c < h.length; c++) {
        l = h[c], f[l] && ((g[k] || (g[k] = [])).push(l), f[l] = 0);
      }
    }
  }
  return g;
}
;I();
Na.prototype.search = function(a, c, b, e) {
  b || (!c && ba(a) ? (b = a, a = "") : ba(c) && (b = c, c = 0));
  let d = [];
  var f = [];
  let g;
  let k, h, l, m, p;
  let u = 0, r = !0, t;
  if (b) {
    b.constructor === Array && (b = {index:b});
    a = b.query || a;
    g = b.pluck;
    k = b.merge;
    l = b.boost;
    p = g || b.field || (p = b.index) && (p.index ? null : p);
    var n = this.tag && b.tag;
    h = b.suggest;
    r = b.resolve !== !1;
    m = b.cache;
    this.store && b.highlight && !r ? console.warn("Highlighting results can only be done within a resolver stage (and/or/not/xor) or when calling .resolve({ highlight: ... })") : this.store && b.enrich && !r && console.warn("Enrich results can only be done on a final resolver task or when calling .resolve({ enrich: true })");
    t = r && this.store && b.highlight;
    var q = !!t || r && this.store && b.enrich;
    c = b.limit || c;
    var x = b.offset || 0;
    c || (c = r ? 100 : 0);
    if (n && (!this.db || !e)) {
      n.constructor !== Array && (n = [n]);
      var v = [];
      for (let C = 0, z; C < n.length; C++) {
        z = n[C];
        if (N(z)) {
          throw Error("A tag option can't be a string, instead it needs a { field: tag } format.");
        }
        if (z.field && z.tag) {
          var A = z.tag;
          if (A.constructor === Array) {
            for (var E = 0; E < A.length; E++) {
              v.push(z.field, A[E]);
            }
          } else {
            v.push(z.field, A);
          }
        } else {
          A = Object.keys(z);
          for (let D = 0, J, G; D < A.length; D++) {
            if (J = A[D], G = z[J], G.constructor === Array) {
              for (E = 0; E < G.length; E++) {
                v.push(J, G[E]);
              }
            } else {
              v.push(J, G);
            }
          }
        }
      }
      if (!v.length) {
        throw Error("Your tag definition within the search options is probably wrong. No valid tags found.");
      }
      n = v;
      if (!a) {
        f = [];
        if (v.length) {
          for (n = 0; n < v.length; n += 2) {
            if (this.db) {
              e = this.index.get(v[n]);
              if (!e) {
                console.warn("Tag '" + v[n] + ":" + v[n + 1] + "' will be skipped because there is no field '" + v[n] + "'.");
                continue;
              }
              f.push(e = e.db.tag(v[n + 1], c, x, q));
            } else {
              e = eb.call(this, v[n], v[n + 1], c, x, q);
            }
            d.push(r ? {field:v[n], tag:v[n + 1], result:e} : [e]);
          }
        }
        if (f.length) {
          const C = this;
          return Promise.all(f).then(function(z) {
            for (let D = 0; D < z.length; D++) {
              r ? d[D].result = z[D] : d[D] = z[D];
            }
            return r ? d : new X(d.length > 1 ? $a(d, 1, 0, 0, h, l) : d[0], C);
          });
        }
        return r ? d : new X(d.length > 1 ? $a(d, 1, 0, 0, h, l) : d[0], this);
      }
    }
    if (!r && !g) {
      if (p = p || this.field) {
        N(p) ? g = p : (p.constructor === Array && p.length === 1 && (p = p[0]), g = p.field || p.index);
      }
      if (!g) {
        throw Error("Apply resolver on document search requires either the option 'pluck' to be set or just select a single field name in your query.");
      }
    }
    p && p.constructor !== Array && (p = [p]);
  }
  p || (p = this.field);
  let F;
  v = (this.worker || this.db) && !e && [];
  for (let C = 0, z, D, J; C < p.length; C++) {
    D = p[C];
    if (this.db && this.tag && !this.tree[C]) {
      continue;
    }
    let G;
    N(D) || (G = D, D = G.field, a = G.query || a, c = aa(G.limit, c), x = aa(G.offset, x), h = aa(G.suggest, h), t = r && this.store && aa(G.highlight, t), q = !!t || r && this.store && aa(G.enrich, q), m = aa(G.cache, m));
    if (e) {
      z = e[C];
    } else {
      A = G || b || {};
      E = A.enrich;
      var B = this.index.get(D);
      n && (this.db && (A.tag = n, A.field = p, F = B.db.support_tag_search), !F && E && (A.enrich = !1), F || (A.limit = 0, A.offset = 0));
      z = m ? B.searchCache(a, n && !F ? 0 : c, A) : B.search(a, n && !F ? 0 : c, A);
      n && !F && (A.limit = c, A.offset = x);
      E && (A.enrich = E);
      if (v) {
        v[C] = z;
        continue;
      }
    }
    J = (z = z.result || z) && z.length;
    if (n && J) {
      A = [];
      E = 0;
      if (this.db && e) {
        if (!F) {
          for (B = p.length; B < e.length; B++) {
            let L = e[B];
            if (L && L.length) {
              E++, A.push(L);
            } else if (!h) {
              return r ? d : new X(d, this);
            }
          }
        }
      } else {
        for (let L = 0, O, Q; L < n.length; L += 2) {
          O = this.tag.get(n[L]);
          if (!O) {
            if (console.warn("Tag '" + n[L] + ":" + n[L + 1] + "' will be skipped because there is no field '" + n[L] + "'."), h) {
              continue;
            } else {
              return r ? d : new X(d, this);
            }
          }
          if (Q = (O = O && O.get(n[L + 1])) && O.length) {
            E++, A.push(O);
          } else if (!h) {
            return r ? d : new X(d, this);
          }
        }
      }
      if (E) {
        z = db(z, A, c, x, r);
        J = z.length;
        if (!J && !h) {
          return r ? z : new X(z, this);
        }
        E--;
      }
    }
    if (J) {
      f[u] = D, d.push(z), u++;
    } else if (p.length === 1) {
      return r ? d : new X(d, this);
    }
  }
  if (v) {
    if (this.db && n && n.length && !F) {
      for (q = 0; q < n.length; q += 2) {
        f = this.index.get(n[q]);
        if (!f) {
          if (console.warn("Tag '" + n[q] + ":" + n[q + 1] + "' was not found because there is no field '" + n[q] + "'."), h) {
            continue;
          } else {
            return r ? d : new X(d, this);
          }
        }
        v.push(f.db.tag(n[q + 1], c, x, !1));
      }
    }
    const C = this;
    return Promise.all(v).then(function(z) {
      b && (b.resolve = r);
      z.length && (z = C.search(a, c, b, z));
      return z;
    });
  }
  if (!u) {
    return r ? d : new X(d, this);
  }
  if (g && (!q || !this.store)) {
    return d = d[0], r ? d : new X(d, this);
  }
  v = [];
  for (x = 0; x < f.length; x++) {
    n = d[x];
    q && n.length && typeof n[0].doc === "undefined" && (this.db ? v.push(n = this.index.get(this.field[0]).db.enrich(n)) : n = Ra.call(this, n));
    if (g) {
      return r ? t ? cb(a, n, this.index, g, t) : n : new X(n, this);
    }
    d[x] = {field:f[x], result:n};
  }
  if (q && this.db && v.length) {
    const C = this;
    return Promise.all(v).then(function(z) {
      for (let D = 0; D < z.length; D++) {
        d[D].result = z[D];
      }
      t && (d = cb(a, d, C.index, g, t));
      return k ? fb(d) : d;
    });
  }
  t && (d = cb(a, d, this.index, g, t));
  return k ? fb(d) : d;
};
function fb(a) {
  const c = [], b = I(), e = I();
  for (let d = 0, f, g, k, h, l, m, p; d < a.length; d++) {
    f = a[d];
    g = f.field;
    k = f.result;
    for (let u = 0; u < k.length; u++) {
      if (l = k[u], typeof l !== "object" ? l = {id:h = l} : h = l.id, (m = b[h]) ? m.push(g) : (l.field = b[h] = [g], c.push(l)), p = l.highlight) {
        m = e[h], m || (e[h] = m = {}, l.highlight = m), m[g] = p;
      }
    }
  }
  return c;
}
function eb(a, c, b, e, d) {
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
    d && (a = Ra.call(this, a));
  }
  return a;
}
function Ra(a) {
  if (!this || !this.store) {
    return a;
  }
  if (this.db) {
    return this.index.get(this.field[0]).db.enrich(a);
  }
  const c = Array(a.length);
  for (let b = 0, e; b < a.length; b++) {
    e = a[b], c[b] = {id:e, doc:this.store.get(e)};
  }
  return c;
}
;function Na(a) {
  if (!this || this.constructor !== Na) {
    return new Na(a);
  }
  const c = a.document || a.doc || a;
  let b, e;
  this.tree = this.tree = [];
  this.field = [];
  this.A = [];
  this.key = (b = c.key || c.id) && gb(b, this.A) || "id";
  this._cfgKey = c.key || c.id || null;
  (e = a.keystore || 0) && (this.keystore = e);
  this.fastupdate = !!a.fastupdate;
  this.reg = !this.fastupdate || a.worker || a.db ? e ? new R(e) : new Set() : e ? new P(e) : new Map();
  this.h = (b = c.store || null) && b && b !== !0 && [];
  this.store = b ? e ? new P(e) : new Map() : null;
  this.cache = (b = a.cache || null) && new na(b);
  a.cache = !1;
  this.worker = a.worker || !1;
  this.priority = a.priority || 4;
  this.index = hb.call(this, a, c);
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
        f.custom ? this.tagtree[d] = f.custom : (this.tagtree[d] = gb(g, this.A), f.filter && (typeof this.tagtree[d] === "string" && (this.tagtree[d] = new String(this.tagtree[d])), this.tagtree[d].G = f.filter));
        this.tagfield[d] = g;
        this.tag.set(g, new Map());
      }
    }
  }
  if (this.worker) {
    this.fastupdate = !1;
    a = [];
    for (const d of this.index.values()) {
      d.then && a.push(d);
    }
    if (a.length) {
      const d = this;
      return Promise.all(a).then(function(f) {
        let g = 0;
        for (const k of d.index.entries()) {
          const h = k[0];
          let l = k[1];
          l.then && (l = f[g], d.index.set(h, l), g++);
        }
        return d;
      });
    }
  } else {
    a.db && (this.fastupdate = !1, this.mount(a.db));
  }
}
w = Na.prototype;
w.mount = function(a) {
  if (this.worker) {
    throw Error("You can't use Worker-Indexes on a persistent model. That would be useless, since each of the persistent model acts like Worker-Index by default (Master/Slave).");
  }
  let c = this.field;
  if (this.tag) {
    for (let f = 0, g; f < this.tagfield.length; f++) {
      g = this.tagfield[f];
      var b = void 0;
      this.index.set(g, b = new T({}, this.reg));
      c === this.field && (c = c.slice(0));
      c.push(g);
      b.tag = this.tag.get(g);
    }
  }
  b = [];
  const e = {db:a.db, type:a.type, fastupdate:a.fastupdate};
  for (let f = 0, g, k; f < c.length; f++) {
    e.field = k = c[f];
    g = this.index.get(k);
    const h = new a.constructor(a.id, e);
    h.id = a.id;
    b[f] = h.mount(g);
    g.document = !0;
    f ? g.bypass = !0 : g.store = this.store;
  }
  const d = this;
  return this.db = Promise.all(b).then(function() {
    d.db = !0;
  });
};
w.commit = async function() {
  const a = [];
  for (const c of this.index.values()) {
    a.push(c.commit());
  }
  await Promise.all(a);
  this.reg.clear();
};
w.destroy = function() {
  const a = [];
  for (const c of this.index.values()) {
    a.push(c.destroy());
  }
  return Promise.all(a);
};
function hb(a, c) {
  const b = new Map();
  let e = c.index || c.field || c;
  N(e) && (e = [e]);
  for (let f = 0, g, k; f < e.length; f++) {
    g = e[f];
    N(g) || (k = g, g = g.field);
    k = ba(k) ? Object.assign({}, a, k) : a;
    if (this.worker) {
      var d = void 0;
      d = (d = k.encoder) && d.encode ? d : new ka(typeof d === "string" ? wa[d] : d || {});
      d = new La(k, d);
      b.set(g, d);
    }
    this.worker || b.set(g, new T(k, this.reg));
    k.custom ? this.tree[f] = k.custom : (this.tree[f] = gb(g, this.A), k.filter && (typeof this.tree[f] === "string" && (this.tree[f] = new String(this.tree[f])), this.tree[f].G = k.filter));
    this.field[f] = g;
  }
  if (this.h) {
    a = c.store;
    N(a) && (a = [a]);
    for (let f = 0, g, k; f < a.length; f++) {
      g = a[f], k = g.field || g, g.custom ? (this.h[f] = g.custom, g.custom.N = k) : (this.h[f] = gb(k, this.A), g.filter && (typeof this.h[f] === "string" && (this.h[f] = new String(this.h[f])), this.h[f].G = g.filter));
    }
  }
  return b;
}
function gb(a, c) {
  const b = a.split(":");
  let e = 0;
  for (let d = 0; d < b.length; d++) {
    a = b[d], a[a.length - 1] === "]" && (a = a.substring(0, a.length - 2)) && (c[e] = !0), a && (b[e++] = a);
  }
  e < b.length && (b.length = e);
  return e > 1 ? b : b[0];
}
w.append = function(a, c) {
  return this.add(a, c, !0);
};
w.update = function(a, c) {
  return this.remove(a).add(a, c);
};
w.remove = function(a) {
  ba(a) && (a = ca(a, this.key));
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
w.clear = function() {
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
w.contain = function(a) {
  return this.db ? this.index.get(this.field[0]).db.has(a) : this.reg.has(a);
};
w.cleanup = function() {
  for (const a of this.index.values()) {
    a.cleanup();
  }
  return this;
};
w.get = function(a) {
  return this.db ? this.index.get(this.field[0]).db.enrich(a).then(function(c) {
    return c[0] && c[0].doc || null;
  }) : this.store.get(a) || null;
};
w.set = function(a, c) {
  typeof a === "object" && (c = a, a = ca(c, this.key));
  this.store.set(a, c);
  return this;
};
w.searchCache = ma;
w.export = ib;
w.import = jb;
w.exportDocumentBulk = kb;
w.importDocumentBulk = lb;
w.serialize = nb;
Fa(Na.prototype);
function ob() {
}
function pb() {
}
function qb() {
}
function rb() {
}
function Y(a) {
  return a.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function sb(a, c = 0) {
  let b = [], e = [];
  c && (c = 250000 / c * 5000 | 0);
  for (const d of a.entries()) {
    e.push(d), e.length === c && (b.push(e), e = []);
  }
  e.length && b.push(e);
  return b;
}
function tb(a, c) {
  c || (c = new Map());
  for (let b = 0, e; b < a.length; b++) {
    e = a[b], c.set(e[0], e[1]);
  }
  return c;
}
function ub(a, c = 0) {
  let b = [], e = [];
  c && (c = 250000 / c * 1000 | 0);
  for (const d of a.entries()) {
    e.push([d[0], sb(d[1])[0] || []]), e.length === c && (b.push(e), e = []);
  }
  e.length && b.push(e);
  return b;
}
function vb(a, c) {
  c || (c = new Map());
  for (let b = 0, e, d; b < a.length; b++) {
    e = a[b], d = c.get(e[0]), c.set(e[0], tb(e[1], d));
  }
  return c;
}
function wb(a) {
  let c = [], b = [];
  for (const e of a.keys()) {
    b.push(e), b.length === 250000 && (c.push(b), b = []);
  }
  b.length && c.push(b);
  return c;
}
function xb(a, c) {
  c || (c = new Set());
  for (let b = 0; b < a.length; b++) {
    c.add(a[b]);
  }
  return c;
}
function yb(a) {
  if (!a || typeof a === "string") {
    return null;
  }
  const c = Object.keys(wa);
  for (let b = 0; b < c.length; b++) {
    if (wa[c[b]] === a) {
      return c[b];
    }
  }
  return null;
}
function zb(a) {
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
        var e = yb(b);
        b = e ? 'Charset["' + e + '"]' : typeof b === "function" ? b.toString() : null;
      }
    } else {
      b = null;
    }
    b && c.push("encoder:" + b);
  }
  a.score && c.push("score:" + a.score.toString());
  a.priority && a.priority !== 4 && c.push("priority:" + a.priority);
  a.keystore && c.push("keystore:" + a.keystore);
  return "{" + c.join(",") + "}";
}
function Ab(a) {
  const c = new pb();
  a.tokenize && a.tokenize !== "strict" && (c.tokenize = a.tokenize);
  a.resolution !== 9 && (c.resolution = a.resolution);
  if (a.depth) {
    var b = new ob();
    b.depth = a.depth;
    a.bidirectional || (b.bidirectional = !1);
    a.resolution_ctx !== 3 && (b.resolution = a.resolution_ctx);
    c.context = b;
  }
  a.rtl && (c.rtl = !0);
  if (a._encoderOpt) {
    if (b = a._encoderOpt) {
      if (typeof b !== "string") {
        var e = yb(b);
        b = e ? e : typeof b === "function" ? b.toString() : null;
      }
    } else {
      b = null;
    }
    b && (c.encoder = b);
  }
  a.score && (c.score = a.score.toString());
  a.priority && a.priority !== 4 && (c.priority = a.priority);
  a.keystore && (c.keystore = a.keystore);
  return c;
}
function Bb(a) {
  const c = new rb();
  c.id = a._cfgKey || a.key || "id";
  c.fields = [];
  for (let b = 0; b < a.field.length; b++) {
    const e = a.field[b], d = a.index.get(e), f = new qb();
    f.field = e;
    d && Object.assign(f, Ab(d));
    c.fields.push(f);
  }
  a.tagfield && a.tagfield.length && (c.tagfields = a.tagfield.slice());
  a.store !== null && (c.store = !0);
  return c;
}
function Cb(a, c) {
  c.tokenize && (a.tokenize = c.tokenize);
  c.resolution !== void 0 && (a.resolution = c.resolution);
  c.context && (a.depth = c.context.depth || 0, c.context.bidirectional !== void 0 && (a.bidirectional = c.context.bidirectional), c.context.resolution !== void 0 && (a.resolution_ctx = c.context.resolution));
  c.rtl !== void 0 && (a.rtl = c.rtl);
  if (c.encoder) {
    let b;
    const e = c.encoder;
    if (typeof e === "string" && wa[e]) {
      b = wa[e];
    } else if (typeof e === "string") {
      try {
        b = (new Function("return (" + e + ")"))();
      } catch (d) {
      }
    }
    b && (a.encoder = b.encode ? b : typeof b === "object" ? new ka(b) : {encode:b}, a._encoderOpt = c.encoder);
  }
  if (c.score && typeof c.score === "string") {
    try {
      const b = (new Function("return (" + c.score + ")"))();
      typeof b === "function" && (a.score = b);
    } catch (b) {
    }
  }
  c.priority !== void 0 && (a.priority = c.priority);
  c.keystore && (c = c.keystore, a.keystore = c, a.map.size || (a.map = new P(c)), a.ctx.size || (a.ctx = new P(c)));
}
function Db(a, c, b, e, d, f, g = 0, k = !1) {
  const h = e && e.constructor === Array;
  var l = h ? e.shift() : e;
  if (!l) {
    return this.export(a, c, d, f + 1, k);
  }
  if ((l = a((c ? c + "." : "") + (g + 1) + "." + b, k ? l : JSON.stringify(l))) && l.then) {
    const m = this;
    return l.then(function() {
      return Db.call(m, a, c, b, h ? e : null, d, f, g + 1, k);
    });
  }
  return Db.call(this, a, c, b, h ? e : null, d, f, g + 1, k);
}
function Eb(a, c, b = 0, e = 0, d = !1) {
  let f, g;
  switch(e) {
    case 0:
      f = "reg";
      g = wb(this.reg);
      break;
    case 1:
      f = "cfg";
      g = [Ab(this)];
      break;
    case 2:
      f = "map";
      g = sb(this.map, this.reg.size);
      break;
    case 3:
      f = "ctx";
      g = ub(this.ctx, this.reg.size);
      break;
    default:
      return;
  }
  return Db.call(this, a, c, f, g, b, e, 0, d);
}
function Fb(a, c) {
  if (a && (a instanceof Map || Array.isArray(a))) {
    for (const [b, e] of a) {
      Fb.call(this, b, e);
    }
  } else {
    if (c) {
      switch(typeof c === "string" && (c = JSON.parse(c)), a = a.split("."), a[a.length - 1] === "json" && a.pop(), a.length === 3 && a.shift(), a = a.length > 1 ? a[1] : a[0], a) {
        case "cfg":
          Cb(this, c);
          break;
        case "reg":
          this.fastupdate = !1;
          this.reg = xb(c, this.reg);
          break;
        case "map":
          this.map = tb(c, this.map);
          break;
        case "ctx":
          this.ctx = vb(c, this.ctx);
      }
    }
  }
}
function ib(a, c, b = -1, e = 0, d = !1) {
  if (b === -1) {
    e = Bb(this);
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
      g = wb(this.reg);
      c = null;
      break;
    case 1:
      f = "tag";
      g = this.tag && ub(this.tag, this.reg.size);
      c = null;
      break;
    case 2:
      f = "doc";
      g = this.store && sb(this.store);
      c = null;
      break;
    default:
      return;
  }
  return Db.call(this, a, c, f, g || null, b, e, 0, d);
}
function jb(a, c) {
  if (a && (a instanceof Map || Array.isArray(a))) {
    for (const [f, g] of a) {
      jb.call(this, f, g);
    }
  } else {
    var b = a.split(".");
    b[b.length - 1] === "json" && b.pop();
    var e = b.length > 2 ? b[0] : "";
    b = b.length > 2 ? b[2] : b[1];
    if (this.worker && e) {
      return this.index.get(e).import(a);
    }
    if (c) {
      typeof c === "string" && (c = JSON.parse(c));
      if (e) {
        return this.index.get(e).import(b, c);
      }
      switch(b) {
        case "reg":
          this.fastupdate = !1;
          this.reg = xb(c, this.reg);
          for (let f = 0, g; f < this.field.length; f++) {
            g = this.index.get(this.field[f]), g.fastupdate = !1, g.reg = this.reg;
          }
          if (this.worker) {
            c = [];
            for (var d of this.index.values()) {
              c.push(d.import(a));
            }
            return Promise.all(c);
          }
          break;
        case "tag":
          this.tag = vb(c, this.tag);
          break;
        case "doc":
          this.store = tb(c, this.store);
          break;
        case "cfg":
          a = c;
          if (a.id || a.key) {
            this.key = a.id || a.key;
          }
          if (!this.field.length && a.fields && a.fields.length) {
            for (d = 0; d < a.fields.length; d++) {
              c = a.fields[d], e = typeof c === "string" ? c : c.field, this.field.push(e), b = e.split(":"), this.tree[d] = b.length > 1 ? b : b[0], this.index.has(e) || (b = new T({}, this.reg), typeof c === "object" && Cb(b, c), this.index.set(e, b));
            }
          }
          if (a.tagfields && a.tagfields.length && !this.tag) {
            for (this.tagtree || (this.tagtree = []), this.tag = new Map(), this.tagfield = a.tagfields, d = 0; d < a.tagfields.length; d++) {
              c = a.tagfields[d].split(":"), this.tagtree[d] = c.length > 1 ? c : c[0], this.tag.set(a.tagfields[d], new Map());
            }
          }
          a.store && !this.store && (this.store = new Map());
      }
    }
  }
}
function Gb(a, c) {
  let b = "";
  for (const e of a.entries()) {
    a = e[0];
    const d = e[1];
    let f = "";
    for (let g = 0, k; g < d.length; g++) {
      k = d[g];
      let h = "";
      if (k && k.length) {
        for (let l = 0; l < k.length; l++) {
          h += (h ? "," : "") + (c === "string" ? '"' + Y(k[l]) + '"' : k[l]);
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
function Hb(a, c = "string") {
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
function nb(a = !0, c = !1, b = !1) {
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
      if ((g = this.index.get(h)) && g.map && g.map.size && ((f = Gb(g.map, d)) && (e += 'doc.index.get("' + Y(h) + '").map=new Map([' + f + "]);"), g.ctx && g.ctx.size)) {
        f = "";
        for (var l of g.ctx.entries()) {
          if (g = l[0], k = Gb(l[1], d)) {
            k = "new Map([" + k + "])", k = '["' + Y(g) + '",' + k + "]", f += (f ? "," : "") + k;
          }
        }
        f && (e += 'doc.index.get("' + Y(h) + '").ctx=new Map([' + f + "]);");
      }
    }
  }
  if (this.tag && this.tagfield) {
    for (h = 0; h < this.tagfield.length; h++) {
      l = this.tagfield[h], (f = this.tag.get(l)) && f.size && (f = Hb(f, d)) && (e += 'doc.tag.set("' + Y(l) + '",new Map([' + f + "]));");
    }
  }
  if (this.store && this.store.size) {
    d = "";
    for (var m of this.store.entries()) {
      h = m[0], l = JSON.stringify(m[1]), d += (d ? "," : "") + "[" + (typeof h === "string" ? '"' + Y(h) + '"' : h) + "," + l + "]";
    }
    d && (e += "doc.store=new Map([" + d + "]);");
  }
  if (b) {
    m = this._cfgKey || this.key || "id";
    b = "";
    for (d = 0; d < this.field.length; d++) {
      h = this.field[d], l = (l = this.index.get(h)) ? zb(l).slice(1, -1) : "", b += (b ? "," : "") + '{field:"' + h + '"' + (l ? "," + l : "") + "}";
    }
    m = ['id:"' + m + '"'];
    b && m.push("index:[" + b + "]");
    if (this.tagfield && this.tagfield.length) {
      b = "";
      for (d = 0; d < this.tagfield.length; d++) {
        b += (b ? "," : "") + '{field:"' + this.tagfield[d] + '"}';
      }
      m.push("tag:[" + b + "]");
    }
    this.store !== null && m.push("store:true");
    e = "const {Document,Charset}=FlexSearch;const doc=new Document({document:{" + (m.join(",") + "}});") + e + "return doc;";
    a = a ? "function inject(FlexSearch){" + e + "}" : e;
    return c ? Ib(a) : a;
  }
  a = a ? "function inject(doc){" + e + "}" : e;
  return c ? Ib(a) : a;
}
async function kb(a = !1) {
  const c = new Map();
  await ib.call(this, (e, d) => {
    c.set(e, d);
    return null;
  }, null, -1, 0, !0);
  const b = JSON.stringify([...c]);
  return a ? Ib(b) : b;
}
async function lb(a, c = !1) {
  if (c) {
    if (typeof a === "string" || !a) {
      throw new TypeError("Compressed import expects a Uint8Array source.");
    }
    a = await Jb(a);
  } else {
    if (a === null) {
      throw new TypeError("Import source must not be null.");
    }
    a = typeof a === "string" ? a : (new TextDecoder()).decode(a);
  }
  a = JSON.parse(a);
  return jb.call(this, a);
}
async function Ib(a) {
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
async function Jb(a) {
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
;T.prototype.remove = function(a, c) {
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
      Kb(this.map, a), this.depth && Kb(this.ctx, a);
    }
    c || this.reg.delete(a);
  }
  this.db && (this.commit_task.push({del:a}), this.M && Lb(this));
  this.cache && this.cache.remove(a);
  return this;
};
function Kb(a, c) {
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
      e = d[0], Kb(d[1], c) ? b++ : a.delete(e);
    }
  }
  return b;
}
;const Mb = {memory:{resolution:1}, performance:{resolution:3, fastupdate:!0, context:{depth:1, resolution:1}}, match:{tokenize:"full"}, score:{resolution:9, context:{depth:2, resolution:3}}};
T.prototype.add = function(a, c, b, e) {
  if (c && (a || a === 0)) {
    if (!e && !b && this.reg.has(a)) {
      return this.update(a, c);
    }
    e = this.depth;
    c = this.encoder.encode(c, !e);
    const l = c.length;
    if (l) {
      const m = I(), p = I(), u = this.resolution;
      for (let r = 0; r < l; r++) {
        let t = c[this.rtl ? l - 1 - r : r];
        var d = t.length;
        if (d && (e || !p[t])) {
          var f = this.score ? this.score(c, t, r, null, 0) : Nb(u, l, r), g = "";
          switch(this.tokenize) {
            case "tolerant":
              Z(this, p, t, f, a, b);
              if (d > 2) {
                for (let n = 1, q, x, v, A; n < d - 1; n++) {
                  q = t.charAt(n), x = t.charAt(n + 1), v = t.substring(0, n) + x, A = t.substring(n + 2), g = v + q + A, Z(this, p, g, f, a, b), g = v + A, Z(this, p, g, f, a, b);
                }
                Z(this, p, t.substring(0, t.length - 1), f, a, b);
              }
              break;
            case "full":
              if (d > 2) {
                for (let n = 0, q; n < d; n++) {
                  for (f = d; f > n; f--) {
                    g = t.substring(n, f);
                    q = this.rtl ? d - 1 - n : n;
                    var k = this.score ? this.score(c, t, r, g, q) : Nb(u, l, r, d, q);
                    Z(this, p, g, k, a, b);
                  }
                }
                break;
              }
            case "bidirectional":
            case "reverse":
              if (d > 1) {
                for (k = d - 1; k > 0; k--) {
                  g = t[this.rtl ? d - 1 - k : k] + g;
                  var h = this.score ? this.score(c, t, r, g, k) : Nb(u, l, r, d, k);
                  Z(this, p, g, h, a, b);
                }
                g = "";
              }
            case "forward":
              if (d > 1) {
                for (k = 0; k < d; k++) {
                  g += t[this.rtl ? d - 1 - k : k], Z(this, p, g, f, a, b);
                }
                break;
              }
            default:
              if (Z(this, p, t, f, a, b), e && l > 1 && r < l - 1) {
                for (d = this.resolution_ctx, g = t, f = Math.min(e + 1, this.rtl ? r + 1 : l - r), k = 1; k < f; k++) {
                  t = c[this.rtl ? l - 1 - r - k : r + k];
                  h = this.bidirectional && t > g;
                  const n = this.score ? this.score(c, g, r, t, k - 1) : Nb(d + (l / 2 > d ? 0 : 1), l, r, f - 1, k - 1);
                  Z(this, m, h ? g : t, n, a, b, h ? t : g);
                }
              }
          }
        }
      }
      this.fastupdate || this.reg.add(a);
    }
  }
  this.db && (this.commit_task.push(b ? {ins:a} : {del:a}), this.M && Lb(this));
  return this;
};
function Z(a, c, b, e, d, f, g) {
  let k, h;
  if (!(k = c[b]) || g && !k[g]) {
    g ? (c = k || (c[b] = I()), c[g] = 1, h = a.ctx, (k = h.get(g)) ? h = k : h.set(g, h = a.keystore ? new P(a.keystore) : new Map())) : (h = a.map, c[b] = 1);
    (k = h.get(b)) ? h = k : h.set(b, h = k = []);
    if (f) {
      for (let l = 0, m; l < k.length; l++) {
        if ((m = k[l]) && m.includes(d)) {
          if (l <= e) {
            return;
          }
          m.splice(m.indexOf(d), 1);
          a.fastupdate && (c = a.reg.get(d)) && c.splice(c.indexOf(m), 1);
          break;
        }
      }
    }
    h = h[e] || (h[e] = []);
    h.push(d);
    if (h.length === 2 ** 31 - 1) {
      c = new ya(h);
      if (a.fastupdate) {
        for (let l of a.reg.values()) {
          l.includes(h) && (l[l.indexOf(h)] = c);
        }
      }
      k[e] = h = c;
    }
    a.fastupdate && ((e = a.reg.get(d)) ? e.push(h) : a.reg.set(d, [h]));
  }
}
function Nb(a, c, b, e, d) {
  return b && a > 1 ? c + (e || 0) <= a ? b + (d || 0) : (a - 1) / (c + (e || 0)) * (b + (d || 0)) + 1 | 0 : 0;
}
;T.prototype.search = function(a, c, b) {
  b || (c || typeof a !== "object" ? typeof c === "object" && (b = c, c = 0) : (b = a, a = ""));
  if (b && b.cache) {
    return b.cache = !1, a = this.searchCache(a, c, b), b.cache = !0, a;
  }
  let e = [], d, f, g, k = 0, h, l, m, p, u;
  b && (a = b.query || a, c = b.limit || c, k = b.offset || 0, f = b.context, g = b.suggest, u = (h = b.resolve) && b.enrich, m = b.boost, p = b.resolution, l = this.db && b.tag);
  typeof h === "undefined" && (h = this.resolve);
  f = this.depth && f !== !1;
  let r = this.encoder.encode(a, !f);
  d = r.length;
  c = c || (h ? 100 : 0);
  if (d === 1) {
    return Ob.call(this, r[0], "", c, k, h, u, l);
  }
  if (d === 2 && f && !g) {
    return Ob.call(this, r[1], r[0], c, k, h, u, l);
  }
  let t = I(), n = 0, q;
  f && (q = r[0], n = 1);
  p || p === 0 || (p = q ? this.resolution_ctx : this.resolution);
  if (this.db) {
    if (this.db.search && (b = this.db.search(this, r, c, k, g, h, u, l), b !== !1)) {
      return b;
    }
    const x = this;
    return async function() {
      for (let v, A; n < d; n++) {
        if ((A = r[n]) && !t[A]) {
          t[A] = 1;
          v = await Pb(x, A, q, 0, 0, !1, !1);
          if (v = Qb(v, e, g, p)) {
            e = v;
            break;
          }
          q && (g && v && e.length || (q = A));
        }
        g && q && n === d - 1 && !e.length && (p = x.resolution, q = "", n = -1, t = I());
      }
      return Rb(e, p, c, k, g, m, h);
    }();
  }
  for (let x, v; n < d; n++) {
    if ((v = r[n]) && !t[v]) {
      t[v] = 1;
      x = Pb(this, v, q, 0, 0, !1, !1);
      if (x = Qb(x, e, g, p)) {
        e = x;
        break;
      }
      q && (g && x && e.length || (q = v));
    }
    g && q && n === d - 1 && !e.length && (p = this.resolution, q = "", n = -1, t = I());
  }
  return Rb(e, p, c, k, g, m, h);
};
function Rb(a, c, b, e, d, f, g) {
  let k = a.length, h = a;
  if (k > 1) {
    h = $a(a, c, b, e, d, f, g);
  } else if (k === 1) {
    return g ? Qa.call(null, a[0], b, e) : new X(a[0], this);
  }
  return g ? h : new X(h, this);
}
function Ob(a, c, b, e, d, f, g) {
  a = Pb(this, a, c, b, e, d, f, g);
  return this.db ? a.then(function(k) {
    return d ? k || [] : new X(k, this);
  }) : a && a.length ? d ? Qa.call(this, a, b, e) : new X(a, this) : d ? [] : new X([], this);
}
function Qb(a, c, b, e) {
  let d = [];
  if (a && a.length) {
    if (a.length <= e) {
      c.push(a);
      return;
    }
    for (let f = 0, g; f < e; f++) {
      if (g = a[f]) {
        d[f] = g;
      }
    }
    if (d.length) {
      c.push(d);
      return;
    }
  }
  if (!b) {
    return d;
  }
}
function Pb(a, c, b, e, d, f, g, k) {
  let h;
  b && (h = a.bidirectional && c > b) && (h = b, b = c, c = h);
  if (a.db) {
    return a.db.get(c, b, e, d, f, g, k);
  }
  a = b ? (a = a.ctx.get(b)) && a.get(c) : a.map.get(c);
  return a;
}
;function T(a, c) {
  if (!this || this.constructor !== T) {
    return new T(a);
  }
  if (a) {
    var b = N(a) ? a : a.preset;
    b && (Mb[b] || console.warn("Preset not found: " + b), a = Object.assign({}, Mb[b], a));
  } else {
    a = {};
  }
  b = a.context;
  const e = b === !0 ? {depth:1} : b || {}, d = N(a.encoder) ? wa[a.encoder] : a.encode || a.encoder || {};
  this.encoder = d.encode ? d : typeof d === "object" ? new ka(d) : {encode:d};
  this._encoderOpt = a.encoder || a.encode || null;
  this.resolution = a.resolution || 9;
  this.tokenize = b = (b = a.tokenize) && b !== "default" && b !== "exact" && b || "strict";
  this.depth = b === "strict" && e.depth || 0;
  this.bidirectional = e.bidirectional !== !1;
  this.fastupdate = !!a.fastupdate;
  this.score = a.score || null;
  e && e.depth && this.tokenize !== "strict" && console.warn('Context-Search could not applied, because it is just supported when using the tokenizer "strict".');
  (b = a.keystore || 0) && (this.keystore = b);
  this.map = b ? new P(b) : new Map();
  this.ctx = b ? new P(b) : new Map();
  this.reg = c || (this.fastupdate ? b ? new P(b) : new Map() : b ? new R(b) : new Set());
  this.resolution_ctx = e.resolution || 3;
  this.rtl = d.rtl || a.rtl || !1;
  this.cache = (b = a.cache || null) && new na(b);
  this.resolve = a.resolve !== !1;
  if (b = a.db) {
    this.db = this.mount(b);
  }
  this.M = a.commit !== !1;
  this.commit_task = [];
  this.commit_timer = null;
  this.priority = a.priority || 4;
}
w = T.prototype;
w.mount = function(a) {
  this.commit_timer && (clearTimeout(this.commit_timer), this.commit_timer = null);
  return a.mount(this);
};
w.commit = function() {
  this.commit_timer && (clearTimeout(this.commit_timer), this.commit_timer = null);
  return this.db.commit(this);
};
w.destroy = function() {
  this.commit_timer && (clearTimeout(this.commit_timer), this.commit_timer = null);
  return this.db.destroy();
};
function Lb(a) {
  a.commit_timer || (a.commit_timer = setTimeout(function() {
    a.commit_timer = null;
    a.db.commit(a);
  }, 1));
}
w.clear = function() {
  this.map.clear();
  this.ctx.clear();
  this.reg.clear();
  this.cache && this.cache.clear();
  return this.db ? (this.commit_timer && clearTimeout(this.commit_timer), this.commit_timer = null, this.commit_task = [], this.db.clear()) : this;
};
w.append = function(a, c) {
  return this.add(a, c, !0);
};
w.contain = function(a) {
  return this.db ? this.db.has(a) : this.reg.has(a);
};
w.update = function(a, c) {
  const b = this, e = this.remove(a);
  return e && e.then ? e.then(() => b.add(a, c)) : this.add(a, c);
};
w.cleanup = function() {
  if (!this.fastupdate) {
    return console.info('Cleanup the index isn\'t required when not using "fastupdate".'), this;
  }
  Kb(this.map);
  this.depth && Kb(this.ctx);
  return this;
};
w.searchCache = ma;
w.export = Eb;
w.import = Fb;
w.exportIndexBulk = async function(a = !1) {
  const c = new Map();
  await Eb.call(this, (e, d) => {
    c.set(e, d);
    return null;
  }, null, 0, 0, !0);
  const b = JSON.stringify([...c]);
  return a ? Ib(b) : b;
};
w.importIndexBulk = async function(a, c = !1) {
  if (c) {
    if (typeof a === "string" || !a) {
      throw new TypeError("Compressed import expects a Uint8Array source.");
    }
    a = await Jb(a);
  } else {
    if (a === null) {
      throw new TypeError("Import source must not be null.");
    }
    a = typeof a === "string" ? a : (new TextDecoder()).decode(a);
  }
  a = JSON.parse(a);
  return Fb.call(this, a);
};
w.serialize = function(a = !0, c = !1) {
  let b = "", e = "", d = "";
  if (this.reg.size) {
    let g;
    for (var f of this.reg.keys()) {
      g || (g = typeof f), b += (b ? "," : "") + (g === "string" ? '"' + Y(f) + '"' : f);
    }
    b = "index.reg=new Set([" + b + "]);";
    e = Gb(this.map, g);
    e = "index.map=new Map([" + e + "]);";
    for (const k of this.ctx.entries()) {
      f = k[0];
      let h = Gb(k[1], g);
      h = "new Map([" + h + "])";
      h = '["' + Y(f) + '",' + h + "]";
      d += (d ? "," : "") + h;
    }
    d = "index.ctx=new Map([" + d + "]);";
  }
  return c ? (c = "const {Index,Charset}=FlexSearch;const index=new Index(" + zb(this) + ");" + b + e + d + "return index;", a ? "function inject(FlexSearch){" + c + "}" : c) : a ? "function inject(index){" + b + e + d + "}" : b + e + d;
};
Fa(T.prototype);
const Sb = typeof window !== "undefined" && (window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB), Tb = ["map", "ctx", "tag", "reg", "cfg"], Ub = I();
function Vb(a, c = {}) {
  if (!this || this.constructor !== Vb) {
    return new Vb(a, c);
  }
  typeof a === "object" && (c = a, a = a.name);
  a || console.info("Default storage space was used, because a name was not passed.");
  this.id = "flexsearch" + (a ? ":" + a.toLowerCase().replace(/[^a-z0-9_\-]/g, "") : "");
  this.field = c.field ? c.field.toLowerCase().replace(/[^a-z0-9_\-]/g, "") : "";
  this.type = c.type;
  this.fastupdate = this.support_tag_search = !1;
  this.db = null;
  this.h = {};
}
w = Vb.prototype;
w.mount = function(a) {
  if (a.index) {
    return a.mount(this);
  }
  a.db = this;
  return this.open();
};
w.open = function() {
  if (this.db) {
    return this.db;
  }
  let a = this;
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
  Ub[a.id] || (Ub[a.id] = []);
  Ub[a.id].push(a.field);
  const c = Sb.open(a.id, 1);
  c.onupgradeneeded = function() {
    const b = a.db = this.result;
    for (let e = 0, d; e < Tb.length; e++) {
      d = Tb[e];
      for (let f = 0, g; f < Ub[a.id].length; f++) {
        g = Ub[a.id][f], b.objectStoreNames.contains(d + (d !== "reg" ? g ? ":" + g : "" : "")) || b.createObjectStore(d + (d !== "reg" ? g ? ":" + g : "" : ""));
      }
    }
  };
  return a.db = Wb(c, function(b) {
    a.db = b;
    a.db.onversionchange = function() {
      a.close();
    };
  });
};
w.close = function() {
  this.db && this.db.close();
  this.db = null;
};
w.destroy = function() {
  const a = Sb.deleteDatabase(this.id);
  return Wb(a);
};
w.clear = function() {
  const a = [];
  for (let b = 0, e; b < Tb.length; b++) {
    e = Tb[b];
    for (let d = 0, f; d < Ub[this.id].length; d++) {
      f = Ub[this.id][d], a.push(e + (e !== "reg" ? f ? ":" + f : "" : ""));
    }
  }
  const c = this.db.transaction(a, "readwrite");
  for (let b = 0; b < a.length; b++) {
    c.objectStore(a[b]).clear();
  }
  return Wb(c);
};
w.get = function(a, c, b = 0, e = 0, d = !0, f = !1) {
  a = this.db.transaction((c ? "ctx" : "map") + (this.field ? ":" + this.field : ""), "readonly").objectStore((c ? "ctx" : "map") + (this.field ? ":" + this.field : "")).get(c ? c + ":" + a : a);
  const g = this;
  return Wb(a).then(function(k) {
    let h = [];
    if (!k || !k.length) {
      return h;
    }
    if (d) {
      if (!b && !e && k.length === 1) {
        return k[0];
      }
      for (let l = 0, m; l < k.length; l++) {
        if ((m = k[l]) && m.length) {
          if (e >= m.length) {
            e -= m.length;
            continue;
          }
          const p = b ? e + Math.min(m.length - e, b) : m.length;
          for (let u = e; u < p; u++) {
            h.push(m[u]);
          }
          e = 0;
          if (h.length === b) {
            break;
          }
        }
      }
      return f ? g.enrich(h) : h;
    }
    return k;
  });
};
w.tag = function(a, c = 0, b = 0, e = !1) {
  a = this.db.transaction("tag" + (this.field ? ":" + this.field : ""), "readonly").objectStore("tag" + (this.field ? ":" + this.field : "")).get(a);
  const d = this;
  return Wb(a).then(function(f) {
    if (!f || !f.length || b >= f.length) {
      return [];
    }
    if (!c && !b) {
      return f;
    }
    f = f.slice(b, b + c);
    return e ? d.enrich(f) : f;
  });
};
w.enrich = function(a) {
  typeof a !== "object" && (a = [a]);
  const c = this.db.transaction("reg", "readonly").objectStore("reg"), b = [];
  for (let e = 0; e < a.length; e++) {
    b[e] = Wb(c.get(a[e]));
  }
  return Promise.all(b).then(function(e) {
    for (let d = 0; d < e.length; d++) {
      e[d] = {id:a[d], doc:e[d] ? JSON.parse(e[d]) : null};
    }
    return e;
  });
};
w.has = function(a) {
  a = this.db.transaction("reg", "readonly").objectStore("reg").getKey(a);
  return Wb(a).then(function(c) {
    return !!c;
  });
};
w.search = null;
w.info = function() {
};
w.transaction = function(a, c, b) {
  a += a !== "reg" ? this.field ? ":" + this.field : "" : "";
  let e = this.h[a + ":" + c];
  if (e) {
    return b.call(this, e);
  }
  let d = this.db.transaction(a, c);
  this.h[a + ":" + c] = e = d.objectStore(a);
  const f = b.call(this, e);
  this.h[a + ":" + c] = null;
  return Wb(d).finally(function() {
    return f;
  });
};
w.commit = async function(a) {
  let c = a.commit_task, b = [];
  a.commit_task = [];
  for (let e = 0, d; e < c.length; e++) {
    d = c[e], d.del && b.push(d.del);
  }
  b.length && await this.remove(b);
  a.reg.size && (await this.transaction("map", "readwrite", function(e) {
    for (const d of a.map) {
      const f = d[0], g = d[1];
      g.length && (e.get(f).onsuccess = function() {
        let k = this.result;
        var h;
        if (k && k.length) {
          const l = Math.max(k.length, g.length);
          for (let m = 0, p, u; m < l; m++) {
            if ((u = g[m]) && u.length) {
              if ((p = k[m]) && p.length) {
                for (h = 0; h < u.length; h++) {
                  p.push(u[h]);
                }
              } else {
                k[m] = u;
              }
              h = 1;
            }
          }
        } else {
          k = g, h = 1;
        }
        h && e.put(k, f);
      });
    }
  }), await this.transaction("ctx", "readwrite", function(e) {
    for (const d of a.ctx) {
      const f = d[0], g = d[1];
      for (const k of g) {
        const h = k[0], l = k[1];
        l.length && (e.get(f + ":" + h).onsuccess = function() {
          let m = this.result;
          var p;
          if (m && m.length) {
            const u = Math.max(m.length, l.length);
            for (let r = 0, t, n; r < u; r++) {
              if ((n = l[r]) && n.length) {
                if ((t = m[r]) && t.length) {
                  for (p = 0; p < n.length; p++) {
                    t.push(n[p]);
                  }
                } else {
                  m[r] = n;
                }
                p = 1;
              }
            }
          } else {
            m = l, p = 1;
          }
          p && e.put(m, f + ":" + h);
        });
      }
    }
  }), a.store ? await this.transaction("reg", "readwrite", function(e) {
    for (const d of a.store) {
      const f = d[0], g = d[1];
      e.put(typeof g === "object" ? JSON.stringify(g) : 1, f);
    }
  }) : a.bypass || await this.transaction("reg", "readwrite", function(e) {
    for (const d of a.reg.keys()) {
      e.put(1, d);
    }
  }), a.tag && await this.transaction("tag", "readwrite", function(e) {
    for (const d of a.tag) {
      const f = d[0], g = d[1];
      g.length && (e.get(f).onsuccess = function() {
        let k = this.result;
        k = k && k.length ? k.concat(g) : g;
        e.put(k, f);
      });
    }
  }), a.map.clear(), a.ctx.clear(), a.tag && a.tag.clear(), a.store && a.store.clear(), a.document || a.reg.clear());
};
function Xb(a, c, b) {
  const e = a.value;
  let d, f = 0;
  for (let g = 0, k; g < e.length; g++) {
    if (k = b ? e : e[g]) {
      for (let h = 0, l, m; h < c.length; h++) {
        if (m = c[h], l = k.indexOf(m), l >= 0) {
          if (d = 1, k.length > 1) {
            k.splice(l, 1);
          } else {
            e[g] = [];
            break;
          }
        }
      }
      f += k.length;
    }
    if (b) {
      break;
    }
  }
  f ? d && a.update(e) : a.delete();
  a.continue();
}
w.remove = function(a) {
  typeof a !== "object" && (a = [a]);
  return Promise.all([this.transaction("map", "readwrite", function(c) {
    c.openCursor().onsuccess = function() {
      const b = this.result;
      b && Xb(b, a);
    };
  }), this.transaction("ctx", "readwrite", function(c) {
    c.openCursor().onsuccess = function() {
      const b = this.result;
      b && Xb(b, a);
    };
  }), this.transaction("tag", "readwrite", function(c) {
    c.openCursor().onsuccess = function() {
      const b = this.result;
      b && Xb(b, a, !0);
    };
  }), this.transaction("reg", "readwrite", function(c) {
    for (let b = 0; b < a.length; b++) {
      c.delete(a[b]);
    }
  })]);
};
function Wb(a, c) {
  return new Promise((b, e) => {
    a.onsuccess = a.oncomplete = function() {
      c && c(this.result);
      c = null;
      b(this.result);
    };
    a.onerror = a.onblocked = e;
    a = null;
  });
}
;const Yb = {Index:T, Charset:wa, Encoder:ka, Document:Na, Worker:La, Resolver:X, IndexedDB:Vb, compress:Ib, decompress:Jb, Language:{}}, Zb = typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : self;
let $b;
($b = Zb.define) && $b.amd ? $b([], function() {
  return Yb;
}) : typeof Zb.exports === "object" ? Zb.exports = Yb : Zb.FlexSearch = Yb;
}(this||self));
