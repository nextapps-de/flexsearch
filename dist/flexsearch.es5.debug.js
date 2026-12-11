/**!
 * FlexSearch.js v0.8.215 (ES5/Debug)
 * Author and Copyright: Thomas Wilkerling
 * Licence: Apache-2.0
 * Hosted by Nextapps GmbH
 * https://github.com/nextapps-de/flexsearch
 */
(function _f(self){'use strict';if(typeof module!=='undefined')self=module;else if(typeof process !== 'undefined' && typeof process.env !== 'undefined')self=process;self._factory=_f;
var v;
function aa(a) {
  var b = 0;
  return function() {
    return b < a.length ? {done:!1, value:a[b++]} : {done:!0};
  };
}
function y(a) {
  var b = typeof Symbol != "undefined" && Symbol.iterator && a[Symbol.iterator];
  if (b) {
    return b.call(a);
  }
  if (typeof a.length == "number") {
    return {next:aa(a)};
  }
  throw Error(String(a) + " is not an iterable or ArrayLike");
}
function ba(a) {
  if (!(a instanceof Array)) {
    a = y(a);
    for (var b, c = []; !(b = a.next()).done;) {
      c.push(b.value);
    }
    a = c;
  }
  return a;
}
var ca = typeof Object.defineProperties == "function" ? Object.defineProperty : function(a, b, c) {
  if (a == Array.prototype || a == Object.prototype) {
    return a;
  }
  a[b] = c.value;
  return a;
};
function ea(a) {
  a = ["object" == typeof globalThis && globalThis, a, "object" == typeof window && window, "object" == typeof self && self, "object" == typeof global && global];
  for (var b = 0; b < a.length; ++b) {
    var c = a[b];
    if (c && c.Math == Math) {
      return c;
    }
  }
  throw Error("Cannot find global object");
}
var fa = ea(this);
function H(a, b) {
  if (b) {
    a: {
      var c = fa;
      a = a.split(".");
      for (var d = 0; d < a.length - 1; d++) {
        var e = a[d];
        if (!(e in c)) {
          break a;
        }
        c = c[e];
      }
      a = a[a.length - 1];
      d = c[a];
      b = b(d);
      b != d && b != null && ca(c, a, {configurable:!0, writable:!0, value:b});
    }
  }
}
var ha;
if (typeof Object.setPrototypeOf == "function") {
  ha = Object.setPrototypeOf;
} else {
  var ia;
  a: {
    var ja = {a:!0}, ka = {};
    try {
      ka.__proto__ = ja;
      ia = ka.a;
      break a;
    } catch (a) {
    }
    ia = !1;
  }
  ha = ia ? function(a, b) {
    a.__proto__ = b;
    if (a.__proto__ !== b) {
      throw new TypeError(a + " is not extensible");
    }
    return a;
  } : null;
}
var la = ha;
function ma() {
  this.H = !1;
  this.B = null;
  this.A = void 0;
  this.h = 1;
  this.J = this.D = 0;
  this.C = null;
}
function na(a) {
  if (a.H) {
    throw new TypeError("Generator is already running");
  }
  a.H = !0;
}
ma.prototype.I = function(a) {
  this.A = a;
};
function oa(a, b) {
  a.C = {aa:b, ja:!0};
  a.h = a.D || a.J;
}
ma.prototype.return = function(a) {
  this.C = {return:a};
  this.h = this.J;
};
function J(a, b, c) {
  a.h = c;
  return {value:b};
}
function pa(a) {
  a.D = 0;
  var b = a.C.aa;
  a.C = null;
  return b;
}
function qa(a) {
  this.h = new ma();
  this.A = a;
}
function ra(a, b) {
  na(a.h);
  var c = a.h.B;
  if (c) {
    return ta(a, "return" in c ? c["return"] : function(d) {
      return {value:d, done:!0};
    }, b, a.h.return);
  }
  a.h.return(b);
  return ua(a);
}
function ta(a, b, c, d) {
  try {
    var e = b.call(a.h.B, c);
    if (!(e instanceof Object)) {
      throw new TypeError("Iterator result " + e + " is not an object");
    }
    if (!e.done) {
      return a.h.H = !1, e;
    }
    var f = e.value;
  } catch (g) {
    return a.h.B = null, oa(a.h, g), ua(a);
  }
  a.h.B = null;
  d.call(a.h, f);
  return ua(a);
}
function ua(a) {
  for (; a.h.h;) {
    try {
      var b = a.A(a.h);
      if (b) {
        return a.h.H = !1, {value:b.value, done:!1};
      }
    } catch (c) {
      a.h.A = void 0, oa(a.h, c);
    }
  }
  a.h.H = !1;
  if (a.h.C) {
    b = a.h.C;
    a.h.C = null;
    if (b.ja) {
      throw b.aa;
    }
    return {value:b.return, done:!0};
  }
  return {value:void 0, done:!0};
}
function va(a) {
  this.next = function(b) {
    na(a.h);
    a.h.B ? b = ta(a, a.h.B.next, b, a.h.I) : (a.h.I(b), b = ua(a));
    return b;
  };
  this.throw = function(b) {
    na(a.h);
    a.h.B ? b = ta(a, a.h.B["throw"], b, a.h.I) : (oa(a.h, b), b = ua(a));
    return b;
  };
  this.return = function(b) {
    return ra(a, b);
  };
  this[Symbol.iterator] = function() {
    return this;
  };
}
function wa(a, b) {
  b = new va(new qa(b));
  la && a.prototype && la(b, a.prototype);
  return b;
}
function xa(a) {
  function b(d) {
    return a.next(d);
  }
  function c(d) {
    return a.throw(d);
  }
  return new Promise(function(d, e) {
    function f(g) {
      g.done ? d(g.value) : Promise.resolve(g.value).then(b, c).then(f, e);
    }
    f(a.next());
  });
}
function ya(a) {
  return xa(new va(new qa(a)));
}
H("Symbol", function(a) {
  function b(f) {
    if (this instanceof b) {
      throw new TypeError("Symbol is not a constructor");
    }
    return new c(d + (f || "") + "_" + e++, f);
  }
  function c(f, g) {
    this.h = f;
    ca(this, "description", {configurable:!0, writable:!0, value:g});
  }
  if (a) {
    return a;
  }
  c.prototype.toString = function() {
    return this.h;
  };
  var d = "jscomp_symbol_" + (Math.random() * 1E9 >>> 0) + "_", e = 0;
  return b;
});
H("Symbol.iterator", function(a) {
  if (a) {
    return a;
  }
  a = Symbol("Symbol.iterator");
  for (var b = "Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "), c = 0; c < b.length; c++) {
    var d = fa[b[c]];
    typeof d === "function" && typeof d.prototype[a] != "function" && ca(d.prototype, a, {configurable:!0, writable:!0, value:function() {
      return za(aa(this));
    }});
  }
  return a;
});
function za(a) {
  a = {next:a};
  a[Symbol.iterator] = function() {
    return this;
  };
  return a;
}
H("Promise", function(a) {
  function b(g) {
    this.A = 0;
    this.B = void 0;
    this.h = [];
    this.J = !1;
    var h = this.C();
    try {
      g(h.resolve, h.reject);
    } catch (k) {
      h.reject(k);
    }
  }
  function c() {
    this.h = null;
  }
  function d(g) {
    return g instanceof b ? g : new b(function(h) {
      h(g);
    });
  }
  if (a) {
    return a;
  }
  c.prototype.A = function(g) {
    if (this.h == null) {
      this.h = [];
      var h = this;
      this.B(function() {
        h.D();
      });
    }
    this.h.push(g);
  };
  var e = fa.setTimeout;
  c.prototype.B = function(g) {
    e(g, 0);
  };
  c.prototype.D = function() {
    for (; this.h && this.h.length;) {
      var g = this.h;
      this.h = [];
      for (var h = 0; h < g.length; ++h) {
        var k = g[h];
        g[h] = null;
        try {
          k();
        } catch (l) {
          this.C(l);
        }
      }
    }
    this.h = null;
  };
  c.prototype.C = function(g) {
    this.B(function() {
      throw g;
    });
  };
  b.prototype.C = function() {
    function g(l) {
      return function(m) {
        k || (k = !0, l.call(h, m));
      };
    }
    var h = this, k = !1;
    return {resolve:g(this.ea), reject:g(this.D)};
  };
  b.prototype.ea = function(g) {
    if (g === this) {
      this.D(new TypeError("A Promise cannot resolve to itself"));
    } else {
      if (g instanceof b) {
        this.ga(g);
      } else {
        a: {
          switch(typeof g) {
            case "object":
              var h = g != null;
              break a;
            case "function":
              h = !0;
              break a;
            default:
              h = !1;
          }
        }
        h ? this.da(g) : this.I(g);
      }
    }
  };
  b.prototype.da = function(g) {
    var h = void 0;
    try {
      h = g.then;
    } catch (k) {
      this.D(k);
      return;
    }
    typeof h == "function" ? this.ha(h, g) : this.I(g);
  };
  b.prototype.D = function(g) {
    this.L(2, g);
  };
  b.prototype.I = function(g) {
    this.L(1, g);
  };
  b.prototype.L = function(g, h) {
    if (this.A != 0) {
      throw Error("Cannot settle(" + g + ", " + h + "): Promise already settled in state" + this.A);
    }
    this.A = g;
    this.B = h;
    this.A === 2 && this.fa();
    this.P();
  };
  b.prototype.fa = function() {
    var g = this;
    e(function() {
      if (g.ca()) {
        var h = fa.console;
        typeof h !== "undefined" && h.error(g.B);
      }
    }, 1);
  };
  b.prototype.ca = function() {
    if (this.J) {
      return !1;
    }
    var g = fa.CustomEvent, h = fa.Event, k = fa.dispatchEvent;
    if (typeof k === "undefined") {
      return !0;
    }
    typeof g === "function" ? g = new g("unhandledrejection", {cancelable:!0}) : typeof h === "function" ? g = new h("unhandledrejection", {cancelable:!0}) : (g = fa.document.createEvent("CustomEvent"), g.initCustomEvent("unhandledrejection", !1, !0, g));
    g.promise = this;
    g.reason = this.B;
    return k(g);
  };
  b.prototype.P = function() {
    if (this.h != null) {
      for (var g = 0; g < this.h.length; ++g) {
        f.A(this.h[g]);
      }
      this.h = null;
    }
  };
  var f = new c();
  b.prototype.ga = function(g) {
    var h = this.C();
    g.R(h.resolve, h.reject);
  };
  b.prototype.ha = function(g, h) {
    var k = this.C();
    try {
      g.call(h, k.resolve, k.reject);
    } catch (l) {
      k.reject(l);
    }
  };
  b.prototype.then = function(g, h) {
    function k(n, q) {
      return typeof n == "function" ? function(t) {
        try {
          l(n(t));
        } catch (u) {
          m(u);
        }
      } : q;
    }
    var l, m, p = new b(function(n, q) {
      l = n;
      m = q;
    });
    this.R(k(g, l), k(h, m));
    return p;
  };
  b.prototype.catch = function(g) {
    return this.then(void 0, g);
  };
  b.prototype.R = function(g, h) {
    function k() {
      switch(l.A) {
        case 1:
          g(l.B);
          break;
        case 2:
          h(l.B);
          break;
        default:
          throw Error("Unexpected state: " + l.A);
      }
    }
    var l = this;
    this.h == null ? f.A(k) : this.h.push(k);
    this.J = !0;
  };
  b.resolve = d;
  b.reject = function(g) {
    return new b(function(h, k) {
      k(g);
    });
  };
  b.race = function(g) {
    return new b(function(h, k) {
      for (var l = y(g), m = l.next(); !m.done; m = l.next()) {
        d(m.value).R(h, k);
      }
    });
  };
  b.all = function(g) {
    var h = y(g), k = h.next();
    return k.done ? d([]) : new b(function(l, m) {
      function p(t) {
        return function(u) {
          n[t] = u;
          q--;
          q == 0 && l(n);
        };
      }
      var n = [], q = 0;
      do {
        n.push(void 0), q++, d(k.value).R(p(n.length - 1), m), k = h.next();
      } while (!k.done);
    });
  };
  return b;
});
function Aa(a, b) {
  a instanceof String && (a += "");
  var c = 0, d = !1, e = {next:function() {
    if (!d && c < a.length) {
      var f = c++;
      return {value:b(f, a[f]), done:!1};
    }
    d = !0;
    return {done:!0, value:void 0};
  }};
  e[Symbol.iterator] = function() {
    return e;
  };
  return e;
}
H("Array.prototype.values", function(a) {
  return a ? a : function() {
    return Aa(this, function(b, c) {
      return c;
    });
  };
});
H("Array.prototype.keys", function(a) {
  return a ? a : function() {
    return Aa(this, function(b) {
      return b;
    });
  };
});
function Ba(a, b) {
  return Object.prototype.hasOwnProperty.call(a, b);
}
H("WeakMap", function(a) {
  function b(k) {
    this.h = (h += Math.random() + 1).toString();
    if (k) {
      k = y(k);
      for (var l; !(l = k.next()).done;) {
        l = l.value, this.set(l[0], l[1]);
      }
    }
  }
  function c() {
  }
  function d(k) {
    var l = typeof k;
    return l === "object" && k !== null || l === "function";
  }
  function e(k) {
    if (!Ba(k, g)) {
      var l = new c();
      ca(k, g, {value:l});
    }
  }
  function f(k) {
    var l = Object[k];
    l && (Object[k] = function(m) {
      if (m instanceof c) {
        return m;
      }
      Object.isExtensible(m) && e(m);
      return l(m);
    });
  }
  if (function() {
    if (!a || !Object.seal) {
      return !1;
    }
    try {
      var k = Object.seal({}), l = Object.seal({}), m = new a([[k, 2], [l, 3]]);
      if (m.get(k) != 2 || m.get(l) != 3) {
        return !1;
      }
      m.delete(k);
      m.set(l, 4);
      return !m.has(k) && m.get(l) == 4;
    } catch (p) {
      return !1;
    }
  }()) {
    return a;
  }
  var g = "$jscomp_hidden_" + Math.random();
  f("freeze");
  f("preventExtensions");
  f("seal");
  var h = 0;
  b.prototype.set = function(k, l) {
    if (!d(k)) {
      throw Error("Invalid WeakMap key");
    }
    e(k);
    if (!Ba(k, g)) {
      throw Error("WeakMap key fail: " + k);
    }
    k[g][this.h] = l;
    return this;
  };
  b.prototype.get = function(k) {
    return d(k) && Ba(k, g) ? k[g][this.h] : void 0;
  };
  b.prototype.has = function(k) {
    return d(k) && Ba(k, g) && Ba(k[g], this.h);
  };
  b.prototype.delete = function(k) {
    return d(k) && Ba(k, g) && Ba(k[g], this.h) ? delete k[g][this.h] : !1;
  };
  return b;
});
H("Map", function(a) {
  function b() {
    var h = {};
    return h.K = h.next = h.head = h;
  }
  function c(h, k) {
    var l = h[1];
    return za(function() {
      if (l) {
        for (; l.head != h[1];) {
          l = l.K;
        }
        for (; l.next != l.head;) {
          return l = l.next, {done:!1, value:k(l)};
        }
        l = null;
      }
      return {done:!0, value:void 0};
    });
  }
  function d(h, k) {
    var l = k && typeof k;
    l == "object" || l == "function" ? f.has(k) ? l = f.get(k) : (l = "" + ++g, f.set(k, l)) : l = "p_" + k;
    var m = h[0][l];
    if (m && Ba(h[0], l)) {
      for (h = 0; h < m.length; h++) {
        var p = m[h];
        if (k !== k && p.key !== p.key || k === p.key) {
          return {id:l, list:m, index:h, G:p};
        }
      }
    }
    return {id:l, list:m, index:-1, G:void 0};
  }
  function e(h) {
    this[0] = {};
    this[1] = b();
    this.size = 0;
    if (h) {
      h = y(h);
      for (var k; !(k = h.next()).done;) {
        k = k.value, this.set(k[0], k[1]);
      }
    }
  }
  if (function() {
    if (!a || typeof a != "function" || !a.prototype.entries || typeof Object.seal != "function") {
      return !1;
    }
    try {
      var h = Object.seal({x:4}), k = new a(y([[h, "s"]]));
      if (k.get(h) != "s" || k.size != 1 || k.get({x:4}) || k.set({x:4}, "t") != k || k.size != 2) {
        return !1;
      }
      var l = k.entries(), m = l.next();
      if (m.done || m.value[0] != h || m.value[1] != "s") {
        return !1;
      }
      m = l.next();
      return m.done || m.value[0].x != 4 || m.value[1] != "t" || !l.next().done ? !1 : !0;
    } catch (p) {
      return !1;
    }
  }()) {
    return a;
  }
  var f = new WeakMap();
  e.prototype.set = function(h, k) {
    h = h === 0 ? 0 : h;
    var l = d(this, h);
    l.list || (l.list = this[0][l.id] = []);
    l.G ? l.G.value = k : (l.G = {next:this[1], K:this[1].K, head:this[1], key:h, value:k}, l.list.push(l.G), this[1].K.next = l.G, this[1].K = l.G, this.size++);
    return this;
  };
  e.prototype.delete = function(h) {
    h = d(this, h);
    return h.G && h.list ? (h.list.splice(h.index, 1), h.list.length || delete this[0][h.id], h.G.K.next = h.G.next, h.G.next.K = h.G.K, h.G.head = null, this.size--, !0) : !1;
  };
  e.prototype.clear = function() {
    this[0] = {};
    this[1] = this[1].K = b();
    this.size = 0;
  };
  e.prototype.has = function(h) {
    return !!d(this, h).G;
  };
  e.prototype.get = function(h) {
    return (h = d(this, h).G) && h.value;
  };
  e.prototype.entries = function() {
    return c(this, function(h) {
      return [h.key, h.value];
    });
  };
  e.prototype.keys = function() {
    return c(this, function(h) {
      return h.key;
    });
  };
  e.prototype.values = function() {
    return c(this, function(h) {
      return h.value;
    });
  };
  e.prototype.forEach = function(h, k) {
    for (var l = this.entries(), m; !(m = l.next()).done;) {
      m = m.value, h.call(k, m[1], m[0], this);
    }
  };
  e.prototype[Symbol.iterator] = e.prototype.entries;
  var g = 0;
  return e;
});
H("Set", function(a) {
  function b(c) {
    this.h = new Map();
    if (c) {
      c = y(c);
      for (var d; !(d = c.next()).done;) {
        this.add(d.value);
      }
    }
    this.size = this.h.size;
  }
  if (function() {
    if (!a || typeof a != "function" || !a.prototype.entries || typeof Object.seal != "function") {
      return !1;
    }
    try {
      var c = Object.seal({x:4}), d = new a(y([c]));
      if (!d.has(c) || d.size != 1 || d.add(c) != d || d.size != 1 || d.add({x:4}) != d || d.size != 2) {
        return !1;
      }
      var e = d.entries(), f = e.next();
      if (f.done || f.value[0] != c || f.value[1] != c) {
        return !1;
      }
      f = e.next();
      return f.done || f.value[0] == c || f.value[0].x != 4 || f.value[1] != f.value[0] ? !1 : e.next().done;
    } catch (g) {
      return !1;
    }
  }()) {
    return a;
  }
  b.prototype.add = function(c) {
    c = c === 0 ? 0 : c;
    this.h.set(c, c);
    this.size = this.h.size;
    return this;
  };
  b.prototype.delete = function(c) {
    c = this.h.delete(c);
    this.size = this.h.size;
    return c;
  };
  b.prototype.clear = function() {
    this.h.clear();
    this.size = 0;
  };
  b.prototype.has = function(c) {
    return this.h.has(c);
  };
  b.prototype.entries = function() {
    return this.h.entries();
  };
  b.prototype.values = function() {
    return this.h.values();
  };
  b.prototype.keys = b.prototype.values;
  b.prototype[Symbol.iterator] = b.prototype.values;
  b.prototype.forEach = function(c, d) {
    var e = this;
    this.h.forEach(function(f) {
      return c.call(d, f, f, e);
    });
  };
  return b;
});
H("Object.is", function(a) {
  return a ? a : function(b, c) {
    return b === c ? b !== 0 || 1 / b === 1 / c : b !== b && c !== c;
  };
});
H("Array.prototype.includes", function(a) {
  return a ? a : function(b, c) {
    var d = this;
    d instanceof String && (d = String(d));
    var e = d.length;
    c = c || 0;
    for (c < 0 && (c = Math.max(c + e, 0)); c < e; c++) {
      var f = d[c];
      if (f === b || Object.is(f, b)) {
        return !0;
      }
    }
    return !1;
  };
});
H("String.prototype.includes", function(a) {
  return a ? a : function(b, c) {
    if (this == null) {
      throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");
    }
    if (b instanceof RegExp) {
      throw new TypeError("First argument to String.prototype.includes must not be a regular expression");
    }
    return this.indexOf(b, c || 0) !== -1;
  };
});
H("Array.prototype.entries", function(a) {
  return a ? a : function() {
    return Aa(this, function(b, c) {
      return [b, c];
    });
  };
});
var Ca = typeof Object.assign == "function" ? Object.assign : function(a, b) {
  for (var c = 1; c < arguments.length; c++) {
    var d = arguments[c];
    if (d) {
      for (var e in d) {
        Ba(d, e) && (a[e] = d[e]);
      }
    }
  }
  return a;
};
H("Object.assign", function(a) {
  return a || Ca;
});
H("Array.prototype.flat", function(a) {
  return a ? a : function(b) {
    b = b === void 0 ? 1 : b;
    var c = [];
    Array.prototype.forEach.call(this, function(d) {
      Array.isArray(d) && b > 0 ? (d = Array.prototype.flat.call(d, b - 1), c.push.apply(c, d)) : c.push(d);
    });
    return c;
  };
});
H("Promise.prototype.finally", function(a) {
  return a ? a : function(b) {
    return this.then(function(c) {
      return Promise.resolve(b()).then(function() {
        return c;
      });
    }, function(c) {
      return Promise.resolve(b()).then(function() {
        throw c;
      });
    });
  };
});
function M(a, b, c) {
  var d = typeof c, e = typeof a;
  if (d !== "undefined") {
    if (e !== "undefined") {
      if (c) {
        if (e === "function" && d === e) {
          return function(f) {
            return a(c(f));
          };
        }
        b = a.constructor;
        if (b === c.constructor) {
          if (b === Array) {
            return c.concat(a);
          }
          if (b === Map) {
            b = new Map(c);
            d = y(a);
            for (e = d.next(); !e.done; e = d.next()) {
              e = e.value, b.set(e[0], e[1]);
            }
            return b;
          }
          if (b === Set) {
            b = new Set(c);
            d = y(a.values());
            for (e = d.next(); !e.done; e = d.next()) {
              b.add(e.value);
            }
            return b;
          }
        }
      }
      return a;
    }
    return c;
  }
  return e === "undefined" ? b : a;
}
function Da(a, b) {
  return typeof a === "undefined" ? b : a;
}
function R() {
  return Object.create(null);
}
function T(a) {
  return typeof a === "string";
}
function Ea(a) {
  return typeof a === "object";
}
function Fa(a, b) {
  if (T(b)) {
    a = a[b];
  } else {
    for (var c = 0; a && c < b.length; c++) {
      a = a[b[c]];
    }
  }
  return a;
}
;var Ga = /[^\p{L}\p{N}]+/u, Ha = /(\d{3})/g, Ia = /(\D)(\d{3})/g, Ja = /(\d{3})(\D)/g, Ka = /[\u0300-\u036f]/g;
function La(a) {
  a = a === void 0 ? {} : a;
  if (!this || this.constructor !== La) {
    return new (Function.prototype.bind.apply(La, [null].concat(ba(arguments))))();
  }
  if (arguments.length) {
    for (var b = 0; b < arguments.length; b++) {
      this.assign(arguments[b]);
    }
  } else {
    this.assign(a);
  }
}
v = La.prototype;
v.assign = function(a) {
  this.normalize = M(a.normalize, !0, this.normalize);
  var b = a.include, c = b || a.exclude || a.split;
  if (c || c === "") {
    if (typeof c === "object" && c.constructor !== RegExp) {
      var d = "";
      var e = !b;
      b || (d += "\\p{Z}");
      c.letter && (d += "\\p{L}");
      c.number && (d += "\\p{N}", e = !!b);
      c.symbol && (d += "\\p{S}");
      c.punctuation && (d += "\\p{P}");
      c.control && (d += "\\p{C}");
      if (c = c.char) {
        d += typeof c === "object" ? c.join("") : c;
      }
      try {
        this.split = new RegExp("[" + (b ? "^" : "") + d + "]+", "u");
      } catch (f) {
        console.error("Your split configuration:", c, "is not supported on this platform. It falls back to using simple whitespace splitter instead: /s+/."), this.split = /\s+/;
      }
    } else {
      this.split = c, e = c === !1 || "a1a".split(c).length < 2;
    }
    this.numeric = M(a.numeric, e);
  } else {
    try {
      this.split = M(this.split, Ga);
    } catch (f) {
      console.warn("This platform does not support unicode regex. It falls back to using simple whitespace splitter instead: /s+/."), this.split = /\s+/;
    }
    this.numeric = M(a.numeric, M(this.numeric, !0));
  }
  this.prepare = M(a.prepare, null, this.prepare);
  this.finalize = M(a.finalize, null, this.finalize);
  c = a.filter;
  this.filter = typeof c === "function" ? c : M(c && new Set(c), null, this.filter);
  this.dedupe = M(a.dedupe, !0, this.dedupe);
  this.matcher = M((c = a.matcher) && new Map(c), null, this.matcher);
  this.mapper = M((c = a.mapper) && new Map(c), null, this.mapper);
  this.stemmer = M((c = a.stemmer) && new Map(c), null, this.stemmer);
  this.replacer = M(a.replacer, null, this.replacer);
  this.minlength = M(a.minlength, 1, this.minlength);
  this.maxlength = M(a.maxlength, 1024, this.maxlength);
  this.rtl = M(a.rtl, !1, this.rtl);
  if (this.cache = c = M(a.cache, !0, this.cache)) {
    this.D = null, this.P = typeof c === "number" ? c : 2e5, this.B = new Map(), this.C = new Map(), this.I = this.H = 128;
  }
  this.h = "";
  this.J = null;
  this.A = "";
  this.L = null;
  if (this.matcher) {
    for (a = y(this.matcher.keys()), b = a.next(); !b.done; b = a.next()) {
      this.h += (this.h ? "|" : "") + b.value;
    }
  }
  if (this.stemmer) {
    for (a = y(this.stemmer.keys()), b = a.next(); !b.done; b = a.next()) {
      this.A += (this.A ? "|" : "") + b.value;
    }
  }
  return this;
};
v.addStemmer = function(a, b) {
  this.stemmer || (this.stemmer = new Map());
  this.stemmer.set(a, b);
  this.A += (this.A ? "|" : "") + a;
  this.L = null;
  this.cache && Ma(this);
  return this;
};
v.addFilter = function(a) {
  typeof a === "function" ? this.filter = a : (this.filter || (this.filter = new Set()), this.filter.add(a));
  this.cache && Ma(this);
  return this;
};
v.addMapper = function(a, b) {
  if (typeof a === "object") {
    return this.addReplacer(a, b);
  }
  if (a.length > 1) {
    return this.addMatcher(a, b);
  }
  this.mapper || (this.mapper = new Map());
  this.mapper.set(a, b);
  this.cache && Ma(this);
  return this;
};
v.addMatcher = function(a, b) {
  if (typeof a === "object") {
    return this.addReplacer(a, b);
  }
  if (a.length < 2 && (this.dedupe || this.mapper)) {
    return this.addMapper(a, b);
  }
  this.matcher || (this.matcher = new Map());
  this.matcher.set(a, b);
  this.h += (this.h ? "|" : "") + a;
  this.J = null;
  this.cache && Ma(this);
  return this;
};
v.addReplacer = function(a, b) {
  if (typeof a === "string") {
    return this.addMatcher(a, b);
  }
  this.replacer || (this.replacer = []);
  this.replacer.push(a, b);
  this.cache && Ma(this);
  return this;
};
v.encode = function(a, b) {
  var c = this;
  if (this.cache && a.length <= this.H) {
    if (this.D) {
      if (this.B.has(a)) {
        return this.B.get(a);
      }
    } else {
      this.D = setTimeout(Ma, 50, this);
    }
  }
  this.normalize && (typeof this.normalize === "function" ? a = this.normalize(a) : a = Ka ? a.normalize("NFKD").replace(Ka, "").toLowerCase() : a.toLowerCase());
  this.prepare && (a = this.prepare(a));
  this.numeric && a.length > 3 && (a = a.replace(Ia, "$1 $2").replace(Ja, "$1 $2").replace(Ha, "$1 "));
  for (var d = !(this.dedupe || this.mapper || this.filter || this.matcher || this.stemmer || this.replacer), e = [], f = R(), g, h, k = this.split || this.split === "" ? a.split(this.split) : [a], l = 0, m = void 0, p = void 0; l < k.length; l++) {
    if ((m = p = k[l]) && !(m.length < this.minlength || m.length > this.maxlength)) {
      if (b) {
        if (f[m]) {
          continue;
        }
        f[m] = 1;
      } else {
        if (g === m) {
          continue;
        }
        g = m;
      }
      if (d) {
        e.push(m);
      } else {
        if (!this.filter || (typeof this.filter === "function" ? this.filter(m) : !this.filter.has(m))) {
          if (this.cache && m.length <= this.I) {
            if (this.D) {
              var n = this.C.get(m);
              if (n || n === "") {
                n && e.push(n);
                continue;
              }
            } else {
              this.D = setTimeout(Ma, 50, this);
            }
          }
          if (this.stemmer) {
            for (this.L || (this.L = new RegExp("(?!^)(" + this.A + ")$")), n = void 0; n !== m && m.length > 2;) {
              n = m, m = m.replace(this.L, function(B) {
                return c.stemmer.get(B);
              });
            }
          }
          if (m && (this.mapper || this.dedupe && m.length > 1)) {
            n = "";
            for (var q = 0, t = "", u = void 0, w = void 0; q < m.length; q++) {
              u = m.charAt(q), u === t && this.dedupe || ((w = this.mapper && this.mapper.get(u)) || w === "" ? w === t && this.dedupe || !(t = w) || (n += w) : n += t = u);
            }
            m = n;
          }
          this.matcher && m.length > 1 && (this.J || (this.J = new RegExp("(" + this.h + ")", "g")), m = m.replace(this.J, function(B) {
            return c.matcher.get(B);
          }));
          if (m && this.replacer) {
            for (n = 0; m && n < this.replacer.length; n += 2) {
              m = m.replace(this.replacer[n], this.replacer[n + 1]);
            }
          }
          this.cache && p.length <= this.I && (this.C.set(p, m), this.C.size > this.P && (this.C.clear(), this.I = this.I / 1.1 | 0));
          if (m) {
            if (m !== p) {
              if (b) {
                if (f[m]) {
                  continue;
                }
                f[m] = 1;
              } else {
                if (h === m) {
                  continue;
                }
                h = m;
              }
            }
            e.push(m);
          }
        }
      }
    }
  }
  this.finalize && (e = this.finalize(e) || e);
  this.cache && a.length <= this.H && (this.B.set(a, e), this.B.size > this.P && (this.B.clear(), this.H = this.H / 1.1 | 0));
  return e;
};
function Ma(a) {
  a.D = null;
  a.B.clear();
  a.C.clear();
}
;function Na(a, b, c) {
  c || (b || typeof a !== "object" ? typeof b === "object" && (c = b, b = 0) : c = a);
  c && (a = c.query || a, b = c.limit || b);
  var d = "" + (b || 0);
  if (c) {
    var e = c;
    d += (e.offset || 0) + !!e.context + !!e.suggest + (e.resolve !== !1) + (e.resolution || this.resolution) + (e.boost || 0);
  }
  a = ("" + a).toLowerCase();
  this.cache || (this.cache = new Oa());
  e = this.cache.get(a + d);
  if (!e) {
    var f = c && c.cache;
    f && (c.cache = !1);
    e = this.search(a, b, c);
    f && (c.cache = f);
    this.cache.set(a + d, e);
  }
  return e;
}
function Oa(a) {
  this.limit = a && a !== !0 ? a : 1000;
  this.cache = new Map();
  this.h = "";
}
Oa.prototype.set = function(a, b) {
  this.cache.set(this.h = a, b);
  this.cache.size > this.limit && this.cache.delete(this.cache.keys().next().value);
};
Oa.prototype.get = function(a) {
  var b = this.cache.get(a);
  b && this.h !== a && (this.cache.delete(a), this.cache.set(this.h = a, b));
  return b;
};
Oa.prototype.remove = function(a) {
  for (var b = y(this.cache), c = b.next(); !c.done; c = b.next()) {
    c = c.value;
    var d = c[0];
    c[1].includes(a) && this.cache.delete(d);
  }
};
Oa.prototype.clear = function() {
  this.cache.clear();
  this.h = "";
};
var Pa = {normalize:!1, numeric:!1, dedupe:!1};
var Qa = {};
var Ra = new Map([["b", "p"], ["v", "f"], ["w", "f"], ["z", "s"], ["x", "s"], ["d", "t"], ["n", "m"], ["c", "k"], ["g", "k"], ["j", "k"], ["q", "k"], ["i", "e"], ["y", "e"], ["u", "o"]]);
var Sa = new Map([["ae", "a"], ["oe", "o"], ["sh", "s"], ["kh", "k"], ["th", "t"], ["ph", "f"], ["pf", "f"]]), Ta = [/([^aeo])h(.)/g, "$1$2", /([aeo])h([^aeo]|$)/g, "$1$2", /(.)\1+/g, "$1"];
var Ua = {a:"", e:"", i:"", o:"", u:"", y:"", b:1, f:1, p:1, v:1, c:2, g:2, j:2, k:2, q:2, s:2, x:2, z:2, "\u00df":2, d:3, t:3, l:4, m:5, n:5, r:6};
var Va = {Exact:Pa, Default:Qa, Normalize:Qa, LatinBalance:{mapper:Ra}, LatinAdvanced:{mapper:Ra, matcher:Sa, replacer:Ta}, LatinExtra:{mapper:Ra, replacer:Ta.concat([/(?!^)[aeo]/g, ""]), matcher:Sa}, LatinSoundex:{dedupe:!1, include:{letter:!0}, finalize:function(a) {
  for (var b = 0; b < a.length; b++) {
    for (var c = a[b], d = c.charAt(0), e = Ua[d], f = 1, g; f < c.length && (g = c.charAt(f), g === "h" || g === "w" || !(g = Ua[g]) || g === e || (d += g, e = g, d.length !== 4)); f++) {
    }
    a[b] = d;
  }
}}, CJK:{split:""}, LatinExact:Pa, LatinDefault:Qa, LatinSimple:Qa};
function Wa(a, b, c, d) {
  for (var e = [], f = 0, g; f < a.index.length; f++) {
    if (g = a.index[f], b >= g.length) {
      b -= g.length;
    } else {
      b = g[d ? "splice" : "slice"](b, c);
      if (g = b.length) {
        if (e = e.length ? e.concat(b) : b, c -= g, d && (a.length -= g), !c) {
          break;
        }
      }
      b = 0;
    }
  }
  return e;
}
function Xa(a) {
  if (!this || this.constructor !== Xa) {
    return new Xa(a);
  }
  this.index = a ? [a] : [];
  this.length = a ? a.length : 0;
  var b = this;
  return new Proxy([], {get:function(c, d) {
    if (d === "length") {
      return b.length;
    }
    if (d === "push") {
      return function(e) {
        b.index[b.index.length - 1].push(e);
        b.length++;
      };
    }
    if (d === "pop") {
      return function() {
        if (b.length) {
          return b.length--, b.index[b.index.length - 1].pop();
        }
      };
    }
    if (d === "indexOf") {
      return function(e) {
        for (var f = 0, g = 0, h, k; g < b.index.length; g++) {
          h = b.index[g];
          k = h.indexOf(e);
          if (k >= 0) {
            return f + k;
          }
          f += h.length;
        }
        return -1;
      };
    }
    if (d === "includes") {
      return function(e) {
        for (var f = 0; f < b.index.length; f++) {
          if (b.index[f].includes(e)) {
            return !0;
          }
        }
        return !1;
      };
    }
    if (d === "slice") {
      return function(e, f) {
        return Wa(b, e || 0, f || b.length, !1);
      };
    }
    if (d === "splice") {
      return function(e, f) {
        return Wa(b, e || 0, f || b.length, !0);
      };
    }
    if (d === "constructor") {
      return Array;
    }
    if (typeof d !== "symbol") {
      return (c = b.index[d / 2147483648 | 0]) && c[d];
    }
  }, set:function(c, d, e) {
    c = d / 2147483648 | 0;
    (b.index[c] || (b.index[c] = []))[d] = e;
    b.length++;
    return !0;
  }});
}
Xa.prototype.clear = function() {
  this.index.length = 0;
};
Xa.prototype.push = function() {
};
function W(a) {
  a = a === void 0 ? 8 : a;
  if (!this || this.constructor !== W) {
    return new W(a);
  }
  this.index = R();
  this.h = [];
  this.size = 0;
  a > 32 ? (this.A = Ya, this.B = BigInt(a)) : (this.A = Za, this.B = a);
}
W.prototype.get = function(a) {
  var b = this.A(a);
  return (b = this.index[b]) && b.get(a);
};
W.prototype.set = function(a, b) {
  var c = this.A(a), d = this.index[c];
  d ? (c = d.size, d.set(a, b), (c -= d.size) && this.size++) : (this.index[c] = d = new Map([[a, b]]), this.h.push(d), this.size++);
};
function $a(a) {
  a = a === void 0 ? 8 : a;
  if (!this || this.constructor !== $a) {
    return new $a(a);
  }
  this.index = R();
  this.h = [];
  this.size = 0;
  a > 32 ? (this.A = Ya, this.B = BigInt(a)) : (this.A = Za, this.B = a);
}
$a.prototype.add = function(a) {
  var b = this.A(a), c = this.index[b];
  c ? (b = c.size, c.add(a), (b -= c.size) && this.size++) : (this.index[b] = c = new Set([a]), this.h.push(c), this.size++);
};
v = W.prototype;
v.has = $a.prototype.has = function(a) {
  var b = this.A(a);
  return (b = this.index[b]) && b.has(a);
};
v.delete = $a.prototype.delete = function(a) {
  var b = this.A(a);
  (b = this.index[b]) && b.delete(a) && this.size--;
};
v.clear = $a.prototype.clear = function() {
  this.index = R();
  this.h = [];
  this.size = 0;
};
v.values = $a.prototype.values = function ab() {
  var b, c = this, d, e, f;
  return wa(ab, function(g) {
    switch(g.h) {
      case 1:
        b = 0;
      case 2:
        if (!(b < c.h.length)) {
          g.h = 0;
          break;
        }
        d = y(c.h[b].values());
        e = d.next();
      case 5:
        if (e.done) {
          b++;
          g.h = 2;
          break;
        }
        f = e.value;
        return J(g, f, 6);
      case 6:
        e = d.next(), g.h = 5;
    }
  });
};
v.keys = $a.prototype.keys = function bb() {
  var b, c = this, d, e, f;
  return wa(bb, function(g) {
    switch(g.h) {
      case 1:
        b = 0;
      case 2:
        if (!(b < c.h.length)) {
          g.h = 0;
          break;
        }
        d = y(c.h[b].keys());
        e = d.next();
      case 5:
        if (e.done) {
          b++;
          g.h = 2;
          break;
        }
        f = e.value;
        return J(g, f, 6);
      case 6:
        e = d.next(), g.h = 5;
    }
  });
};
v.entries = $a.prototype.entries = function cb() {
  var b, c = this, d, e, f;
  return wa(cb, function(g) {
    switch(g.h) {
      case 1:
        b = 0;
      case 2:
        if (!(b < c.h.length)) {
          g.h = 0;
          break;
        }
        d = y(c.h[b].entries());
        e = d.next();
      case 5:
        if (e.done) {
          b++;
          g.h = 2;
          break;
        }
        f = e.value;
        return J(g, f, 6);
      case 6:
        e = d.next(), g.h = 5;
    }
  });
};
function Za(a) {
  var b = Math.pow(2, this.B) - 1;
  if (typeof a == "number") {
    return a & b;
  }
  for (var c = 0, d = this.B + 1, e = 0; e < a.length; e++) {
    c = (c * d ^ a.charCodeAt(e)) & b;
  }
  return this.B === 32 ? c + 2147483648 : c;
}
function Ya() {
  throw Error("The keystore is limited to 32 for EcmaScript5");
}
;var db, eb;
function fb(a) {
  var b, c, d, e, f, g;
  return ya(function(h) {
    switch(h.h) {
      case 1:
        a = a.data;
        b = a.task;
        c = a.id;
        d = a.args;
        switch(b) {
          case "init":
            eb = a.options || {};
            (e = a.factory) ? (Function("return " + e)()(self), db = new self.FlexSearch.Index(eb), delete self.FlexSearch) : db = new gb(eb);
            postMessage({id:c});
            break;
          default:
            h.h = 2;
            return;
        }h.h = 0;
        break;
      case 2:
        if (b === "export") {
          if (!eb.export || typeof eb.export !== "function") {
            throw Error('Either no extern configuration provided for the Worker-Index or no method was defined on the config property "export".');
          }
          d[1] ? (d[0] = eb.export, d[2] = 0, d[3] = 1) : d = null;
        }
        if (b === "import") {
          if (!eb.import || typeof eb.import !== "function") {
            throw Error('Either no extern configuration provided for the Worker-Index or no method was defined on the config property "import".');
          }
          if (!d[0]) {
            h.h = 5;
            break;
          }
          return J(h, eb.import.call(db, d[0]), 11);
        }
        f = d && db[b].apply(db, d);
        if (!f || !f.then) {
          h.h = 6;
          break;
        }
        return J(h, f, 7);
      case 7:
        f = h.A;
      case 6:
        if (!f || !f.await) {
          h.h = 8;
          break;
        }
        return J(h, f.await, 9);
      case 9:
        f = h.A;
      case 8:
        b === "search" && f.result && (f = f.result);
        h.h = 5;
        break;
      case 11:
        g = h.A, db.import(d[0], g);
      case 5:
        postMessage(b === "search" ? {id:c, msg:f} : {id:c}), h.h = 0;
    }
  });
}
;function hb(a) {
  ib.call(a, "add");
  ib.call(a, "append");
  ib.call(a, "search");
  ib.call(a, "update");
  ib.call(a, "remove");
  ib.call(a, "searchCache");
}
var jb, kb, lb;
function mb() {
  jb = lb = 0;
}
function ib(a) {
  this[a + "Async"] = function() {
    var b = arguments, c = b[b.length - 1];
    if (typeof c === "function") {
      var d = c;
      delete b[b.length - 1];
    }
    jb ? lb || (lb = Date.now() - kb >= this.priority * this.priority * 3) : (jb = setTimeout(mb, 0), kb = Date.now());
    if (lb) {
      var e = this;
      return new Promise(function(g) {
        setTimeout(function() {
          g(e[a + "Async"].apply(e, b));
        }, 0);
      });
    }
    var f = this[a].apply(this, b);
    c = f.then ? f : new Promise(function(g) {
      return g(f);
    });
    d && c.then(d);
    return c;
  };
}
;var nb = 0;
function ob(a, b) {
  function c(h) {
    function k(l) {
      l = l.data || l;
      var m = l.id, p = m && f.h[m];
      p && (p(l.msg), delete f.h[m]);
    }
    this.worker = h;
    this.h = R();
    if (this.worker) {
      e ? this.worker.on("message", k) : this.worker.onmessage = k;
      if (a.config) {
        return new Promise(function(l) {
          nb > 1e9 && (nb = 0);
          f.h[++nb] = function() {
            l(f);
          };
          f.worker.postMessage({id:nb, task:"init", factory:d, options:a});
        });
      }
      this.priority = a.priority || 4;
      this.encoder = b || null;
      this.worker.postMessage({task:"init", factory:d, options:a});
      return this;
    }
    console.warn("Worker is not available on this platform. Please report on Github: https://github.com/nextapps-de/flexsearch/issues");
  }
  a = a === void 0 ? {} : a;
  if (!this || this.constructor !== ob) {
    return new ob(a);
  }
  var d = typeof self !== "undefined" ? self._factory : typeof window !== "undefined" ? window._factory : null;
  d && (d = d.toString());
  var e = typeof window === "undefined", f = this, g = pb(d, e, a.worker);
  return g.then ? g.then(function(h) {
    return c.call(f, h);
  }) : c.call(this, g);
}
qb("add");
qb("append");
qb("search");
qb("update");
qb("remove");
qb("clear");
qb("export");
qb("import");
ob.prototype.searchCache = Na;
hb(ob.prototype);
function qb(a) {
  ob.prototype[a] = function() {
    var b = this, c = [].slice.call(arguments), d = c[c.length - 1];
    if (typeof d === "function") {
      var e = d;
      c.pop();
    }
    d = new Promise(function(f) {
      a === "export" && typeof c[0] === "function" && (c[0] = null);
      nb > 1e9 && (nb = 0);
      b.h[++nb] = f;
      b.worker.postMessage({task:a, id:nb, args:c});
    });
    return e ? (d.then(e), this) : d;
  };
}
function pb(a, b, c) {
  return b ? typeof module !== "undefined" ? new(require("worker_threads")["Worker"])(__dirname+"/node/node.js") : import("worker_threads").then(function(worker){return new worker["Worker"]((1,eval)("import.meta.dirname")+"/node/node.mjs")}) : a ? new window.Worker(URL.createObjectURL(new Blob(["onmessage=" + fb.toString()], {type:"text/javascript"}))) : new window.Worker(typeof c === "string" ? c : (0,eval)("import.meta.url").replace("/worker.js", "/worker/worker.js").replace("flexsearch.bundle.module.min.js", 
  "module/worker/worker.js").replace("flexsearch.bundle.module.min.mjs", "module/worker/worker.js"), {type:"module"});
}
;rb.prototype.add = function(a, b, c) {
  Ea(a) && (b = a, a = Fa(b, this.key));
  if (b && (a || a === 0)) {
    if (!c && this.reg.has(a)) {
      return this.update(a, b);
    }
    for (var d = 0, e; d < this.field.length; d++) {
      e = this.tree[d];
      var f = this.index.get(this.field[d]);
      if (typeof e === "function") {
        (e = e(b)) && f.add(a, e, c, !0);
      } else {
        var g = e.M;
        if (!g || g(b)) {
          e.constructor === String ? e = ["" + e] : T(e) && (e = [e]), sb(b, e, this.A, 0, f, a, e[0], c);
        }
      }
    }
    if (this.tag) {
      for (d = 0; d < this.tagtree.length; d++) {
        g = this.tagtree[d];
        var h = this.tagfield[d];
        f = this.tag.get(h);
        e = R();
        if (typeof g === "function") {
          if (g = g(b), !g) {
            continue;
          }
        } else {
          var k = g.M;
          if (k && !k(b)) {
            continue;
          }
          g.constructor === String && (g = "" + g);
          g = Fa(b, g);
        }
        if (f && g) {
          for (T(g) && (g = [g]), h = 0, k = void 0; h < g.length; h++) {
            var l = g[h];
            if (!e[l]) {
              e[l] = 1;
              var m;
              (m = f.get(l)) ? k = m : f.set(l, k = []);
              if (!c || !k.includes(a)) {
                if (k.length === 2147483647) {
                  m = new Xa(k);
                  if (this.fastupdate) {
                    for (var p = y(this.reg.values()), n = p.next(); !n.done; n = p.next()) {
                      n = n.value, n.includes(k) && (n[n.indexOf(k)] = m);
                    }
                  }
                  f.set(l, k = m);
                }
                k.push(a);
                this.fastupdate && ((l = this.reg.get(a)) ? l.push(k) : this.reg.set(a, [k]));
              }
            }
          }
        } else {
          f || console.warn("Tag '" + h + "' was not found");
        }
      }
    }
    if (this.store && (!c || !this.store.has(a))) {
      if (this.h) {
        var q = R();
        for (c = 0; c < this.h.length; c++) {
          if (d = this.h[c], f = d.M, !f || f(b)) {
            f = void 0;
            if (typeof d === "function") {
              f = d(b);
              if (!f) {
                continue;
              }
              d = [d.ia];
            } else if (T(d) || d.constructor === String) {
              q[d] = b[d];
              continue;
            }
            tb(b, q, d, 0, d[0], f);
          }
        }
      }
      this.store.set(a, q || b);
    }
    this.worker && (this.fastupdate || this.reg.add(a));
  }
  return this;
};
function tb(a, b, c, d, e, f) {
  a = a[e];
  if (d === c.length - 1) {
    b[e] = f || a;
  } else if (a) {
    if (a.constructor === Array) {
      for (b = b[e] = Array(a.length), e = 0; e < a.length; e++) {
        tb(a, b, c, d, e);
      }
    } else {
      b = b[e] || (b[e] = R()), e = c[++d], tb(a, b, c, d, e);
    }
  }
}
function sb(a, b, c, d, e, f, g, h) {
  if (a = a[g]) {
    if (d === b.length - 1) {
      if (a.constructor === Array) {
        if (c[d]) {
          for (b = 0; b < a.length; b++) {
            e.add(f, a[b], !0, !0);
          }
          return;
        }
        a = a.join(" ");
      }
      e.add(f, a, h, !0);
    } else {
      if (a.constructor === Array) {
        for (g = 0; g < a.length; g++) {
          sb(a, b, c, d, e, f, g, h);
        }
      } else {
        g = b[++d], sb(a, b, c, d, e, f, g, h);
      }
    }
  }
}
;function ub(a, b, c, d) {
  if (!a.length) {
    return a;
  }
  if (a.length === 1) {
    return a = a[0], a = c || a.length > b ? a.slice(c, c + b) : a, d ? vb.call(this, a) : a;
  }
  for (var e = [], f = 0, g = void 0, h = void 0; f < a.length; f++) {
    if ((g = a[f]) && (h = g.length)) {
      if (c) {
        if (c >= h) {
          c -= h;
          continue;
        }
        g = g.slice(c, c + b);
        h = g.length;
        c = 0;
      }
      h > b && (g = g.slice(0, b), h = b);
      if (!e.length && h >= b) {
        return d ? vb.call(this, g) : g;
      }
      e.push(g);
      b -= h;
      if (!b) {
        break;
      }
    }
  }
  e = e.length > 1 ? [].concat.apply([], e) : e[0];
  return d ? vb.call(this, e) : e;
}
;function wb(a, b, c, d) {
  var e = d[0];
  if (e[0] && e[0].query) {
    return a[b].apply(a, e);
  }
  if (!(b !== "and" && b !== "not" || a.result.length || a.await || e.suggest)) {
    return d.length > 1 && (e = d[d.length - 1]), (d = e.resolve) ? a.await || a.result : a;
  }
  var f = [], g = 0, h = 0, k;
  b = {};
  for (e = 0; e < d.length; b = {U:void 0, T:void 0, Y:void 0, ba:void 0}, e++) {
    var l = d[e];
    if (l) {
      var m = void 0;
      if (l.constructor === Y) {
        m = l.await || l.result;
      } else if (l.then || l.constructor === Array) {
        m = l;
      } else {
        g = l.limit || 0;
        h = l.offset || 0;
        var p = l.suggest;
        var n = l.resolve;
        var q = ((k = l.highlight || a.highlight) || l.enrich) && n;
        m = l.queue;
        b.Y = l.async || m;
        var t = l.index, u = l.query;
        t ? a.index || (a.index = t) : t = a.index;
        if (u || l.tag) {
          if (!t) {
            throw Error("Resolver can't apply because the corresponding Index was never specified");
          }
          var w = l.field || l.pluck;
          if (w) {
            !u || a.query && !k || (a.query = u, a.field = w, a.highlight = k);
            if (!t.index) {
              throw Error("Resolver can't apply because the corresponding Document Index was not specified");
            }
            t = t.index.get(w);
            if (!t) {
              throw Error("Resolver can't apply because the specified Document Field '" + w + "' was not found");
            }
          }
          if (m && (B || a.await)) {
            var B = 1;
            b.U = void 0;
            b.ba = a.F.length;
            b.T = new Promise(function(C) {
              return function(D) {
                C.U = D;
              };
            }(b));
            (function(C) {
              return function(D, r) {
                C.T.H = function() {
                  r.index = null;
                  r.resolve = !1;
                  r.enrich = !1;
                  var x = C.Y ? D.searchAsync(r) : D.search(r);
                  if (x.then) {
                    return x.then(function(E) {
                      a.F[C.ba] = E = E.result || E;
                      (0,C.U)(E);
                      return E;
                    });
                  }
                  x = x.result || x;
                  (0,C.U)(x);
                  return x;
                };
              };
            })(b)(t, Object.assign({}, l));
            a.F.push(b.T);
            f[e] = b.T;
            continue;
          } else {
            l.resolve = !1, l.enrich = !1, l.index = null, m = b.Y ? t.searchAsync(l) : t.search(l), l.resolve = n, l.enrich = q, l.index = t;
          }
        } else if (l.and) {
          m = xb(l, "and", t);
        } else if (l.or) {
          m = xb(l, "or", t);
        } else if (l.not) {
          m = xb(l, "not", t);
        } else if (l.xor) {
          m = xb(l, "xor", t);
        } else {
          continue;
        }
      }
      m.await ? (B = 1, m = m.await) : m.then ? (B = 1, m = m.then(function(C) {
        return C.result || C;
      })) : m = m.result || m;
      f[e] = m;
    }
  }
  B && !a.await && (a.await = new Promise(function(C) {
    a.return = C;
  }));
  if (B) {
    var z = Promise.all(f).then(function(C) {
      for (var D = 0; D < a.F.length; D++) {
        if (a.F[D] === z) {
          a.F[D] = function() {
            return c.call(a, C, g, h, q, n, p, k);
          };
          break;
        }
      }
      yb(a);
    });
    a.F.push(z);
  } else if (a.await) {
    a.F.push(function() {
      return c.call(a, f, g, h, q, n, p, k);
    });
  } else {
    return c.call(a, f, g, h, q, n, p, k);
  }
  return n ? a.await || a.result : a;
}
function xb(a, b, c) {
  a = a[b];
  var d = a[0] || a;
  d.index || (d.index = c);
  c = new Y(d);
  a.length > 1 && (c = c[b].apply(c, a.slice(1)));
  return c;
}
;Y.prototype.or = function() {
  return wb(this, "or", zb, arguments);
};
function zb(a, b, c, d, e, f, g) {
  a.length && (this.result.length && a.push(this.result), a.length < 2 ? this.result = a[0] : (this.result = Ab(a, b, c, !1, this.h), c = 0));
  e && (this.await = null);
  return e ? this.resolve(b, c, d, g) : this;
}
;Y.prototype.and = function() {
  return wb(this, "and", Bb, arguments);
};
function Bb(a, b, c, d, e, f, g) {
  if (!f && !this.result.length) {
    return e ? this.result : this;
  }
  if (a.length) {
    if (this.result.length && a.unshift(this.result), a.length < 2) {
      this.result = a[0];
    } else {
      for (var h = 0, k = 0, l = void 0, m = void 0; k < a.length; k++) {
        if ((l = a[k]) && (m = l.length)) {
          h < m && (h = m);
        } else if (!f) {
          h = 0;
          break;
        }
      }
      if (h) {
        this.result = Cb(a, h, b, c, f, this.h, e);
        var p = !0;
      } else {
        this.result = [];
      }
    }
  } else {
    f || (this.result = a);
  }
  e && (this.await = null);
  return e ? this.resolve(b, c, d, g, p) : this;
}
;Y.prototype.xor = function() {
  return wb(this, "xor", Db, arguments);
};
function Db(a, b, c, d, e, f, g) {
  if (a.length) {
    if (this.result.length && a.unshift(this.result), a.length < 2) {
      this.result = a[0];
    } else {
      a: {
        f = c;
        var h = this.h;
        for (var k = [], l = R(), m = 0, p = 0, n; p < a.length; p++) {
          if (n = a[p]) {
            m < n.length && (m = n.length);
            for (var q = 0, t; q < n.length; q++) {
              if (t = n[q]) {
                for (var u = 0, w; u < t.length; u++) {
                  w = t[u], l[w] = l[w] ? 2 : 1;
                }
              }
            }
          }
        }
        for (n = p = 0; p < m; p++) {
          for (q = 0; q < a.length; q++) {
            if (t = a[q]) {
              if (t = t[p]) {
                for (u = 0; u < t.length; u++) {
                  if (w = t[u], l[w] === 1) {
                    if (f) {
                      f--;
                    } else {
                      if (e) {
                        if (k.push(w), k.length === b) {
                          a = k;
                          break a;
                        }
                      } else {
                        var B = p + (q ? h : 0);
                        k[B] || (k[B] = []);
                        k[B].push(w);
                        if (++n === b) {
                          a = k;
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
        a = k;
      }
      this.result = a;
      h = !0;
    }
  } else {
    f || (this.result = a);
  }
  e && (this.await = null);
  return e ? this.resolve(b, c, d, g, h) : this;
}
;Y.prototype.not = function() {
  return wb(this, "not", Eb, arguments);
};
function Eb(a, b, c, d, e, f, g) {
  if (!f && !this.result.length) {
    return e ? this.result : this;
  }
  if (a.length && this.result.length) {
    a: {
      f = c;
      var h = [];
      a = new Set(a.flat().flat());
      for (var k = 0, l, m = 0; k < this.result.length; k++) {
        if (l = this.result[k]) {
          for (var p = 0, n; p < l.length; p++) {
            if (n = l[p], !a.has(n)) {
              if (f) {
                f--;
              } else {
                if (e) {
                  if (h.push(n), h.length === b) {
                    f = h;
                    break a;
                  }
                } else {
                  if (h[k] || (h[k] = []), h[k].push(n), ++m === b) {
                    f = h;
                    break a;
                  }
                }
              }
            }
          }
        }
      }
      f = h;
    }
    this.result = f;
    h = !0;
  }
  e && (this.await = null);
  return e ? this.resolve(b, c, d, g, h) : this;
}
;function Fb(a, b, c, d, e) {
  if (typeof e === "string") {
    var f = e;
    e = "";
  } else {
    f = e.template;
  }
  if (!f) {
    throw Error('No template pattern was specified by the search option "highlight"');
  }
  var g = f.indexOf("$1");
  if (g === -1) {
    throw Error('Invalid highlight template. The replacement pattern "$1" was not found in template: ' + f);
  }
  var h = f.substring(g + 2);
  g = f.substring(0, g);
  var k = e && e.boundary, l = !e || e.clip !== !1, m = e && e.merge && h && g && new RegExp(h + " " + g, "g");
  e = e && e.ellipsis;
  var p = 0;
  if (typeof e === "object") {
    var n = e.template;
    p = n.length - 2;
    e = e.pattern;
  }
  typeof e !== "string" && (e = e === !1 ? "" : "...");
  p && (e = n.replace("$1", e));
  n = e.length - p;
  if (typeof k === "object") {
    var q = k.before;
    q === 0 && (q = -1);
    var t = k.after;
    t === 0 && (t = -1);
    k = k.total || 9e5;
  }
  p = new Map();
  for (var u, w = 0, B, z; w < b.length; w++) {
    if (d) {
      var C = b;
      z = d;
    } else {
      C = b[w];
      z = C.field;
      if (!z) {
        continue;
      }
      C = C.result;
    }
    u = c.get(z);
    B = u.encoder;
    u = p.get(B);
    typeof u !== "string" && (u = B.encode(a), p.set(B, u));
    for (var D = 0; D < C.length; D++) {
      var r = C[D].doc;
      if (r && (r = Fa(r, z))) {
        var x = r.trim().split(/\s+/);
        if (x.length) {
          r = "";
          for (var E = [], U = [], G = -1, P = -1, O = 0, F = 0; F < x.length; F++) {
            var S = x[F], X = B.encode(S);
            X = X.length > 1 ? X.join(" ") : X[0];
            var Q = void 0;
            if (X && S) {
              for (var N = S.length, L = (B.split ? S.replace(B.split, "") : S).length - X.length, da = "", sa = 0, A = 0; A < u.length; A++) {
                var I = u[A];
                if (I) {
                  var K = I.length;
                  K += L < 0 ? 0 : L;
                  sa && K <= sa || (I = X.indexOf(I), I > -1 && (da = (I ? S.substring(0, I) : "") + g + S.substring(I, I + K) + h + (I + K < N ? S.substring(I + K) : ""), sa = K, Q = !0));
                }
              }
              da && (k && (G < 0 && (G = r.length + (r ? 1 : 0)), P = r.length + (r ? 1 : 0) + da.length, O += N, U.push(E.length), E.push({match:da})), r += (r ? " " : "") + da);
            }
            if (!Q) {
              S = x[F], r += (r ? " " : "") + S, k && E.push({text:S});
            } else if (k && O >= k) {
              break;
            }
          }
          O = U.length * (f.length - 2);
          if (q || t || k && r.length - O > k) {
            if (O = k + O - n * 2, F = P - G, q > 0 && (F += q), t > 0 && (F += t), F <= O) {
              x = q ? G - (q > 0 ? q : 0) : G - ((O - F) / 2 | 0), E = t ? P + (t > 0 ? t : 0) : x + O, l || (x > 0 && r.charAt(x) !== " " && r.charAt(x - 1) !== " " && (x = r.indexOf(" ", x), x < 0 && (x = 0)), E < r.length && r.charAt(E - 1) !== " " && r.charAt(E) !== " " && (E = r.lastIndexOf(" ", E), E < P ? E = P : ++E)), r = (x ? e : "") + r.substring(x, E) + (E < r.length ? e : "");
            } else {
              P = [];
              O = {};
              G = {};
              F = {};
              S = {};
              X = {};
              L = N = Q = 0;
              for (sa = da = 1;;) {
                I = void 0;
                for (A = 0; A < U.length; A++) {
                  K = U[A];
                  if (L) {
                    if (N !== L) {
                      if (F[A + 1]) {
                        continue;
                      }
                      K += L;
                      if (O[K]) {
                        Q -= n;
                        G[A + 1] = 1;
                        F[A + 1] = 1;
                        continue;
                      }
                      if (K >= E.length - 1) {
                        if (K >= E.length) {
                          F[A + 1] = 1;
                          K >= x.length && (G[A + 1] = 1);
                          continue;
                        }
                        Q -= n;
                      }
                      r = E[K].text;
                      var V = t && X[A];
                      if (V) {
                        if (V > 0) {
                          if (r.length > V) {
                            if (F[A + 1] = 1, l) {
                              r = r.substring(0, V);
                            } else {
                              continue;
                            }
                          }
                          (V -= r.length) || (V = -1);
                          X[A] = V;
                        } else {
                          F[A + 1] = 1;
                          continue;
                        }
                      }
                      if (Q + r.length + 1 <= k) {
                        r = " " + r, P[A] += r;
                      } else if (l) {
                        I = k - Q - 1, I > 0 && (r = " " + r.substring(0, I), P[A] += r), F[A + 1] = 1;
                      } else {
                        F[A + 1] = 1;
                        continue;
                      }
                    } else {
                      if (F[A]) {
                        continue;
                      }
                      K -= N;
                      if (O[K]) {
                        Q -= n;
                        F[A] = 1;
                        G[A] = 1;
                        continue;
                      }
                      if (K <= 0) {
                        if (K < 0) {
                          F[A] = 1;
                          G[A] = 1;
                          continue;
                        }
                        Q -= n;
                      }
                      r = E[K].text;
                      if (V = q && S[A]) {
                        if (V > 0) {
                          if (r.length > V) {
                            if (F[A] = 1, l) {
                              r = r.substring(r.length - V);
                            } else {
                              continue;
                            }
                          }
                          (V -= r.length) || (V = -1);
                          S[A] = V;
                        } else {
                          F[A] = 1;
                          continue;
                        }
                      }
                      if (Q + r.length + 1 <= k) {
                        r += " ", P[A] = r + P[A];
                      } else if (l) {
                        I = r.length + 1 - (k - Q), I >= 0 && I < r.length && (r = r.substring(I) + " ", P[A] = r + P[A]), F[A] = 1;
                      } else {
                        F[A] = 1;
                        continue;
                      }
                    }
                  } else {
                    r = E[K].match;
                    q && (S[A] = q);
                    t && (X[A] = t);
                    A && Q++;
                    I = void 0;
                    K ? !A && n && (Q += n) : (G[A] = 1, F[A] = 1);
                    K >= x.length - 1 ? I = 1 : K < E.length - 1 && E[K + 1].match ? I = 1 : n && (Q += n);
                    Q -= f.length - 2;
                    if (!A || Q + r.length <= k) {
                      P[A] = r;
                    } else {
                      I = da = sa = G[A] = 0;
                      break;
                    }
                    I && (G[A + 1] = 1, F[A + 1] = 1);
                  }
                  Q += r.length;
                  I = O[K] = 1;
                }
                if (I) {
                  N === L ? L++ : N++;
                } else {
                  N === L ? da = 0 : sa = 0;
                  if (!da && !sa) {
                    break;
                  }
                  da ? (N++, L = N) : L++;
                }
              }
              r = "";
              for (x = 0; x < P.length; x++) {
                E = (G[x] ? x ? " " : "" : (x && !e ? " " : "") + e) + P[x], r += E;
              }
              e && !G[P.length] && (r += e);
            }
          }
          m && (r = r.replace(m, " "));
          C[D].highlight = r;
        }
      }
    }
    if (d) {
      break;
    }
  }
  return b;
}
;function Y(a, b) {
  if (!this || this.constructor !== Y) {
    return new Y(a, b);
  }
  var c = 0, d, e;
  if (a && a.index) {
    var f = a;
    b = f.index;
    c = f.boost || 0;
    if (d = f.query) {
      var g = f.field || f.pluck;
      var h = f.highlight;
      var k = f.resolve;
      a = f.async || f.queue;
      f.resolve = !1;
      f.highlight = "";
      f.index = null;
      a = a ? b.searchAsync(f) : b.search(f);
      f.resolve = k;
      f.highlight = h;
      f.index = b;
      a = a.result || a;
    } else {
      a = [];
    }
  }
  if (a && a.then) {
    var l = this;
    a = a.then(function(n) {
      l.F[0] = l.result = n.result || n;
      yb(l);
    });
    var m = [a];
    a = [];
    var p = new Promise(function(n) {
      e = n;
    });
  }
  this.index = b || null;
  this.result = a || [];
  this.h = c;
  this.F = m || [];
  this.await = p || null;
  this.return = e || null;
  this.highlight = h || null;
  this.query = d || "";
  this.field = g || "";
}
v = Y.prototype;
v.limit = function(a) {
  if (this.await) {
    var b = this;
    this.F.push(function() {
      return b.limit(a).result;
    });
  } else {
    if (this.result.length) {
      for (var c = [], d = 0, e = void 0; d < this.result.length; d++) {
        if (e = this.result[d]) {
          if (e.length <= a) {
            if (c[d] = e, a -= e.length, !a) {
              break;
            }
          } else {
            c[d] = e.slice(0, a);
            break;
          }
        }
      }
      this.result = c;
    }
  }
  return this;
};
v.offset = function(a) {
  if (this.await) {
    var b = this;
    this.F.push(function() {
      return b.offset(a).result;
    });
  } else {
    if (this.result.length) {
      for (var c = [], d = 0, e = void 0; d < this.result.length; d++) {
        if (e = this.result[d]) {
          e.length <= a ? a -= e.length : (c[d] = e.slice(a), a = 0);
        }
      }
      this.result = c;
    }
  }
  return this;
};
v.boost = function(a) {
  if (this.await) {
    var b = this;
    this.F.push(function() {
      return b.boost(a).result;
    });
  } else {
    this.h += a;
  }
  return this;
};
function yb(a, b) {
  var c = a.result, d = a.await;
  a.await = null;
  for (var e = 0, f; e < a.F.length; e++) {
    if (f = a.F[e]) {
      if (typeof f === "function") {
        c = f(), a.F[e] = c = c.result || c, e--;
      } else if (f.H) {
        c = f.H(), a.F[e] = c = c.result || c, e--;
      } else if (f.then) {
        return a.await = d;
      }
    }
  }
  d = a.return;
  a.F = [];
  a.return = null;
  b || d(c);
  return c;
}
v.resolve = function(a, b, c, d, e) {
  var f = this.await ? yb(this, !0) : this.result;
  if (f.then) {
    var g = this;
    return f.then(function() {
      return g.resolve(a, b, c, d, e);
    });
  }
  f.length && (typeof a === "object" ? (d = a.highlight || this.highlight, c = !!d || a.enrich, b = a.offset, a = a.limit) : (d = d || this.highlight, c = !!d || c), f = e ? c ? vb.call(this.index, f) : f : ub.call(this.index, f, a || 100, b, c));
  return this.finalize(f, d);
};
v.finalize = function(a, b) {
  if (a.then) {
    var c = this;
    return a.then(function(e) {
      return c.finalize(e, b);
    });
  }
  b && !this.query && console.warn('There was no query specified for highlighting. Please specify a query within the highlight resolver stage like { query: "...", highlight: ... }.');
  b && a.length && this.query && (a = Fb(this.query, a, this.index.index, this.field, b));
  var d = this.return;
  this.highlight = this.index = this.result = this.F = this.await = this.return = null;
  this.query = this.field = "";
  d && d(a);
  return a;
};
function Cb(a, b, c, d, e, f, g) {
  var h = a.length, k = [];
  var l = R();
  for (var m = 0, p = void 0, n, q; m < b; m++) {
    for (var t = 0; t < h; t++) {
      var u = a[t];
      if (m < u.length && (p = u[m])) {
        for (var w = 0; w < p.length; w++) {
          n = p[w];
          (u = l[n]) ? l[n]++ : (u = 0, l[n] = 1);
          q = k[u] || (k[u] = []);
          if (!g) {
            var B = m + (t || !e ? 0 : f || 0);
            q = q[B] || (q[B] = []);
          }
          q.push(n);
          if (g && c && u === h - 1 && q.length - d === c) {
            return d ? q.slice(d) : q;
          }
        }
      }
    }
  }
  if (a = k.length) {
    if (e) {
      k = k.length > 1 ? Ab(k, c, d, g, f) : (k = k[0]) && c && k.length > c || d ? k.slice(d, c + d) : k;
    } else {
      if (a < h) {
        return [];
      }
      k = k[a - 1];
      if (c || d) {
        if (g) {
          if (k.length > c || d) {
            k = k.slice(d, c + d);
          }
        } else {
          e = [];
          for (f = 0; f < k.length; f++) {
            if (g = k[f]) {
              if (d && g.length > d) {
                d -= g.length;
              } else {
                if (c && g.length > c || d) {
                  g = g.slice(d, c + d), c -= g.length, d && (d -= g.length);
                }
                e.push(g);
                if (!c) {
                  break;
                }
              }
            }
          }
          k = e;
        }
      }
    }
  }
  return k;
}
function Ab(a, b, c, d, e) {
  var f = [], g = R(), h = a.length, k;
  if (d) {
    for (e = h - 1; e >= 0; e--) {
      if (k = (d = a[e]) && d.length) {
        for (h = 0; h < k; h++) {
          var l = d[h];
          if (!g[l]) {
            if (g[l] = 1, c) {
              c--;
            } else {
              if (f.push(l), f.length === b) {
                return f;
              }
            }
          }
        }
      }
    }
  } else {
    for (var m = h - 1, p, n = 0; m >= 0; m--) {
      p = a[m];
      for (var q = 0; q < p.length; q++) {
        if (k = (d = p[q]) && d.length) {
          for (var t = 0; t < k; t++) {
            if (l = d[t], !g[l]) {
              if (g[l] = 1, c) {
                c--;
              } else {
                var u = (q + (m < h - 1 ? e || 0 : 0)) / (m + 1) | 0;
                (f[u] || (f[u] = [])).push(l);
                if (++n === b) {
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
function Gb(a, b, c, d, e) {
  for (var f = R(), g = [], h = 0, k; h < b.length; h++) {
    k = b[h];
    for (var l = 0; l < k.length; l++) {
      f[k[l]] = 1;
    }
  }
  if (e) {
    for (b = 0; b < a.length; b++) {
      if (e = a[b], f[e]) {
        if (d) {
          d--;
        } else {
          if (g.push(e), f[e] = 0, c && --c === 0) {
            break;
          }
        }
      }
    }
  } else {
    for (a = a.result || a, c = 0; c < a.length; c++) {
      for (d = a[c], e = 0; e < d.length; e++) {
        b = d[e], f[b] && ((g[c] || (g[c] = [])).push(b), f[b] = 0);
      }
    }
  }
  return g;
}
;R();
rb.prototype.search = function(a, b, c, d) {
  c || (!b && Ea(a) ? (c = a, a = "") : Ea(b) && (c = b, b = 0));
  var e = [], f = [], g = 0, h = !0;
  if (c) {
    c.constructor === Array && (c = {index:c});
    a = c.query || a;
    var k = c.pluck;
    var l = c.merge;
    var m = c.boost;
    var p = k || c.field || (p = c.index) && (p.index ? null : p);
    var n = this.tag && c.tag;
    var q = c.suggest;
    h = c.resolve !== !1;
    var t = c.cache;
    this.store && c.highlight && !h ? console.warn("Highlighting results can only be done within a resolver stage (and/or/not/xor) or when calling .resolve({ highlight: ... })") : this.store && c.enrich && !h && console.warn("Enrich results can only be done on a final resolver task or when calling .resolve({ enrich: true })");
    var u = h && this.store && c.highlight;
    var w = !!u || h && this.store && c.enrich;
    b = c.limit || b;
    var B = c.offset || 0;
    b || (b = h ? 100 : 0);
    if (n && (!this.db || !d)) {
      n.constructor !== Array && (n = [n]);
      for (var z = [], C = 0, D = void 0; C < n.length; C++) {
        D = n[C];
        if (T(D)) {
          throw Error("A tag option can't be a string, instead it needs a { field: tag } format.");
        }
        if (D.field && D.tag) {
          var r = D.tag;
          if (r.constructor === Array) {
            for (var x = 0; x < r.length; x++) {
              z.push(D.field, r[x]);
            }
          } else {
            z.push(D.field, r);
          }
        } else {
          r = Object.keys(D);
          x = 0;
          for (var E = void 0, U = void 0; x < r.length; x++) {
            if (E = r[x], U = D[E], U.constructor === Array) {
              for (var G = 0; G < U.length; G++) {
                z.push(E, U[G]);
              }
            } else {
              z.push(E, U);
            }
          }
        }
      }
      if (!z.length) {
        throw Error("Your tag definition within the search options is probably wrong. No valid tags found.");
      }
      n = z;
      if (!a) {
        f = [];
        if (z.length) {
          for (n = 0; n < z.length; n += 2) {
            d = void 0;
            if (this.db) {
              d = this.index.get(z[n]);
              if (!d) {
                console.warn("Tag '" + z[n] + ":" + z[n + 1] + "' will be skipped because there is no field '" + z[n] + "'.");
                continue;
              }
              f.push(d = d.db.tag(z[n + 1], b, B, w));
            } else {
              d = Hb.call(this, z[n], z[n + 1], b, B, w);
            }
            e.push(h ? {field:z[n], tag:z[n + 1], result:d} : [d]);
          }
        }
        if (f.length) {
          var P = this;
          return Promise.all(f).then(function(N) {
            for (var L = 0; L < N.length; L++) {
              h ? e[L].result = N[L] : e[L] = N[L];
            }
            return h ? e : new Y(e.length > 1 ? Cb(e, 1, 0, 0, q, m) : e[0], P);
          });
        }
        return h ? e : new Y(e.length > 1 ? Cb(e, 1, 0, 0, q, m) : e[0], this);
      }
    }
    if (!h && !k) {
      if (p = p || this.field) {
        T(p) ? k = p : (p.constructor === Array && p.length === 1 && (p = p[0]), k = p.field || p.index);
      }
      if (!k) {
        throw Error("Apply resolver on document search requires either the option 'pluck' to be set or just select a single field name in your query.");
      }
    }
    p && p.constructor !== Array && (p = [p]);
  }
  p || (p = this.field);
  z = (this.worker || this.db) && !d && [];
  C = 0;
  for (x = D = r = void 0; C < p.length; C++) {
    if (D = p[C], !this.db || !this.tag || this.tree[C]) {
      r = void 0;
      T(D) || (r = D, D = r.field, a = r.query || a, b = Da(r.limit, b), B = Da(r.offset, B), q = Da(r.suggest, q), u = h && this.store && Da(r.highlight, u), w = !!u || h && this.store && Da(r.enrich, w), t = Da(r.cache, t));
      if (d) {
        r = d[C];
      } else {
        x = r || c || {};
        E = x.enrich;
        r = this.index.get(D);
        if (n) {
          if (this.db) {
            x.tag = n;
            x.field = p;
            var O = r.db.support_tag_search;
          }
          !O && E && (x.enrich = !1);
          O || (x.limit = 0, x.offset = 0);
        }
        r = t ? r.searchCache(a, n && !O ? 0 : b, x) : r.search(a, n && !O ? 0 : b, x);
        n && !O && (x.limit = b, x.offset = B);
        E && (x.enrich = E);
        if (z) {
          z[C] = r;
          continue;
        }
      }
      x = (r = r.result || r) && r.length;
      if (n && x) {
        E = [];
        U = 0;
        if (this.db && d) {
          if (!O) {
            for (G = p.length; G < d.length; G++) {
              var F = d[G];
              if (F && F.length) {
                U++, E.push(F);
              } else if (!q) {
                return h ? e : new Y(e, this);
              }
            }
          }
        } else {
          G = 0;
          for (var S = F = void 0; G < n.length; G += 2) {
            F = this.tag.get(n[G]);
            if (!F) {
              if (console.warn("Tag '" + n[G] + ":" + n[G + 1] + "' will be skipped because there is no field '" + n[G] + "'."), q) {
                continue;
              } else {
                return h ? e : new Y(e, this);
              }
            }
            if (S = (F = F && F.get(n[G + 1])) && F.length) {
              U++, E.push(F);
            } else if (!q) {
              return h ? e : new Y(e, this);
            }
          }
        }
        if (U) {
          r = Gb(r, E, b, B, h);
          x = r.length;
          if (!x && !q) {
            return h ? r : new Y(r, this);
          }
          U--;
        }
      }
      if (x) {
        f[g] = D, e.push(r), g++;
      } else if (p.length === 1) {
        return h ? e : new Y(e, this);
      }
    }
  }
  if (z) {
    if (this.db && n && n.length && !O) {
      for (w = 0; w < n.length; w += 2) {
        f = this.index.get(n[w]);
        if (!f) {
          if (console.warn("Tag '" + n[w] + ":" + n[w + 1] + "' was not found because there is no field '" + n[w] + "'."), q) {
            continue;
          } else {
            return h ? e : new Y(e, this);
          }
        }
        z.push(f.db.tag(n[w + 1], b, B, !1));
      }
    }
    var X = this;
    return Promise.all(z).then(function(N) {
      c && (c.resolve = h);
      N.length && (N = X.search(a, b, c, N));
      return N;
    });
  }
  if (!g) {
    return h ? e : new Y(e, this);
  }
  if (k && (!w || !this.store)) {
    return e = e[0], h ? e : new Y(e, this);
  }
  z = [];
  for (B = 0; B < f.length; B++) {
    n = e[B];
    w && n.length && typeof n[0].doc === "undefined" && (this.db ? z.push(n = this.index.get(this.field[0]).db.enrich(n)) : n = vb.call(this, n));
    if (k) {
      return h ? u ? Fb(a, n, this.index, k, u) : n : new Y(n, this);
    }
    e[B] = {field:f[B], result:n};
  }
  if (w && this.db && z.length) {
    var Q = this;
    return Promise.all(z).then(function(N) {
      for (var L = 0; L < N.length; L++) {
        e[L].result = N[L];
      }
      u && (e = Fb(a, e, Q.index, k, u));
      return l ? Ib(e) : e;
    });
  }
  u && (e = Fb(a, e, this.index, k, u));
  return l ? Ib(e) : e;
};
function Ib(a) {
  for (var b = [], c = R(), d = R(), e = 0, f, g, h = void 0, k, l, m; e < a.length; e++) {
    f = a[e];
    g = f.field;
    f = f.result;
    for (var p = 0; p < f.length; p++) {
      if (k = f[p], typeof k !== "object" ? k = {id:h = k} : h = k.id, (l = c[h]) ? l.push(g) : (k.field = c[h] = [g], b.push(k)), m = k.highlight) {
        l = d[h], l || (d[h] = l = {}, k.highlight = l), l[g] = m;
      }
    }
  }
  return b;
}
function Hb(a, b, c, d, e) {
  a = this.tag.get(a);
  if (!a) {
    return [];
  }
  a = a.get(b);
  if (!a) {
    return [];
  }
  b = a.length - d;
  if (b > 0) {
    if (c && b > c || d) {
      a = a.slice(d, d + c);
    }
    e && (a = vb.call(this, a));
  }
  return a;
}
function vb(a) {
  if (!this || !this.store) {
    return a;
  }
  if (this.db) {
    return this.index.get(this.field[0]).db.enrich(a);
  }
  for (var b = Array(a.length), c = 0, d; c < a.length; c++) {
    d = a[c], b[c] = {id:d, doc:this.store.get(d)};
  }
  return b;
}
;function rb(a) {
  if (!this || this.constructor !== rb) {
    return new rb(a);
  }
  var b = a.document || a.doc || a, c, d;
  this.tree = this.tree = [];
  this.field = [];
  this.A = [];
  this.key = (c = b.key || b.id) && Jb(c, this.A) || "id";
  this._cfgKey = b.key || b.id || null;
  (d = a.keystore || 0) && (this.keystore = d);
  this.fastupdate = !!a.fastupdate;
  this.reg = !this.fastupdate || a.worker || a.db ? d ? new $a(d) : new Set() : d ? new W(d) : new Map();
  this.h = (c = b.store || null) && c && c !== !0 && [];
  this.store = c ? d ? new W(d) : new Map() : null;
  this.cache = (c = a.cache || null) && new Oa(c);
  a.cache = !1;
  this.worker = a.worker || !1;
  this.priority = a.priority || 4;
  this.index = Kb.call(this, a, b);
  this.tag = null;
  if (c = b.tag) {
    if (typeof c === "string" && (c = [c]), c.length) {
      this.tag = new Map();
      this.tagtree = [];
      this.tagfield = [];
      this.tagtree = this.tagtree;
      this.tagfield = this.tagfield;
      b = 0;
      for (var e = d = void 0; b < c.length; b++) {
        d = c[b];
        e = d.field || d;
        if (!e) {
          throw Error("The tag field from the document descriptor is undefined.");
        }
        d.custom ? this.tagtree[b] = d.custom : (this.tagtree[b] = Jb(e, this.A), d.filter && (typeof this.tagtree[b] === "string" && (this.tagtree[b] = new String(this.tagtree[b])), this.tagtree[b].M = d.filter));
        this.tagfield[b] = e;
        this.tag.set(e, new Map());
      }
    }
  }
  if (this.worker) {
    this.fastupdate = !1;
    a = [];
    c = y(this.index.values());
    for (b = c.next(); !b.done; b = c.next()) {
      b = b.value, b.then && a.push(b);
    }
    if (a.length) {
      var f = this;
      return Promise.all(a).then(function(g) {
        for (var h = 0, k = y(f.index.entries()), l = k.next(); !l.done; l = k.next()) {
          var m = l.value;
          l = m[0];
          m = m[1];
          m.then && (m = g[h], f.index.set(l, m), h++);
        }
        return f;
      });
    }
  } else {
    a.db && (this.fastupdate = !1, this.mount(a.db));
  }
}
v = rb.prototype;
v.mount = function(a) {
  if (this.worker) {
    throw Error("You can't use Worker-Indexes on a persistent model. That would be useless, since each of the persistent model acts like Worker-Index by default (Master/Slave).");
  }
  var b = this.field;
  if (this.tag) {
    for (var c = 0, d = void 0; c < this.tagfield.length; c++) {
      d = this.tagfield[c];
      var e = void 0;
      this.index.set(d, e = new gb({}, this.reg));
      b === this.field && (b = b.slice(0));
      b.push(d);
      e.tag = this.tag.get(d);
    }
  }
  c = [];
  d = {db:a.db, type:a.type, fastupdate:a.fastupdate};
  e = 0;
  var f = void 0;
  for (f = void 0; e < b.length; e++) {
    d.field = f = b[e];
    f = this.index.get(f);
    var g = new a.constructor(a.id, d);
    g.id = a.id;
    c[e] = g.mount(f);
    f.document = !0;
    e ? f.bypass = !0 : f.store = this.store;
  }
  var h = this;
  return this.db = Promise.all(c).then(function() {
    h.db = !0;
  });
};
v.commit = function() {
  var a = this, b, c, d, e;
  return ya(function(f) {
    if (f.h == 1) {
      b = [];
      c = y(a.index.values());
      for (d = c.next(); !d.done; d = c.next()) {
        e = d.value, b.push(e.commit());
      }
      return J(f, Promise.all(b), 2);
    }
    a.reg.clear();
    f.h = 0;
  });
};
v.destroy = function() {
  for (var a = [], b = y(this.index.values()), c = b.next(); !c.done; c = b.next()) {
    a.push(c.value.destroy());
  }
  return Promise.all(a);
};
function Kb(a, b) {
  var c = new Map(), d = b.index || b.field || b;
  T(d) && (d = [d]);
  for (var e = 0, f, g = void 0; e < d.length; e++) {
    f = d[e];
    T(f) || (g = f, f = f.field);
    g = Ea(g) ? Object.assign({}, a, g) : a;
    if (this.worker) {
      var h = (h = g.encoder) && h.encode ? h : new La(typeof h === "string" ? Va[h] : h || {});
      h = new ob(g, h);
      c.set(f, h);
    }
    this.worker || c.set(f, new gb(g, this.reg));
    g.custom ? this.tree[e] = g.custom : (this.tree[e] = Jb(f, this.A), g.filter && (typeof this.tree[e] === "string" && (this.tree[e] = new String(this.tree[e])), this.tree[e].M = g.filter));
    this.field[e] = f;
  }
  if (this.h) {
    for (a = b.store, T(a) && (a = [a]), b = 0; b < a.length; b++) {
      d = a[b], e = d.field || d, d.custom ? (this.h[b] = d.custom, d.custom.ia = e) : (this.h[b] = Jb(e, this.A), d.filter && (typeof this.h[b] === "string" && (this.h[b] = new String(this.h[b])), this.h[b].M = d.filter));
    }
  }
  return c;
}
function Jb(a, b) {
  for (var c = a.split(":"), d = 0, e = 0; e < c.length; e++) {
    a = c[e], a[a.length - 1] === "]" && (a = a.substring(0, a.length - 2)) && (b[d] = !0), a && (c[d++] = a);
  }
  d < c.length && (c.length = d);
  return d > 1 ? c : c[0];
}
v.append = function(a, b) {
  return this.add(a, b, !0);
};
v.update = function(a, b) {
  return this.remove(a).add(a, b);
};
v.remove = function(a) {
  Ea(a) && (a = Fa(a, this.key));
  for (var b = y(this.index.values()), c = b.next(); !c.done; c = b.next()) {
    c.value.remove(a, !0);
  }
  if (this.reg.has(a)) {
    if (this.tag && !this.fastupdate) {
      for (b = y(this.tag.values()), c = b.next(); !c.done; c = b.next()) {
        c = c.value;
        for (var d = y(c), e = d.next(); !e.done; e = d.next()) {
          var f = e.value;
          e = f[0];
          f = f[1];
          var g = f.indexOf(a);
          g > -1 && (f.length > 1 ? f.splice(g, 1) : c.delete(e));
        }
      }
    }
    this.store && this.store.delete(a);
    this.reg.delete(a);
  }
  this.cache && this.cache.remove(a);
  return this;
};
v.clear = function() {
  for (var a = [], b = y(this.index.values()), c = b.next(); !c.done; c = b.next()) {
    c = c.value.clear(), c.then && a.push(c);
  }
  if (this.tag) {
    for (b = y(this.tag.values()), c = b.next(); !c.done; c = b.next()) {
      c.value.clear();
    }
  }
  this.store && this.store.clear();
  this.cache && this.cache.clear();
  return a.length ? Promise.all(a) : this;
};
v.contain = function(a) {
  return this.db ? this.index.get(this.field[0]).db.has(a) : this.reg.has(a);
};
v.cleanup = function() {
  for (var a = y(this.index.values()), b = a.next(); !b.done; b = a.next()) {
    b.value.cleanup();
  }
  return this;
};
v.get = function(a) {
  return this.db ? this.index.get(this.field[0]).db.enrich(a).then(function(b) {
    return b[0] && b[0].doc || null;
  }) : this.store.get(a) || null;
};
v.set = function(a, b) {
  typeof a === "object" && (b = a, a = Fa(b, this.key));
  this.store.set(a, b);
  return this;
};
v.searchCache = Na;
v.export = Lb;
v.import = Mb;
v.exportDocumentBulk = Nb;
v.importDocumentBulk = Ob;
v.serialize = Pb;
hb(rb.prototype);
function Qb() {
}
function Rb() {
}
function Sb() {
}
function Tb() {
}
function Z(a) {
  return a.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}
function Ub(a, b) {
  b = b === void 0 ? 0 : b;
  var c = [], d = [];
  b && (b = 250000 / b * 5000 | 0);
  a = y(a.entries());
  for (var e = a.next(); !e.done; e = a.next()) {
    d.push(e.value), d.length === b && (c.push(d), d = []);
  }
  d.length && c.push(d);
  return c;
}
function Vb(a, b) {
  b || (b = new Map());
  for (var c = 0, d; c < a.length; c++) {
    d = a[c], b.set(d[0], d[1]);
  }
  return b;
}
function Wb(a, b) {
  b = b === void 0 ? 0 : b;
  var c = [], d = [];
  b && (b = 250000 / b * 1000 | 0);
  a = y(a.entries());
  for (var e = a.next(); !e.done; e = a.next()) {
    e = e.value, d.push([e[0], Ub(e[1])[0] || []]), d.length === b && (c.push(d), d = []);
  }
  d.length && c.push(d);
  return c;
}
function Xb(a, b) {
  b || (b = new Map());
  for (var c = 0, d, e; c < a.length; c++) {
    d = a[c], e = b.get(d[0]), b.set(d[0], Vb(d[1], e));
  }
  return b;
}
function Yb(a) {
  var b = [], c = [];
  a = y(a.keys());
  for (var d = a.next(); !d.done; d = a.next()) {
    c.push(d.value), c.length === 250000 && (b.push(c), c = []);
  }
  c.length && b.push(c);
  return b;
}
function Zb(a, b) {
  b || (b = new Set());
  for (var c = 0; c < a.length; c++) {
    b.add(a[c]);
  }
  return b;
}
function $b(a) {
  if (!a || typeof a === "string") {
    return null;
  }
  for (var b = Object.keys(Va), c = 0; c < b.length; c++) {
    if (Va[b[c]] === a) {
      return b[c];
    }
  }
  return null;
}
function ac(a) {
  var b = [];
  a.tokenize && a.tokenize !== "strict" && b.push('tokenize:"' + a.tokenize + '"');
  a.resolution !== void 0 && a.resolution !== 9 && b.push("resolution:" + a.resolution);
  if (a.depth) {
    var c = ["depth:" + a.depth];
    a.bidirectional || c.push("bidirectional:false");
    a.resolution_ctx !== void 0 && a.resolution_ctx !== 3 && c.push("resolution:" + a.resolution_ctx);
    b.push("context:{" + c.join(",") + "}");
  }
  a.rtl && b.push("rtl:true");
  if (a._encoderOpt) {
    if (c = a._encoderOpt) {
      if (typeof c === "string") {
        c = 'Charset["' + c + '"]';
      } else {
        var d = $b(c);
        c = d ? 'Charset["' + d + '"]' : typeof c === "function" ? c.toString() : null;
      }
    } else {
      c = null;
    }
    c && b.push("encoder:" + c);
  }
  a.score && b.push("score:" + a.score.toString());
  a.priority && a.priority !== 4 && b.push("priority:" + a.priority);
  a.keystore && b.push("keystore:" + a.keystore);
  return "{" + b.join(",") + "}";
}
function bc(a) {
  var b = new Rb();
  a.tokenize && a.tokenize !== "strict" && (b.tokenize = a.tokenize);
  a.resolution !== 9 && (b.resolution = a.resolution);
  if (a.depth) {
    var c = new Qb();
    c.depth = a.depth;
    a.bidirectional || (c.bidirectional = !1);
    a.resolution_ctx !== 3 && (c.resolution = a.resolution_ctx);
    b.context = c;
  }
  a.rtl && (b.rtl = !0);
  if (a._encoderOpt) {
    if (c = a._encoderOpt) {
      if (typeof c !== "string") {
        var d = $b(c);
        c = d ? d : typeof c === "function" ? c.toString() : null;
      }
    } else {
      c = null;
    }
    c && (b.encoder = c);
  }
  a.score && (b.score = a.score.toString());
  a.priority && a.priority !== 4 && (b.priority = a.priority);
  a.keystore && (b.keystore = a.keystore);
  return b;
}
function cc(a) {
  var b = new Tb();
  b.id = a._cfgKey || a.key || "id";
  b.fields = [];
  for (var c = 0; c < a.field.length; c++) {
    var d = a.field[c], e = a.index.get(d), f = new Sb();
    f.field = d;
    e && Object.assign(f, bc(e));
    b.fields.push(f);
  }
  a.tagfield && a.tagfield.length && (b.tagfields = a.tagfield.slice());
  a.store !== null && (b.store = !0);
  return b;
}
function dc(a, b) {
  b.tokenize && (a.tokenize = b.tokenize);
  b.resolution !== void 0 && (a.resolution = b.resolution);
  b.context && (a.depth = b.context.depth || 0, b.context.bidirectional !== void 0 && (a.bidirectional = b.context.bidirectional), b.context.resolution !== void 0 && (a.resolution_ctx = b.context.resolution));
  b.rtl !== void 0 && (a.rtl = b.rtl);
  if (b.encoder) {
    var c = b.encoder;
    if (typeof c === "string" && Va[c]) {
      var d = Va[c];
    } else if (typeof c === "string") {
      try {
        d = (new Function("return (" + c + ")"))();
      } catch (f) {
      }
    }
    d && (a.encoder = d.encode ? d : typeof d === "object" ? new La(d) : {encode:d}, a._encoderOpt = b.encoder);
  }
  if (b.score && typeof b.score === "string") {
    try {
      var e = (new Function("return (" + b.score + ")"))();
      typeof e === "function" && (a.score = e);
    } catch (f) {
    }
  }
  b.priority !== void 0 && (a.priority = b.priority);
  b.keystore && (b = b.keystore, a.keystore = b, a.map.size || (a.map = new W(b)), a.ctx.size || (a.ctx = new W(b)));
}
function ec(a, b, c, d, e, f, g, h) {
  g = g === void 0 ? 0 : g;
  h = h === void 0 ? !1 : h;
  var k = d && d.constructor === Array, l = k ? d.shift() : d;
  if (!l) {
    return this.export(a, b, e, f + 1, h);
  }
  if ((l = a((b ? b + "." : "") + (g + 1) + "." + c, h ? l : JSON.stringify(l))) && l.then) {
    var m = this;
    return l.then(function() {
      return ec.call(m, a, b, c, k ? d : null, e, f, g + 1, h);
    });
  }
  return ec.call(this, a, b, c, k ? d : null, e, f, g + 1, h);
}
function fc(a, b, c, d, e) {
  c = c === void 0 ? 0 : c;
  d = d === void 0 ? 0 : d;
  e = e === void 0 ? !1 : e;
  switch(d) {
    case 0:
      var f = "reg";
      var g = Yb(this.reg);
      break;
    case 1:
      f = "cfg";
      g = [bc(this)];
      break;
    case 2:
      f = "map";
      g = Ub(this.map, this.reg.size);
      break;
    case 3:
      f = "ctx";
      g = Wb(this.ctx, this.reg.size);
      break;
    default:
      return;
  }
  return ec.call(this, a, b, f, g, c, d, 0, e);
}
function hc(a, b) {
  if (a && (a instanceof Map || Array.isArray(a))) {
    for (b = y(a), a = b.next(); !a.done; a = b.next()) {
      var c = y(a.value);
      a = c.next().value;
      c = c.next().value;
      hc.call(this, a, c);
    }
  } else {
    if (b) {
      switch(typeof b === "string" && (b = JSON.parse(b)), a = a.split("."), a[a.length - 1] === "json" && a.pop(), a.length === 3 && a.shift(), a = a.length > 1 ? a[1] : a[0], a) {
        case "cfg":
          dc(this, b);
          break;
        case "reg":
          this.fastupdate = !1;
          this.reg = Zb(b, this.reg);
          break;
        case "map":
          this.map = Vb(b, this.map);
          break;
        case "ctx":
          this.ctx = Xb(b, this.ctx);
      }
    }
  }
}
function Lb(a, b, c, d, e) {
  c = c === void 0 ? -1 : c;
  d = d === void 0 ? 0 : d;
  e = e === void 0 ? !1 : e;
  if (c === -1) {
    d = cc(this);
    if ((d = a("1.cfg", e ? d : JSON.stringify(d))) && d.then) {
      var f = this;
      return d.then(function() {
        return f.export(a, null, 0, 0, e);
      });
    }
    return this.export(a, null, 0, 0, e);
  }
  if (c < this.field.length) {
    var g = this.field[c];
    if ((b = this.index.get(g).export(a, g, c, d = 1, e)) && b.then) {
      var h = this;
      return b.then(function() {
        return h.export(a, g, c + 1, 0, e);
      });
    }
    return this.export(a, g, c + 1, 0, e);
  }
  switch(d) {
    case 0:
      var k = "reg";
      var l = Yb(this.reg);
      b = null;
      break;
    case 1:
      k = "tag";
      l = this.tag && Wb(this.tag, this.reg.size);
      b = null;
      break;
    case 2:
      k = "doc";
      l = this.store && Ub(this.store);
      b = null;
      break;
    default:
      return;
  }
  return ec.call(this, a, b, k, l || null, c, d, 0, e);
}
function Mb(a, b) {
  if (a && (a instanceof Map || Array.isArray(a))) {
    for (a = y(a), b = a.next(); !b.done; b = a.next()) {
      var c = y(b.value);
      b = c.next().value;
      c = c.next().value;
      Mb.call(this, b, c);
    }
  } else {
    var d = a.split(".");
    d[d.length - 1] === "json" && d.pop();
    c = d.length > 2 ? d[0] : "";
    d = d.length > 2 ? d[2] : d[1];
    if (this.worker && c) {
      return this.index.get(c).import(a);
    }
    if (b) {
      typeof b === "string" && (b = JSON.parse(b));
      if (c) {
        return this.index.get(c).import(d, b);
      }
      switch(d) {
        case "reg":
          this.fastupdate = !1;
          this.reg = Zb(b, this.reg);
          for (b = 0; b < this.field.length; b++) {
            c = this.index.get(this.field[b]), c.fastupdate = !1, c.reg = this.reg;
          }
          if (this.worker) {
            b = [];
            c = y(this.index.values());
            for (d = c.next(); !d.done; d = c.next()) {
              b.push(d.value.import(a));
            }
            return Promise.all(b);
          }
          break;
        case "tag":
          this.tag = Xb(b, this.tag);
          break;
        case "doc":
          this.store = Vb(b, this.store);
          break;
        case "cfg":
          a = b;
          if (a.id || a.key) {
            this.key = a.id || a.key;
          }
          if (!this.field.length && a.fields && a.fields.length) {
            for (b = 0; b < a.fields.length; b++) {
              c = a.fields[b];
              d = typeof c === "string" ? c : c.field;
              this.field.push(d);
              var e = d.split(":");
              this.tree[b] = e.length > 1 ? e : e[0];
              this.index.has(d) || (e = new gb({}, this.reg), typeof c === "object" && dc(e, c), this.index.set(d, e));
            }
          }
          if (a.tagfields && a.tagfields.length && !this.tag) {
            for (this.tagtree || (this.tagtree = []), this.tag = new Map(), this.tagfield = a.tagfields, b = 0; b < a.tagfields.length; b++) {
              c = a.tagfields[b].split(":"), this.tagtree[b] = c.length > 1 ? c : c[0], this.tag.set(a.tagfields[b], new Map());
            }
          }
          a.store && !this.store && (this.store = new Map());
      }
    }
  }
}
function ic(a, b) {
  var c = "";
  a = y(a.entries());
  for (var d = a.next(); !d.done; d = a.next()) {
    var e = d.value;
    d = e[0];
    e = e[1];
    for (var f = "", g = 0, h; g < e.length; g++) {
      h = e[g];
      var k = "";
      if (h && h.length) {
        for (var l = 0; l < h.length; l++) {
          k += (k ? "," : "") + (b === "string" ? '"' + Z(h[l]) + '"' : h[l]);
        }
        k = "[" + k + "]";
      } else {
        k = "null";
      }
      f += (f ? "," : "") + k;
    }
    f = '["' + Z(d) + '",[' + f + "]]";
    c += (c ? "," : "") + f;
  }
  return c;
}
function Pb(a, b, c) {
  a = a === void 0 ? !0 : a;
  b = b === void 0 ? !1 : b;
  c = c === void 0 ? !1 : c;
  var d = "", e = void 0;
  if (this.reg && this.reg.size) {
    for (var f = "", g = y(this.reg.keys()), h = g.next(); !h.done; h = g.next()) {
      h = h.value, e || (e = typeof h), f += (f ? "," : "") + (e === "string" ? '"' + Z(h) + '"' : h);
    }
    d += "doc.reg=new Set([" + f + "]);";
    f = y(this.field);
    for (g = f.next(); !g.done; g = f.next()) {
      d += 'doc.index.get("' + Z(g.value) + '").reg=doc.reg;';
    }
  }
  if (this.index && this.index.size) {
    for (f = y(this.field), g = f.next(); !g.done; g = f.next()) {
      g = g.value;
      var k = this.index.get(g);
      if (k && k.map && k.map.size && ((h = ic(k.map, e)) && (d += 'doc.index.get("' + Z(g) + '").map=new Map([' + h + "]);"), k.ctx && k.ctx.size)) {
        h = "";
        k = y(k.ctx.entries());
        for (var l = k.next(); !l.done; l = k.next()) {
          var m = l.value;
          l = m[0];
          if (m = ic(m[1], e)) {
            m = "new Map([" + m + "])", m = '["' + Z(l) + '",' + m + "]", h += (h ? "," : "") + m;
          }
        }
        h && (d += 'doc.index.get("' + Z(g) + '").ctx=new Map([' + h + "]);");
      }
    }
  }
  if (this.tag && this.tagfield) {
    for (f = 0; f < this.tagfield.length; f++) {
      if (g = this.tagfield[f], (h = this.tag.get(g)) && h.size) {
        l = h;
        h = e;
        h = h === void 0 ? "string" : h;
        k = "";
        l = y(l.entries());
        for (m = l.next(); !m.done; m = l.next()) {
          var p = m.value;
          m = p[0];
          p = p[1];
          for (var n = "", q = 0; q < p.length; q++) {
            n += (n ? "," : "") + (h === "string" ? '"' + Z(p[q]) + '"' : p[q]);
          }
          k += (k ? "," : "") + '["' + Z(m) + '",[' + n + "]]";
        }
        (h = k) && (d += 'doc.tag.set("' + Z(g) + '",new Map([' + h + "]));");
      }
    }
  }
  if (this.store && this.store.size) {
    e = "";
    f = y(this.store.entries());
    for (g = f.next(); !g.done; g = f.next()) {
      h = g.value, g = h[0], h = JSON.stringify(h[1]), e += (e ? "," : "") + "[" + (typeof g === "string" ? '"' + Z(g) + '"' : g) + "," + h + "]";
    }
    e && (d += "doc.store=new Map([" + e + "]);");
  }
  if (c) {
    e = this._cfgKey || this.key || "id";
    c = "";
    for (f = 0; f < this.field.length; f++) {
      g = this.field[f], h = (h = this.index.get(g)) ? ac(h).slice(1, -1) : "", c += (c ? "," : "") + '{field:"' + g + '"' + (h ? "," + h : "") + "}";
    }
    e = ['id:"' + e + '"'];
    c && e.push("index:[" + c + "]");
    if (this.tagfield && this.tagfield.length) {
      c = "";
      for (f = 0; f < this.tagfield.length; f++) {
        c += (c ? "," : "") + '{field:"' + this.tagfield[f] + '"}';
      }
      e.push("tag:[" + c + "]");
    }
    this.store !== null && e.push("store:true");
    d = "const {Document,Charset}=FlexSearch;const doc=new Document({document:{" + (e.join(",") + "}});") + d + "return doc;";
    a = a ? "function inject(FlexSearch){" + d + "}" : d;
    return b ? jc(a) : a;
  }
  a = a ? "function inject(doc){" + d + "}" : d;
  return b ? jc(a) : a;
}
function Nb(a) {
  a = a === void 0 ? !1 : a;
  var b = this, c, d;
  return ya(function(e) {
    if (e.h == 1) {
      return c = new Map(), J(e, Lb.call(b, function(f, g) {
        c.set(f, g);
        return null;
      }, null, -1, 0, !0), 2);
    }
    d = JSON.stringify([].concat(ba(c)));
    return e.return(a ? jc(d) : d);
  });
}
function Ob(a, b) {
  b = b === void 0 ? !1 : b;
  var c = this, d, e;
  return ya(function(f) {
    if (f.h == 1) {
      d = "";
      if (!b) {
        if (a === null) {
          throw new TypeError("Import source must not be null.");
        }
        d = typeof a === "string" ? a : (new TextDecoder()).decode(a);
        f.h = 2;
        return;
      }
      if (typeof a === "string" || !a) {
        throw new TypeError("Compressed import expects a Uint8Array source.");
      }
      return J(f, kc(a), 3);
    }
    f.h != 2 && (d = f.A);
    e = JSON.parse(d);
    return f.return(Mb.call(c, e));
  });
}
function jc(a) {
  var b, c, d, e, f, g;
  return ya(function(h) {
    switch(h.h) {
      case 1:
        return b = new CompressionStream("gzip"), c = b.writable.getWriter(), d = new TextEncoder(), e = (new Response(b.readable)).arrayBuffer(), h.D = 2, J(h, c.write(d.encode(a)), 4);
      case 4:
        return J(h, c.close(), 5);
      case 5:
        h.h = 3;
        h.D = 0;
        break;
      case 2:
        throw f = pa(h), e.catch(function() {
        }), f;
      case 3:
        return g = Uint8Array, J(h, e, 6);
      case 6:
        return h.return(new g(h.A));
    }
  });
}
function kc(a) {
  var b, c, d, e, f, g;
  return ya(function(h) {
    switch(h.h) {
      case 1:
        return b = new DecompressionStream("gzip"), c = b.writable.getWriter(), d = (new Response(b.readable)).arrayBuffer(), h.D = 2, J(h, c.write(a), 4);
      case 4:
        return J(h, c.close(), 5);
      case 5:
        h.h = 3;
        h.D = 0;
        break;
      case 2:
        throw e = pa(h), d.catch(function() {
        }), e;
      case 3:
        return f = new TextDecoder(), g = f.decode, J(h, d, 6);
      case 6:
        return h.return(g.call(f, h.A));
    }
  });
}
;gb.prototype.remove = function(a, b) {
  var c = this.reg.size && (this.fastupdate ? this.reg.get(a) : this.reg.has(a));
  if (c) {
    if (this.fastupdate) {
      for (var d = 0, e = void 0, f = void 0; d < c.length; d++) {
        if ((e = c[d]) && (f = e.length)) {
          if (e[f - 1] === a) {
            e.pop();
          } else {
            var g = e.indexOf(a);
            g >= 0 && e.splice(g, 1);
          }
        }
      }
    } else {
      lc(this.map, a), this.depth && lc(this.ctx, a);
    }
    b || this.reg.delete(a);
  }
  this.db && (this.commit_task.push({del:a}), this.$ && mc(this));
  this.cache && this.cache.remove(a);
  return this;
};
function lc(a, b) {
  var c = 0, d = typeof b === "undefined";
  if (a.constructor === Array) {
    for (var e = 0, f = void 0, g, h = void 0; e < a.length; e++) {
      if ((f = a[e]) && f.length) {
        if (d) {
          return 1;
        }
        g = f.indexOf(b);
        if (g >= 0) {
          if (f.length > 1) {
            return f.splice(g, 1), 1;
          }
          delete a[e];
          if (c) {
            return 1;
          }
          h = 1;
        } else {
          if (h) {
            return 1;
          }
          c++;
        }
      }
    }
  } else {
    for (d = y(a.entries()), e = d.next(); !e.done; e = d.next()) {
      e = e.value, f = e[0], lc(e[1], b) ? c++ : a.delete(f);
    }
  }
  return c;
}
;var nc = {memory:{resolution:1}, performance:{resolution:3, fastupdate:!0, context:{depth:1, resolution:1}}, match:{tokenize:"full"}, score:{resolution:9, context:{depth:2, resolution:3}}};
gb.prototype.add = function(a, b, c, d) {
  if (b && (a || a === 0)) {
    if (!d && !c && this.reg.has(a)) {
      return this.update(a, b);
    }
    d = this.depth;
    b = this.encoder.encode(b, !d);
    var e = b.length;
    if (e) {
      for (var f = R(), g = R(), h = this.resolution, k = 0; k < e; k++) {
        var l = b[this.rtl ? e - 1 - k : k], m = l.length;
        if (m && (d || !g[l])) {
          var p = this.score ? this.score(b, l, k, null, 0) : oc(h, e, k), n = "";
          switch(this.tokenize) {
            case "tolerant":
              pc(this, g, l, p, a, c);
              if (m > 2) {
                for (var q = 1, t, u; q < m - 1; q++) {
                  n = l.charAt(q), t = l.charAt(q + 1), t = l.substring(0, q) + t, u = l.substring(q + 2), n = t + n + u, pc(this, g, n, p, a, c), n = t + u, pc(this, g, n, p, a, c);
                }
                pc(this, g, l.substring(0, l.length - 1), p, a, c);
              }
              break;
            case "full":
              if (m > 2) {
                for (p = 0; p < m; p++) {
                  for (q = m; q > p; q--) {
                    n = l.substring(p, q), t = this.rtl ? m - 1 - p : p, t = this.score ? this.score(b, l, k, n, t) : oc(h, e, k, m, t), pc(this, g, n, t, a, c);
                  }
                }
                break;
              }
            case "bidirectional":
            case "reverse":
              if (m > 1) {
                for (q = m - 1; q > 0; q--) {
                  n = l[this.rtl ? m - 1 - q : q] + n, t = this.score ? this.score(b, l, k, n, q) : oc(h, e, k, m, q), pc(this, g, n, t, a, c);
                }
                n = "";
              }
            case "forward":
              if (m > 1) {
                for (q = 0; q < m; q++) {
                  n += l[this.rtl ? m - 1 - q : q], pc(this, g, n, p, a, c);
                }
                break;
              }
            default:
              if (pc(this, g, l, p, a, c), d && e > 1 && k < e - 1) {
                for (m = this.resolution_ctx, n = l, p = Math.min(d + 1, this.rtl ? k + 1 : e - k), q = 1; q < p; q++) {
                  l = b[this.rtl ? e - 1 - k - q : k + q], t = this.bidirectional && l > n, u = this.score ? this.score(b, n, k, l, q - 1) : oc(m + (e / 2 > m ? 0 : 1), e, k, p - 1, q - 1), pc(this, f, t ? n : l, u, a, c, t ? l : n);
                }
              }
          }
        }
      }
      this.fastupdate || this.reg.add(a);
    }
  }
  this.db && (this.commit_task.push(c ? {ins:a} : {del:a}), this.$ && mc(this));
  return this;
};
function pc(a, b, c, d, e, f, g) {
  var h;
  if (!(h = b[c]) || g && !h[g]) {
    if (g) {
      b = h || (b[c] = R());
      b[g] = 1;
      var k = a.ctx;
      (h = k.get(g)) ? k = h : k.set(g, k = a.keystore ? new W(a.keystore) : new Map());
    } else {
      k = a.map, b[c] = 1;
    }
    (h = k.get(c)) ? k = h : k.set(c, k = h = []);
    if (f) {
      for (c = 0; c < h.length; c++) {
        if ((b = h[c]) && b.includes(e)) {
          if (c <= d) {
            return;
          }
          b.splice(b.indexOf(e), 1);
          a.fastupdate && (c = a.reg.get(e)) && c.splice(c.indexOf(b), 1);
          break;
        }
      }
    }
    k = k[d] || (k[d] = []);
    k.push(e);
    if (k.length === 2147483647) {
      b = new Xa(k);
      if (a.fastupdate) {
        for (c = y(a.reg.values()), f = c.next(); !f.done; f = c.next()) {
          f = f.value, f.includes(k) && (f[f.indexOf(k)] = b);
        }
      }
      h[d] = k = b;
    }
    a.fastupdate && ((d = a.reg.get(e)) ? d.push(k) : a.reg.set(e, [k]));
  }
}
function oc(a, b, c, d, e) {
  return c && a > 1 ? b + (d || 0) <= a ? c + (e || 0) : (a - 1) / (b + (d || 0)) * (c + (e || 0)) + 1 | 0 : 0;
}
;gb.prototype.search = function(a, b, c) {
  c || (b || typeof a !== "object" ? typeof b === "object" && (c = b, b = 0) : (c = a, a = ""));
  if (c && c.cache) {
    return c.cache = !1, a = this.searchCache(a, b, c), c.cache = !0, a;
  }
  var d = [], e = 0, f;
  if (c) {
    a = c.query || a;
    b = c.limit || b;
    e = c.offset || 0;
    var g = c.context;
    var h = c.suggest;
    var k = (f = c.resolve) && c.enrich;
    var l = c.boost;
    var m = c.resolution;
    var p = this.db && c.tag;
  }
  typeof f === "undefined" && (f = this.resolve);
  g = this.depth && g !== !1;
  var n = this.encoder.encode(a, !g);
  var q = n.length;
  b = b || (f ? 100 : 0);
  if (q === 1) {
    return qc.call(this, n[0], "", b, e, f, k, p);
  }
  if (q === 2 && g && !h) {
    return qc.call(this, n[1], n[0], b, e, f, k, p);
  }
  var t = R(), u = 0;
  if (g) {
    var w = n[0];
    u = 1;
  }
  m || m === 0 || (m = w ? this.resolution_ctx : this.resolution);
  if (this.db) {
    if (this.db.search && (c = this.db.search(this, n, b, e, h, f, k, p), c !== !1)) {
      return c;
    }
    var B = this;
    return function() {
      var z, C;
      return ya(function(D) {
        switch(D.h) {
          case 1:
            C = z = void 0;
          case 2:
            if (!(u < q)) {
              D.h = 4;
              break;
            }
            C = n[u];
            if (!C || t[C]) {
              D.h = 5;
              break;
            }
            t[C] = 1;
            return J(D, rc(B, C, w, 0, 0, !1, !1), 6);
          case 6:
            z = D.A;
            if (z = sc(z, d, h, m)) {
              d = z;
              D.h = 4;
              break;
            }
            w && (h && z && d.length || (w = C));
          case 5:
            h && w && u === q - 1 && !d.length && (m = B.resolution, w = "", u = -1, t = R());
            u++;
            D.h = 2;
            break;
          case 4:
            return D.return(tc(d, m, b, e, h, l, f));
        }
      });
    }();
  }
  for (a = c = void 0; u < q; u++) {
    if ((a = n[u]) && !t[a]) {
      t[a] = 1;
      c = rc(this, a, w, 0, 0, !1, !1);
      if (c = sc(c, d, h, m)) {
        d = c;
        break;
      }
      w && (h && c && d.length || (w = a));
    }
    h && w && u === q - 1 && !d.length && (m = this.resolution, w = "", u = -1, t = R());
  }
  return tc(d, m, b, e, h, l, f);
};
function tc(a, b, c, d, e, f, g) {
  var h = a.length, k = a;
  if (h > 1) {
    k = Cb(a, b, c, d, e, f, g);
  } else if (h === 1) {
    return g ? ub.call(null, a[0], c, d) : new Y(a[0], this);
  }
  return g ? k : new Y(k, this);
}
function qc(a, b, c, d, e, f, g) {
  a = rc(this, a, b, c, d, e, f, g);
  return this.db ? a.then(function(h) {
    return e ? h || [] : new Y(h, this);
  }) : a && a.length ? e ? ub.call(this, a, c, d) : new Y(a, this) : e ? [] : new Y([], this);
}
function sc(a, b, c, d) {
  var e = [];
  if (a && a.length) {
    if (a.length <= d) {
      b.push(a);
      return;
    }
    for (var f = 0, g; f < d; f++) {
      if (g = a[f]) {
        e[f] = g;
      }
    }
    if (e.length) {
      b.push(e);
      return;
    }
  }
  if (!c) {
    return e;
  }
}
function rc(a, b, c, d, e, f, g, h) {
  var k;
  c && (k = a.bidirectional && b > c) && (k = c, c = b, b = k);
  if (a.db) {
    return a.db.get(b, c, d, e, f, g, h);
  }
  a = c ? (a = a.ctx.get(c)) && a.get(b) : a.map.get(b);
  return a;
}
;function gb(a, b) {
  if (!this || this.constructor !== gb) {
    return new gb(a);
  }
  if (a) {
    var c = T(a) ? a : a.preset;
    c && (nc[c] || console.warn("Preset not found: " + c), a = Object.assign({}, nc[c], a));
  } else {
    a = {};
  }
  c = a.context;
  var d = c === !0 ? {depth:1} : c || {}, e = T(a.encoder) ? Va[a.encoder] : a.encode || a.encoder || {};
  this.encoder = e.encode ? e : typeof e === "object" ? new La(e) : {encode:e};
  this._encoderOpt = a.encoder || a.encode || null;
  this.resolution = a.resolution || 9;
  this.tokenize = c = (c = a.tokenize) && c !== "default" && c !== "exact" && c || "strict";
  this.depth = c === "strict" && d.depth || 0;
  this.bidirectional = d.bidirectional !== !1;
  this.fastupdate = !!a.fastupdate;
  this.score = a.score || null;
  d && d.depth && this.tokenize !== "strict" && console.warn('Context-Search could not applied, because it is just supported when using the tokenizer "strict".');
  (c = a.keystore || 0) && (this.keystore = c);
  this.map = c ? new W(c) : new Map();
  this.ctx = c ? new W(c) : new Map();
  this.reg = b || (this.fastupdate ? c ? new W(c) : new Map() : c ? new $a(c) : new Set());
  this.resolution_ctx = d.resolution || 3;
  this.rtl = e.rtl || a.rtl || !1;
  this.cache = (c = a.cache || null) && new Oa(c);
  this.resolve = a.resolve !== !1;
  if (c = a.db) {
    this.db = this.mount(c);
  }
  this.$ = a.commit !== !1;
  this.commit_task = [];
  this.commit_timer = null;
  this.priority = a.priority || 4;
}
v = gb.prototype;
v.mount = function(a) {
  this.commit_timer && (clearTimeout(this.commit_timer), this.commit_timer = null);
  return a.mount(this);
};
v.commit = function() {
  this.commit_timer && (clearTimeout(this.commit_timer), this.commit_timer = null);
  return this.db.commit(this);
};
v.destroy = function() {
  this.commit_timer && (clearTimeout(this.commit_timer), this.commit_timer = null);
  return this.db.destroy();
};
function mc(a) {
  a.commit_timer || (a.commit_timer = setTimeout(function() {
    a.commit_timer = null;
    a.db.commit(a);
  }, 1));
}
v.clear = function() {
  this.map.clear();
  this.ctx.clear();
  this.reg.clear();
  this.cache && this.cache.clear();
  return this.db ? (this.commit_timer && clearTimeout(this.commit_timer), this.commit_timer = null, this.commit_task = [], this.db.clear()) : this;
};
v.append = function(a, b) {
  return this.add(a, b, !0);
};
v.contain = function(a) {
  return this.db ? this.db.has(a) : this.reg.has(a);
};
v.update = function(a, b) {
  var c = this, d = this.remove(a);
  return d && d.then ? d.then(function() {
    return c.add(a, b);
  }) : this.add(a, b);
};
v.cleanup = function() {
  if (!this.fastupdate) {
    return console.info('Cleanup the index isn\'t required when not using "fastupdate".'), this;
  }
  lc(this.map);
  this.depth && lc(this.ctx);
  return this;
};
v.searchCache = Na;
v.export = fc;
v.import = hc;
v.exportIndexBulk = function(a) {
  a = a === void 0 ? !1 : a;
  var b = this, c, d;
  return ya(function(e) {
    if (e.h == 1) {
      return c = new Map(), J(e, fc.call(b, function(f, g) {
        c.set(f, g);
        return null;
      }, null, 0, 0, !0), 2);
    }
    d = JSON.stringify([].concat(ba(c)));
    return e.return(a ? jc(d) : d);
  });
};
v.importIndexBulk = function(a, b) {
  b = b === void 0 ? !1 : b;
  var c = this, d, e;
  return ya(function(f) {
    if (f.h == 1) {
      d = "";
      if (!b) {
        if (a === null) {
          throw new TypeError("Import source must not be null.");
        }
        d = typeof a === "string" ? a : (new TextDecoder()).decode(a);
        f.h = 2;
        return;
      }
      if (typeof a === "string" || !a) {
        throw new TypeError("Compressed import expects a Uint8Array source.");
      }
      return J(f, kc(a), 3);
    }
    f.h != 2 && (d = f.A);
    e = JSON.parse(d);
    return f.return(hc.call(c, e));
  });
};
v.serialize = function(a, b) {
  a = a === void 0 ? !0 : a;
  b = b === void 0 ? !1 : b;
  var c = "", d = "", e = "";
  if (this.reg.size) {
    var f;
    d = y(this.reg.keys());
    for (var g = d.next(); !g.done; g = d.next()) {
      g = g.value, f || (f = typeof g), c += (c ? "," : "") + (f === "string" ? '"' + Z(g) + '"' : g);
    }
    c = "index.reg=new Set([" + c + "]);";
    d = ic(this.map, f);
    d = "index.map=new Map([" + d + "]);";
    g = y(this.ctx.entries());
    for (var h = g.next(); !h.done; h = g.next()) {
      var k = h.value;
      h = k[0];
      k = ic(k[1], f);
      k = "new Map([" + k + "])";
      k = '["' + Z(h) + '",' + k + "]";
      e += (e ? "," : "") + k;
    }
    e = "index.ctx=new Map([" + e + "]);";
  }
  return b ? (b = "const {Index,Charset}=FlexSearch;const index=new Index(" + ac(this) + ");" + c + d + e + "return index;", a ? "function inject(FlexSearch){" + b + "}" : b) : a ? "function inject(index){" + c + d + e + "}" : c + d + e;
};
hb(gb.prototype);
var uc = typeof window !== "undefined" && (window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB), vc = ["map", "ctx", "tag", "reg", "cfg"], wc = R();
function xc(a, b) {
  b = b === void 0 ? {} : b;
  if (!this || this.constructor !== xc) {
    return new xc(a, b);
  }
  typeof a === "object" && (b = a, a = a.name);
  a || console.info("Default storage space was used, because a name was not passed.");
  this.id = "flexsearch" + (a ? ":" + a.toLowerCase().replace(/[^a-z0-9_\-]/g, "") : "");
  this.field = b.field ? b.field.toLowerCase().replace(/[^a-z0-9_\-]/g, "") : "";
  this.type = b.type;
  this.fastupdate = this.support_tag_search = !1;
  this.db = null;
  this.h = {};
}
v = xc.prototype;
v.mount = function(a) {
  if (a.index) {
    return a.mount(this);
  }
  a.db = this;
  return this.open();
};
v.open = function() {
  if (this.db) {
    return this.db;
  }
  var a = this;
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
  wc[a.id] || (wc[a.id] = []);
  wc[a.id].push(a.field);
  var b = uc.open(a.id, 1);
  b.onupgradeneeded = function() {
    for (var c = a.db = this.result, d = 0, e; d < vc.length; d++) {
      e = vc[d];
      for (var f = 0, g; f < wc[a.id].length; f++) {
        g = wc[a.id][f], c.objectStoreNames.contains(e + (e !== "reg" ? g ? ":" + g : "" : "")) || c.createObjectStore(e + (e !== "reg" ? g ? ":" + g : "" : ""));
      }
    }
  };
  return a.db = yc(b, function(c) {
    a.db = c;
    a.db.onversionchange = function() {
      a.close();
    };
  });
};
v.close = function() {
  this.db && this.db.close();
  this.db = null;
};
v.destroy = function() {
  var a = uc.deleteDatabase(this.id);
  return yc(a);
};
v.clear = function() {
  for (var a = [], b = 0, c; b < vc.length; b++) {
    c = vc[b];
    for (var d = 0, e; d < wc[this.id].length; d++) {
      e = wc[this.id][d], a.push(c + (c !== "reg" ? e ? ":" + e : "" : ""));
    }
  }
  b = this.db.transaction(a, "readwrite");
  for (c = 0; c < a.length; c++) {
    b.objectStore(a[c]).clear();
  }
  return yc(b);
};
v.get = function(a, b, c, d, e, f) {
  c = c === void 0 ? 0 : c;
  d = d === void 0 ? 0 : d;
  e = e === void 0 ? !0 : e;
  f = f === void 0 ? !1 : f;
  a = this.db.transaction((b ? "ctx" : "map") + (this.field ? ":" + this.field : ""), "readonly").objectStore((b ? "ctx" : "map") + (this.field ? ":" + this.field : "")).get(b ? b + ":" + a : a);
  var g = this;
  return yc(a).then(function(h) {
    var k = [];
    if (!h || !h.length) {
      return k;
    }
    if (e) {
      if (!c && !d && h.length === 1) {
        return h[0];
      }
      for (var l = 0, m = void 0; l < h.length; l++) {
        if ((m = h[l]) && m.length) {
          if (d >= m.length) {
            d -= m.length;
          } else {
            for (var p = c ? d + Math.min(m.length - d, c) : m.length, n = d; n < p; n++) {
              k.push(m[n]);
            }
            d = 0;
            if (k.length === c) {
              break;
            }
          }
        }
      }
      return f ? g.enrich(k) : k;
    }
    return h;
  });
};
v.tag = function(a, b, c, d) {
  b = b === void 0 ? 0 : b;
  c = c === void 0 ? 0 : c;
  d = d === void 0 ? !1 : d;
  a = this.db.transaction("tag" + (this.field ? ":" + this.field : ""), "readonly").objectStore("tag" + (this.field ? ":" + this.field : "")).get(a);
  var e = this;
  return yc(a).then(function(f) {
    if (!f || !f.length || c >= f.length) {
      return [];
    }
    if (!b && !c) {
      return f;
    }
    f = f.slice(c, c + b);
    return d ? e.enrich(f) : f;
  });
};
v.enrich = function(a) {
  typeof a !== "object" && (a = [a]);
  for (var b = this.db.transaction("reg", "readonly").objectStore("reg"), c = [], d = 0; d < a.length; d++) {
    c[d] = yc(b.get(a[d]));
  }
  return Promise.all(c).then(function(e) {
    for (var f = 0; f < e.length; f++) {
      e[f] = {id:a[f], doc:e[f] ? JSON.parse(e[f]) : null};
    }
    return e;
  });
};
v.has = function(a) {
  a = this.db.transaction("reg", "readonly").objectStore("reg").getKey(a);
  return yc(a).then(function(b) {
    return !!b;
  });
};
v.search = null;
v.info = function() {
};
v.transaction = function(a, b, c) {
  a += a !== "reg" ? this.field ? ":" + this.field : "" : "";
  var d = this.h[a + ":" + b];
  if (d) {
    return c.call(this, d);
  }
  var e = this.db.transaction(a, b);
  this.h[a + ":" + b] = d = e.objectStore(a);
  var f = c.call(this, d);
  this.h[a + ":" + b] = null;
  return yc(e).finally(function() {
    return f;
  });
};
v.commit = function(a) {
  var b = this, c, d, e, f;
  return ya(function(g) {
    switch(g.h) {
      case 1:
        c = a.commit_task;
        d = [];
        a.commit_task = [];
        e = 0;
        for (f = void 0; e < c.length; e++) {
          f = c[e], f.del && d.push(f.del);
        }
        if (!d.length) {
          g.h = 2;
          break;
        }
        return J(g, b.remove(d), 2);
      case 2:
        return a.reg.size ? J(g, b.transaction("map", "readwrite", function(h) {
          for (var k = y(a.map), l = k.next(), m = {}; !l.done; m = {N:void 0, W:void 0}, l = k.next()) {
            l = l.value, m.W = l[0], m.N = l[1], m.N.length && (h.get(m.W).onsuccess = function(p) {
              return function() {
                var n = this.result, q;
                if (n && n.length) {
                  for (var t = Math.max(n.length, p.N.length), u = 0, w; u < t; u++) {
                    if ((w = p.N[u]) && w.length) {
                      if ((q = n[u]) && q.length) {
                        for (var B = 0; B < w.length; B++) {
                          q.push(w[B]);
                        }
                      } else {
                        n[u] = w;
                      }
                      q = 1;
                    }
                  }
                } else {
                  n = p.N, q = 1;
                }
                q && h.put(n, p.W);
              };
            }(m));
          }
        }), 4) : g.return();
      case 4:
        return J(g, b.transaction("ctx", "readwrite", function(h) {
          for (var k = y(a.ctx), l = k.next(), m = {}; !l.done; m = {V:void 0}, l = k.next()) {
            l = l.value;
            m.V = l[0];
            l = y(l[1]);
            for (var p = l.next(), n = {}; !p.done; n = {O:void 0, X:void 0}, p = l.next()) {
              p = p.value, n.X = p[0], n.O = p[1], n.O.length && (h.get(m.V + ":" + n.X).onsuccess = function(q, t) {
                return function() {
                  var u = this.result, w;
                  if (u && u.length) {
                    for (var B = Math.max(u.length, q.O.length), z = 0, C; z < B; z++) {
                      if ((C = q.O[z]) && C.length) {
                        if ((w = u[z]) && w.length) {
                          for (var D = 0; D < C.length; D++) {
                            w.push(C[D]);
                          }
                        } else {
                          u[z] = C;
                        }
                        w = 1;
                      }
                    }
                  } else {
                    u = q.O, w = 1;
                  }
                  w && h.put(u, t.V + ":" + q.X);
                };
              }(n, m));
            }
          }
        }), 5);
      case 5:
        if (a.store) {
          return J(g, b.transaction("reg", "readwrite", function(h) {
            for (var k = y(a.store), l = k.next(); !l.done; l = k.next()) {
              var m = l.value;
              l = m[0];
              m = m[1];
              h.put(typeof m === "object" ? JSON.stringify(m) : 1, l);
            }
          }), 7);
        }
        if (a.bypass) {
          g.h = 7;
          break;
        }
        return J(g, b.transaction("reg", "readwrite", function(h) {
          for (var k = y(a.reg.keys()), l = k.next(); !l.done; l = k.next()) {
            h.put(1, l.value);
          }
        }), 7);
      case 7:
        if (!a.tag) {
          g.h = 11;
          break;
        }
        return J(g, b.transaction("tag", "readwrite", function(h) {
          for (var k = y(a.tag), l = k.next(), m = {}; !l.done; m = {S:void 0, Z:void 0}, l = k.next()) {
            l = l.value, m.Z = l[0], m.S = l[1], m.S.length && (h.get(m.Z).onsuccess = function(p) {
              return function() {
                var n = this.result;
                n = n && n.length ? n.concat(p.S) : p.S;
                h.put(n, p.Z);
              };
            }(m));
          }
        }), 11);
      case 11:
        a.map.clear(), a.ctx.clear(), a.tag && a.tag.clear(), a.store && a.store.clear(), a.document || a.reg.clear(), g.h = 0;
    }
  });
};
function zc(a, b, c) {
  for (var d = a.value, e, f = 0, g = 0, h; g < d.length; g++) {
    if (h = c ? d : d[g]) {
      for (var k = 0, l; k < b.length; k++) {
        if (l = b[k], l = h.indexOf(l), l >= 0) {
          if (e = 1, h.length > 1) {
            h.splice(l, 1);
          } else {
            d[g] = [];
            break;
          }
        }
      }
      f += h.length;
    }
    if (c) {
      break;
    }
  }
  f ? e && a.update(d) : a.delete();
  a.continue();
}
v.remove = function(a) {
  typeof a !== "object" && (a = [a]);
  return Promise.all([this.transaction("map", "readwrite", function(b) {
    b.openCursor().onsuccess = function() {
      var c = this.result;
      c && zc(c, a);
    };
  }), this.transaction("ctx", "readwrite", function(b) {
    b.openCursor().onsuccess = function() {
      var c = this.result;
      c && zc(c, a);
    };
  }), this.transaction("tag", "readwrite", function(b) {
    b.openCursor().onsuccess = function() {
      var c = this.result;
      c && zc(c, a, !0);
    };
  }), this.transaction("reg", "readwrite", function(b) {
    for (var c = 0; c < a.length; c++) {
      b.delete(a[c]);
    }
  })]);
};
function yc(a, b) {
  return new Promise(function(c, d) {
    a.onsuccess = a.oncomplete = function() {
      b && b(this.result);
      b = null;
      c(this.result);
    };
    a.onerror = a.onblocked = d;
    a = null;
  });
}
;var Ac = {Index:gb, Charset:Va, Encoder:La, Document:rb, Worker:ob, Resolver:Y, IndexedDB:xc, compress:jc, decompress:kc, Language:{}}, Bc = typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : self, Cc;
(Cc = Bc.define) && Cc.amd ? Cc([], function() {
  return Ac;
}) : typeof Bc.exports === "object" ? Bc.exports = Ac : Bc.FlexSearch = Ac;
}(this||self));
