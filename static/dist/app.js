function sh(b) {
  return b && b.__esModule && Object.prototype.hasOwnProperty.call(b, "default") ? b.default : b;
}
var _o = { exports: {} }, J = {};
var Pd;
function mh() {
  if (Pd) return J;
  Pd = 1;
  var b = /* @__PURE__ */ Symbol.for("react.transitional.element"), O = /* @__PURE__ */ Symbol.for("react.portal"), D = /* @__PURE__ */ Symbol.for("react.fragment"), v = /* @__PURE__ */ Symbol.for("react.strict_mode"), U = /* @__PURE__ */ Symbol.for("react.profiler"), N = /* @__PURE__ */ Symbol.for("react.consumer"), V = /* @__PURE__ */ Symbol.for("react.context"), k = /* @__PURE__ */ Symbol.for("react.forward_ref"), ft = /* @__PURE__ */ Symbol.for("react.suspense"), I = /* @__PURE__ */ Symbol.for("react.memo"), q = /* @__PURE__ */ Symbol.for("react.lazy"), S = /* @__PURE__ */ Symbol.for("react.activity"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), F = Symbol.iterator;
  function dt(s) {
    return s === null || typeof s != "object" ? null : (s = F && s[F] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var At = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, G = Object.assign, P = {};
  function H(s, p, x) {
    this.props = s, this.context = p, this.refs = P, this.updater = x || At;
  }
  H.prototype.isReactComponent = {}, H.prototype.setState = function(s, p) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, p, "setState");
  }, H.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function Ct() {
  }
  Ct.prototype = H.prototype;
  function Bt(s, p, x) {
    this.props = s, this.context = p, this.refs = P, this.updater = x || At;
  }
  var Vt = Bt.prototype = new Ct();
  Vt.constructor = Bt, G(Vt, H.prototype), Vt.isPureReactComponent = !0;
  var z = Array.isArray;
  function Y() {
  }
  var lt = { H: null, A: null, T: null, S: null }, Yt = Object.prototype.hasOwnProperty;
  function pt(s, p, x) {
    var Q = x.ref;
    return {
      $$typeof: b,
      type: s,
      key: p,
      ref: Q !== void 0 ? Q : null,
      props: x
    };
  }
  function Mt(s, p) {
    return pt(s.type, p, s.props);
  }
  function Dt(s) {
    return typeof s == "object" && s !== null && s.$$typeof === b;
  }
  function Ql(s) {
    var p = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(x) {
      return p[x];
    });
  }
  var Fe = /\/+/g;
  function Lt(s, p) {
    return typeof s == "object" && s !== null && s.key != null ? Ql("" + s.key) : p.toString(36);
  }
  function C(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(Y, Y) : (s.status = "pending", s.then(
          function(p) {
            s.status === "pending" && (s.status = "fulfilled", s.value = p);
          },
          function(p) {
            s.status === "pending" && (s.status = "rejected", s.reason = p);
          }
        )), s.status) {
          case "fulfilled":
            return s.value;
          case "rejected":
            throw s.reason;
        }
    }
    throw s;
  }
  function L(s, p, x, Q, it) {
    var ot = typeof s;
    (ot === "undefined" || ot === "boolean") && (s = null);
    var st = !1;
    if (s === null) st = !0;
    else
      switch (ot) {
        case "bigint":
        case "string":
        case "number":
          st = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case b:
            case O:
              st = !0;
              break;
            case q:
              return st = s._init, L(
                st(s._payload),
                p,
                x,
                Q,
                it
              );
          }
      }
    if (st)
      return it = it(s), st = Q === "" ? "." + Lt(s, 0) : Q, z(it) ? (x = "", st != null && (x = st.replace(Fe, "$&/") + "/"), L(it, p, x, "", function(ee) {
        return ee;
      })) : it != null && (Dt(it) && (it = Mt(
        it,
        x + (it.key == null || s && s.key === it.key ? "" : ("" + it.key).replace(
          Fe,
          "$&/"
        ) + "/") + st
      )), p.push(it)), 1;
    st = 0;
    var j = Q === "" ? "." : Q + ":";
    if (z(s))
      for (var w = 0; w < s.length; w++)
        Q = s[w], ot = j + Lt(Q, w), st += L(
          Q,
          p,
          x,
          ot,
          it
        );
    else if (w = dt(s), typeof w == "function")
      for (s = w.call(s), w = 0; !(Q = s.next()).done; )
        Q = Q.value, ot = j + Lt(Q, w++), st += L(
          Q,
          p,
          x,
          ot,
          it
        );
    else if (ot === "object") {
      if (typeof s.then == "function")
        return L(
          C(s),
          p,
          x,
          Q,
          it
        );
      throw p = String(s), Error(
        "Objects are not valid as a React child (found: " + (p === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : p) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return st;
  }
  function K(s, p, x) {
    if (s == null) return s;
    var Q = [], it = 0;
    return L(s, Q, "", "", function(ot) {
      return p.call(x, ot, it++);
    }), Q;
  }
  function Tt(s) {
    if (s._status === -1) {
      var p = s._result, x = p();
      x.then(
        function(Q) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = Q, x.status === void 0 && (x.status = "fulfilled", x.value = Q));
        },
        function(Q) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = Q, x.status === void 0 && (x.status = "rejected", x.reason = Q));
        }
      ), s._status === -1 && (s._status = 0, s._result = x);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var vt = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var p = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(p)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  };
  function ql(s) {
    var p = lt.T, x = {};
    x.types = p !== null ? p.types : null, lt.T = x;
    try {
      var Q = s(), it = lt.S;
      it !== null && it(x, Q), typeof Q == "object" && Q !== null && typeof Q.then == "function" && Q.then(Y, vt);
    } catch (ot) {
      vt(ot);
    } finally {
      p !== null && x.types !== null && (p.types = x.types), lt.T = p;
    }
  }
  function le(s) {
    var p = lt.T;
    if (p !== null) {
      var x = p.types;
      x === null ? p.types = [s] : x.indexOf(s) === -1 && x.push(s);
    } else ql(le.bind(null, s));
  }
  var $e = {
    map: K,
    forEach: function(s, p, x) {
      K(
        s,
        function() {
          p.apply(this, arguments);
        },
        x
      );
    },
    count: function(s) {
      var p = 0;
      return K(s, function() {
        p++;
      }), p;
    },
    toArray: function(s) {
      return K(s, function(p) {
        return p;
      }) || [];
    },
    only: function(s) {
      if (!Dt(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return J.Activity = S, J.Children = $e, J.Component = H, J.Fragment = D, J.Profiler = U, J.PureComponent = Bt, J.StrictMode = v, J.Suspense = ft, J.ViewTransition = B, J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, J.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return lt.H.useMemoCache(s);
    }
  }, J.addTransitionType = le, J.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, J.cacheSignal = function() {
    return null;
  }, J.cloneElement = function(s, p, x) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var Q = G({}, s.props), it = s.key;
    if (p != null)
      for (ot in p.key !== void 0 && (it = "" + p.key), p)
        !Yt.call(p, ot) || ot === "key" || ot === "__self" || ot === "__source" || ot === "ref" && p.ref === void 0 || (Q[ot] = p[ot]);
    var ot = arguments.length - 2;
    if (ot === 1) Q.children = x;
    else if (1 < ot) {
      for (var st = Array(ot), j = 0; j < ot; j++)
        st[j] = arguments[j + 2];
      Q.children = st;
    }
    return pt(s.type, it, Q);
  }, J.createContext = function(s) {
    return s = {
      $$typeof: V,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: N,
      _context: s
    }, s;
  }, J.createElement = function(s, p, x) {
    var Q, it = {}, ot = null;
    if (p != null)
      for (Q in p.key !== void 0 && (ot = "" + p.key), p)
        Yt.call(p, Q) && Q !== "key" && Q !== "__self" && Q !== "__source" && (it[Q] = p[Q]);
    var st = arguments.length - 2;
    if (st === 1) it.children = x;
    else if (1 < st) {
      for (var j = Array(st), w = 0; w < st; w++)
        j[w] = arguments[w + 2];
      it.children = j;
    }
    if (s && s.defaultProps)
      for (Q in st = s.defaultProps, st)
        it[Q] === void 0 && (it[Q] = st[Q]);
    return pt(s, ot, it);
  }, J.createRef = function() {
    return { current: null };
  }, J.forwardRef = function(s) {
    return { $$typeof: k, render: s };
  }, J.isValidElement = Dt, J.lazy = function(s) {
    return {
      $$typeof: q,
      _payload: { _status: -1, _result: s },
      _init: Tt
    };
  }, J.memo = function(s, p) {
    return {
      $$typeof: I,
      type: s,
      compare: p === void 0 ? null : p
    };
  }, J.startTransition = ql, J.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, J.use = function(s) {
    return lt.H.use(s);
  }, J.useActionState = function(s, p, x) {
    return lt.H.useActionState(s, p, x);
  }, J.useCallback = function(s, p) {
    return lt.H.useCallback(s, p);
  }, J.useContext = function(s) {
    return lt.H.useContext(s);
  }, J.useDebugValue = function() {
  }, J.useDeferredValue = function(s, p) {
    return lt.H.useDeferredValue(s, p);
  }, J.useEffect = function(s, p) {
    return lt.H.useEffect(s, p);
  }, J.useEffectEvent = function(s) {
    return lt.H.useEffectEvent(s);
  }, J.useId = function() {
    return lt.H.useId();
  }, J.useImperativeHandle = function(s, p, x) {
    return lt.H.useImperativeHandle(s, p, x);
  }, J.useInsertionEffect = function(s, p) {
    return lt.H.useInsertionEffect(s, p);
  }, J.useLayoutEffect = function(s, p) {
    return lt.H.useLayoutEffect(s, p);
  }, J.useMemo = function(s, p) {
    return lt.H.useMemo(s, p);
  }, J.useOptimistic = function(s, p) {
    return lt.H.useOptimistic(s, p);
  }, J.useReducer = function(s, p, x) {
    return lt.H.useReducer(s, p, x);
  }, J.useRef = function(s) {
    return lt.H.useRef(s);
  }, J.useState = function(s) {
    return lt.H.useState(s);
  }, J.useSyncExternalStore = function(s, p, x) {
    return lt.H.useSyncExternalStore(
      s,
      p,
      x
    );
  }, J.useTransition = function() {
    return lt.H.useTransition();
  }, J.version = "19.3.0", J;
}
var t0;
function Do() {
  return t0 || (t0 = 1, _o.exports = mh()), _o.exports;
}
var St = Do();
const i = /* @__PURE__ */ sh(St);
var po = { exports: {} }, nn = {}, No = { exports: {} }, zo = {};
var l0;
function dh() {
  return l0 || (l0 = 1, (function(b) {
    function O(C, L) {
      var K = C.length;
      C.push(L);
      t: for (; 0 < K; ) {
        var Tt = K - 1 >>> 1, vt = C[Tt];
        if (0 < U(vt, L))
          C[Tt] = L, C[K] = vt, K = Tt;
        else break t;
      }
    }
    function D(C) {
      return C.length === 0 ? null : C[0];
    }
    function v(C) {
      if (C.length === 0) return null;
      var L = C[0], K = C.pop();
      if (K !== L) {
        C[0] = K;
        t: for (var Tt = 0, vt = C.length, ql = vt >>> 1; Tt < ql; ) {
          var le = 2 * (Tt + 1) - 1, $e = C[le], s = le + 1, p = C[s];
          if (0 > U($e, K))
            s < vt && 0 > U(p, $e) ? (C[Tt] = p, C[s] = K, Tt = s) : (C[Tt] = $e, C[le] = K, Tt = le);
          else if (s < vt && 0 > U(p, K))
            C[Tt] = p, C[s] = K, Tt = s;
          else break t;
        }
      }
      return L;
    }
    function U(C, L) {
      var K = C.sortIndex - L.sortIndex;
      return K !== 0 ? K : C.id - L.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      b.unstable_now = function() {
        return N.now();
      };
    } else {
      var V = Date, k = V.now();
      b.unstable_now = function() {
        return V.now() - k;
      };
    }
    var ft = [], I = [], q = 1, S = null, B = 3, F = !1, dt = !1, At = !1, G = !1, P = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, Ct = typeof setImmediate < "u" ? setImmediate : null;
    function Bt(C) {
      for (var L = D(I); L !== null; ) {
        if (L.callback === null) v(I);
        else if (L.startTime <= C)
          v(I), L.sortIndex = L.expirationTime, O(ft, L);
        else break;
        L = D(I);
      }
    }
    function Vt(C) {
      if (At = !1, Bt(C), !dt)
        if (D(ft) !== null)
          dt = !0, z || (z = !0, Dt());
        else {
          var L = D(I);
          L !== null && Lt(Vt, L.startTime - C);
        }
    }
    var z = !1, Y = -1, lt = 5, Yt = -1;
    function pt() {
      return G ? !0 : !(b.unstable_now() - Yt < lt);
    }
    function Mt() {
      if (G = !1, z) {
        var C = b.unstable_now();
        Yt = C;
        var L = !0;
        try {
          t: {
            dt = !1, At && (At = !1, H(Y), Y = -1), F = !0;
            var K = B;
            try {
              l: {
                for (Bt(C), S = D(ft); S !== null && !(S.expirationTime > C && pt()); ) {
                  var Tt = S.callback;
                  if (typeof Tt == "function") {
                    S.callback = null, B = S.priorityLevel;
                    var vt = Tt(
                      S.expirationTime <= C
                    );
                    if (C = b.unstable_now(), typeof vt == "function") {
                      S.callback = vt, Bt(C), L = !0;
                      break l;
                    }
                    S === D(ft) && v(ft), Bt(C);
                  } else v(ft);
                  S = D(ft);
                }
                if (S !== null) L = !0;
                else {
                  var ql = D(I);
                  ql !== null && Lt(
                    Vt,
                    ql.startTime - C
                  ), L = !1;
                }
              }
              break t;
            } finally {
              S = null, B = K, F = !1;
            }
            L = void 0;
          }
        } finally {
          L ? Dt() : z = !1;
        }
      }
    }
    var Dt;
    if (typeof Ct == "function")
      Dt = function() {
        Ct(Mt);
      };
    else if (typeof MessageChannel < "u") {
      var Ql = new MessageChannel(), Fe = Ql.port2;
      Ql.port1.onmessage = Mt, Dt = function() {
        Fe.postMessage(null);
      };
    } else
      Dt = function() {
        P(Mt, 0);
      };
    function Lt(C, L) {
      Y = P(function() {
        C(b.unstable_now());
      }, L);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(C) {
      C.callback = null;
    }, b.unstable_forceFrameRate = function(C) {
      0 > C || 125 < C ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : lt = 0 < C ? Math.floor(1e3 / C) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, b.unstable_next = function(C) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = B;
      }
      var K = B;
      B = L;
      try {
        return C();
      } finally {
        B = K;
      }
    }, b.unstable_requestPaint = function() {
      G = !0;
    }, b.unstable_runWithPriority = function(C, L) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var K = B;
      B = C;
      try {
        return L();
      } finally {
        B = K;
      }
    }, b.unstable_scheduleCallback = function(C, L, K) {
      var Tt = b.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? Tt + K : Tt) : K = Tt, C) {
        case 1:
          var vt = -1;
          break;
        case 2:
          vt = 250;
          break;
        case 5:
          vt = 1073741823;
          break;
        case 4:
          vt = 1e4;
          break;
        default:
          vt = 5e3;
      }
      return vt = K + vt, C = {
        id: q++,
        callback: L,
        priorityLevel: C,
        startTime: K,
        expirationTime: vt,
        sortIndex: -1
      }, K > Tt ? (C.sortIndex = K, O(I, C), D(ft) === null && C === D(I) && (At ? (H(Y), Y = -1) : At = !0, Lt(Vt, K - Tt))) : (C.sortIndex = vt, O(ft, C), dt || F || (dt = !0, z || (z = !0, Dt()))), C;
    }, b.unstable_shouldYield = pt, b.unstable_wrapCallback = function(C) {
      var L = B;
      return function() {
        var K = B;
        B = L;
        try {
          return C.apply(this, arguments);
        } finally {
          B = K;
        }
      };
    };
  })(zo)), zo;
}
var e0;
function vh() {
  return e0 || (e0 = 1, No.exports = dh()), No.exports;
}
var Oo = { exports: {} }, el = {};
var a0;
function yh() {
  if (a0) return el;
  a0 = 1;
  var b = Do();
  function O(q) {
    var S = "https://react.dev/errors/" + q;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        S += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + q + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function D() {
  }
  var v = {
    d: {
      f: D,
      r: function() {
        throw Error(O(522));
      },
      D,
      C: D,
      L: D,
      m: D,
      X: D,
      S: D,
      M: D
    },
    p: 0,
    findDOMNode: null
  }, U = /* @__PURE__ */ Symbol.for("react.portal"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), V = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function k(q, S, B) {
    var F = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: U,
      key: F == null ? null : F === V ? V : "" + F,
      children: q,
      containerInfo: S,
      implementation: B
    };
  }
  var ft = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function I(q, S) {
    if (q === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return el.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = v, el.browser = function(q) {
    return { $$typeof: N, _reason: q };
  }, el.createPortal = function(q, S) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(O(299));
    return k(q, S, null, B);
  }, el.flushSync = function(q) {
    var S = ft.T, B = v.p;
    try {
      if (ft.T = null, v.p = 2, q) return q();
    } finally {
      ft.T = S, v.p = B, v.d.f();
    }
  }, el.preconnect = function(q, S) {
    typeof q == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, v.d.C(q, S));
  }, el.prefetchDNS = function(q) {
    typeof q == "string" && v.d.D(q);
  }, el.preinit = function(q, S) {
    if (typeof q == "string" && S && typeof S.as == "string") {
      var B = S.as, F = I(B, S.crossOrigin), dt = typeof S.integrity == "string" ? S.integrity : void 0, At = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      B === "style" ? v.d.S(
        q,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: F,
          integrity: dt,
          fetchPriority: At
        }
      ) : B === "script" && v.d.X(q, {
        crossOrigin: F,
        integrity: dt,
        fetchPriority: At,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, el.preinitModule = function(q, S) {
    if (typeof q == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var B = I(
            S.as,
            S.crossOrigin
          );
          v.d.M(q, {
            crossOrigin: B,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && v.d.M(q);
  }, el.preload = function(q, S) {
    if (typeof q == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var B = S.as, F = I(B, S.crossOrigin);
      v.d.L(q, B, {
        crossOrigin: F,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, el.preloadModule = function(q, S) {
    if (typeof q == "string")
      if (S) {
        var B = I(S.as, S.crossOrigin);
        v.d.m(q, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: B,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else v.d.m(q);
  }, el.requestFormReset = function(q) {
    v.d.r(q);
  }, el.unstable_batchedUpdates = function(q, S) {
    return q(S);
  }, el.useFormState = function(q, S, B) {
    return ft.H.useFormState(q, S, B);
  }, el.useFormStatus = function() {
    return ft.H.useHostTransitionStatus();
  }, el.version = "19.3.0", el;
}
var u0;
function d0() {
  if (u0) return Oo.exports;
  u0 = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (O) {
        console.error(O);
      }
  }
  return b(), Oo.exports = yh(), Oo.exports;
}
var n0;
function hh() {
  if (n0) return nn;
  n0 = 1;
  var b = vh(), O = Do(), D = d0();
  function v(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function U(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function N(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function V(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function k(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function ft(t) {
    if (N(t) !== t)
      throw Error(v(188));
  }
  function I(t) {
    var l = t.alternate;
    if (!l) {
      if (l = N(t), l === null) throw Error(v(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return ft(u), t;
          if (n === a) return ft(u), l;
          n = n.sibling;
        }
        throw Error(v(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var c = !1, f = u.child; f; ) {
          if (f === e) {
            c = !0, e = u, a = n;
            break;
          }
          if (f === a) {
            c = !0, a = u, e = n;
            break;
          }
          f = f.sibling;
        }
        if (!c) {
          for (f = n.child; f; ) {
            if (f === e) {
              c = !0, e = n, a = u;
              break;
            }
            if (f === a) {
              c = !0, a = n, e = u;
              break;
            }
            f = f.sibling;
          }
          if (!c) throw Error(v(189));
        }
      }
      if (e.alternate !== a) throw Error(v(190));
    }
    if (e.tag !== 3) throw Error(v(188));
    return e.stateNode.current === e ? t : l;
  }
  function q(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = q(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function S(t, l, e, a, u, n) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, u, n) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && S(
        t.child,
        l,
        e,
        a,
        u,
        n
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function B(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function F(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function dt(t) {
    var l = [null, null], e = B(t);
    return e === null || At(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function At(t, l, e, a) {
    for (; e !== null; ) {
      if (e === l) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && At(
        t,
        l,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function G(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(v(559));
    }
  }
  var P = null, H = null;
  function Ct(t, l, e) {
    return t === e ? !0 : t === l ? (P = t, !0) : !1;
  }
  function Bt(t, l, e) {
    return t === e ? (H = t, !1) : t === l ? (H !== null && (P = t), !0) : !1;
  }
  function Vt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function z(t, l, e) {
    for (var a = 0, u = t; u; u = e(u)) a++;
    u = 0;
    for (var n = l; n; n = e(n)) u++;
    for (; 0 < a - u; ) t = e(t), a--;
    for (; 0 < u - a; ) l = e(l), u--;
    for (; a--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var Y = Object.assign, lt = /* @__PURE__ */ Symbol.for("react.element"), Yt = /* @__PURE__ */ Symbol.for("react.transitional.element"), pt = /* @__PURE__ */ Symbol.for("react.portal"), Mt = /* @__PURE__ */ Symbol.for("react.fragment"), Dt = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ql = /* @__PURE__ */ Symbol.for("react.profiler"), Fe = /* @__PURE__ */ Symbol.for("react.consumer"), Lt = /* @__PURE__ */ Symbol.for("react.context"), C = /* @__PURE__ */ Symbol.for("react.forward_ref"), L = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), Tt = /* @__PURE__ */ Symbol.for("react.memo"), vt = /* @__PURE__ */ Symbol.for("react.lazy"), ql = /* @__PURE__ */ Symbol.for("react.activity"), le = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), s = /* @__PURE__ */ Symbol.for("react.view_transition"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), x = Symbol.iterator;
  function Q(t) {
    return t === null || typeof t != "object" ? null : (t = x && t[x] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var it = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === it ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Mt:
        return "Fragment";
      case Ql:
        return "Profiler";
      case Dt:
        return "StrictMode";
      case L:
        return "Suspense";
      case K:
        return "SuspenseList";
      case ql:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case pt:
          return "Portal";
        case Lt:
          return t.displayName || "Context";
        case Fe:
          return (t._context.displayName || "Context") + ".Consumer";
        case C:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Tt:
          return l = t.displayName || null, l !== null ? l : ot(t.type) || "Memo";
        case vt:
          l = t._payload, t = t._init;
          try {
            return ot(t(l));
          } catch {
          }
      }
    return null;
  }
  var st = Array.isArray, j = O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, w = D.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Xc = [], ba = -1;
  function Vl(t) {
    return { current: t };
  }
  function $t(t) {
    0 > ba || (t.current = Xc[ba], Xc[ba] = null, ba--);
  }
  function Nt(t, l) {
    ba++, Xc[ba] = t.current, t.current = l;
  }
  var Zl = Vl(null), su = Vl(null), Ee = Vl(null), cn = Vl(null);
  function fn(t, l) {
    switch (Nt(Ee, l), Nt(su, t), Nt(Zl, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? fd(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = fd(l), t = od(l, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    $t(Zl), Nt(Zl, t);
  }
  function Sa() {
    $t(Zl), $t(su), $t(Ee);
  }
  function xc(t) {
    var l = t.memoizedState;
    l !== null && (iu._currentValue = l.memoizedState, Nt(cn, t)), l = Zl.current;
    var e = od(l, t.type);
    l !== e && (Nt(su, t), Nt(Zl, e));
  }
  function on(t) {
    su.current === t && ($t(Zl), $t(su)), cn.current === t && ($t(cn), iu._currentValue = ee);
  }
  var Qc, Co;
  function be(t) {
    if (Qc === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        Qc = l && l[1] || "", Co = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qc + t + Co;
  }
  var Vc = !1;
  function Zc(t, l) {
    if (!t || Vc) return "";
    Vc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (A) {
                  var m = A;
                }
                Reflect.construct(t, [], _);
              } else {
                try {
                  _.call();
                } catch (A) {
                  m = A;
                }
                _ = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), _ = !0, new t();
                } finally {
                  _ && (g !== void 0 ? Object.defineProperty(t.prototype, "props", g) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                m = A;
              }
              (_ = t()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (A) {
            if (A && m && typeof A.stack == "string")
              return [A.stack, m.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), c = n[0], f = n[1];
      if (c && f) {
        var o = c.split(`
`), y = f.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < y.length && !y[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === y.length)
          for (a = o.length - 1, u = y.length - 1; 1 <= a && 0 <= u && o[a] !== y[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== y[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== y[u]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return t.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", t.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Vc = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? be(e) : "";
  }
  function y0(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return be(t.type);
      case 16:
        return be("Lazy");
      case 13:
        return t.child !== l && l !== null ? be("Suspense Fallback") : be("Suspense");
      case 19:
        return be("SuspenseList");
      case 0:
      case 15:
        return Zc(t.type, !1);
      case 11:
        return Zc(t.type.render, !1);
      case 1:
        return Zc(t.type, !0);
      case 31:
        return be("Activity");
      case 30:
        return be("ViewTransition");
      default:
        return "";
    }
  }
  function Mo(t) {
    try {
      var l = "", e = null;
      do
        l += y0(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Lc = Object.prototype.hasOwnProperty, Kc = b.unstable_scheduleCallback, wc = b.unstable_cancelCallback, h0 = b.unstable_shouldYield, g0 = b.unstable_requestPaint, vl = b.unstable_now, E0 = b.unstable_getCurrentPriorityLevel, Uo = b.unstable_ImmediatePriority, Ro = b.unstable_UserBlockingPriority, rn = b.unstable_NormalPriority, b0 = b.unstable_LowPriority, Ho = b.unstable_IdlePriority, S0 = b.log, T0 = b.unstable_setDisableYieldValue, mu = null, yl = null;
  function Se(t) {
    if (typeof S0 == "function" && T0(t), yl && typeof yl.setStrictMode == "function")
      try {
        yl.setStrictMode(mu, t);
      } catch {
      }
  }
  var hl = Math.clz32 ? Math.clz32 : N0, _0 = Math.log, p0 = Math.LN2;
  function N0(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (_0(t) / p0 | 0) | 0;
  }
  var sn = 256, mn = 262144, dn = 4194304;
  function We(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function vn(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var f = a & 134217727;
    return f !== 0 ? (a = f & ~n, a !== 0 ? u = We(a) : (c &= f, c !== 0 ? u = We(c) : e || (e = f & ~t, e !== 0 && (u = We(e))))) : (f = a & ~n, f !== 0 ? u = We(f) : c !== 0 ? u = We(c) : e || (e = a & ~t, e !== 0 && (u = We(e)))), u === 0 ? 0 : l !== 0 && l !== u && (l & n) === 0 && (n = u & -u, e = l & -l, n >= e || n === 32 && (e & 4194048) !== 0) ? l : u;
  }
  function du(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function qo(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var a = 31 - hl(e), u = 1 << a;
        l |= t[a], e &= ~u;
      }
    return l;
  }
  function z0(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Bo() {
    var t = dn;
    return dn <<= 1, (dn & 62914560) === 0 && (dn = 4194304), t;
  }
  function Jc(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function vu(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function O0(t, l, e, a, u, n) {
    var c = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var f = t.entanglements, o = t.expirationTimes, y = t.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - hl(e), _ = 1 << E;
      f[E] = 0, o[E] = -1;
      var m = y[E];
      if (m !== null)
        for (y[E] = null, E = 0; E < m.length; E++) {
          var g = m[E];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~_;
    }
    a !== 0 && Yo(t, a, 0), n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(c & ~l));
  }
  function Yo(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var a = 31 - hl(l);
    t.entangledLanes |= l, t.entanglements[a] = t.entanglements[a] | 1073741824 | e & 261930;
  }
  function jo(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var a = 31 - hl(e), u = 1 << a;
      u & l | t[a] & l && (t[a] |= l), e &= ~u;
    }
  }
  function Go(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : Fc(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function Fc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function $c(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Xo() {
    var t = w.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : wd(t.type));
  }
  function xo(t, l) {
    var e = w.p;
    try {
      return w.p = t, l();
    } finally {
      w.p = e;
    }
  }
  var ae = Math.random().toString(36).slice(2), Wt = "__reactFiber$" + ae, fl = "__reactProps$" + ae, Ta = "__reactContainer$" + ae, Qo = "__reactEvents$" + ae, A0 = "__reactListeners$" + ae, D0 = "__reactHandles$" + ae, Vo = "__reactResources$" + ae, yu = "__reactMarker$" + ae, yn = "__reactLoad$" + ae;
  function hn(t) {
    delete t[Wt], delete t[fl], delete t[A0], delete t[D0];
  }
  function ke(t) {
    var l;
    if (l = t[Wt]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[Ta] || e[Wt]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = Od(t); t !== null; ) {
            if (e = t[Wt]) return e;
            t = Od(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function _a(t) {
    if (t = t[Wt] || t[Ta]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function hu(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(v(33));
  }
  function pa(t) {
    var l = t[Vo];
    return l || (l = t[Vo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Kt(t) {
    t[yu] = !0;
  }
  function Zo(t) {
    t[yn] = void 0;
  }
  var Lo = /* @__PURE__ */ new Set(), Ko = {};
  function Ie(t, l) {
    Na(t, l), Na(t + "Capture", l);
  }
  function Na(t, l) {
    for (Ko[t] = l, t = 0; t < l.length; t++)
      Lo.add(l[t]);
  }
  var C0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wo = {}, Jo = {};
  function M0(t) {
    return Lc.call(Jo, t) ? !0 : Lc.call(wo, t) ? !1 : C0.test(t) ? Jo[t] = !0 : (wo[t] = !0, !1);
  }
  var rt = !1;
  function Fo() {
    var t = rt;
    return rt = !1, t;
  }
  function gn(t, l, e) {
    if (M0(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function En(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function ue(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, a);
    }
  }
  function gl(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function $o(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function U0(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(c) {
          e = "" + c, n.call(this, c);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function Wc(t) {
    if (!t._valueTracker) {
      var l = $o(t) ? "checked" : "value";
      t._valueTracker = U0(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function Wo(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), a = "";
    return t && (a = $o(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== e ? (l.setValue(t), !0) : !1;
  }
  var R0 = /[\n"\\]/g;
  function zl(t) {
    return t.replace(
      R0,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function kc(t, l, e, a, u, n, c, f) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), l != null ? c === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + gl(l)) : t.value !== "" + gl(l) && (t.value = "" + gl(l)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), l != null ? c === "number" && t.value == l ? Ic(t, gl(t.value)) : Ic(t, gl(l)) : e != null ? Ic(t, gl(e)) : a != null && t.removeAttribute("value"), u == null && n != null && (t.defaultChecked = !!n), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.name = "" + gl(f) : t.removeAttribute("name");
  }
  function ko(t, l, e, a, u, n, c, f) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || l != null)) {
        Wc(t);
        return;
      }
      e = e != null ? "" + gl(e) : "", l = l != null ? "" + gl(l) : e, f || l === t.value || (t.value = l), t.defaultValue = l;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = f ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Wc(t);
  }
  function Ic(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function za(t, l, e, a) {
    if (t = t.options, l) {
      l = {};
      for (var u = 0; u < e.length; u++)
        l["$" + e[u]] = !0;
      for (e = 0; e < t.length; e++)
        u = l.hasOwnProperty("$" + t[e].value), t[e].selected !== u && (t[e].selected = u), u && a && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + gl(e), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === e) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function Io(t, l, e) {
    if (l != null && (l = "" + gl(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + gl(e) : "";
  }
  function Po(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(v(92));
        if (st(a)) {
          if (1 < a.length) throw Error(v(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), l = e;
    }
    e = gl(l), t.defaultValue = e, a = t.textContent, a === e && a !== "" && a !== null && (t.value = a), Wc(t);
  }
  function Oa(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var H0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tr(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : a ? t.setProperty(l, e) : typeof e != "number" || e === 0 || H0.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function lr(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(v(62));
    if (t = t.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || l != null && l.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", rt = !0);
      for (var u in l)
        a = l[u], l.hasOwnProperty(u) && e[u] !== a && (tr(t, u, a), rt = !0);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && tr(t, n, l[n]);
  }
  function Pc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var q0 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), B0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bn(t) {
    return B0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ll() {
  }
  var ti = null;
  function li(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Aa = null, Da = null;
  function er(t) {
    var l = _a(t);
    if (l && (t = l.stateNode)) {
      var e = t[fl] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (kc(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + zl(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var u = a[fl] || null;
                if (!u) throw Error(v(90));
                kc(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (l = 0; l < e.length; l++)
              a = e[l], a.form === t.form && Wo(a);
          }
          break t;
        case "textarea":
          Io(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && za(t, !!e.multiple, l, !1);
      }
    }
  }
  var ei = !1;
  function ar(t, l, e) {
    if (ei) return t(l, e);
    ei = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (ei = !1, (Aa !== null || Da !== null) && (bc(), Aa && (l = Aa, t = Da, Da = Aa = null, er(l), t)))
        for (l = 0; l < t.length; l++) er(t[l]);
    }
  }
  function gu(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[fl] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        v(231, l, typeof e)
      );
    return e;
  }
  var ne = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ai = !1;
  if (ne)
    try {
      var Eu = {};
      Object.defineProperty(Eu, "passive", {
        get: function() {
          ai = !0;
        }
      }), window.addEventListener("test", Eu, Eu), window.removeEventListener("test", Eu, Eu);
    } catch {
      ai = !1;
    }
  var Te = null, ui = null, Sn = null;
  function ur() {
    if (Sn) return Sn;
    var t, l = ui, e = l.length, a, u = "value" in Te ? Te.value : Te.textContent, n = u.length;
    for (t = 0; t < e && l[t] === u[t]; t++) ;
    var c = e - t;
    for (a = 1; a <= c && l[e - a] === u[n - a]; a++) ;
    return Sn = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Tn(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function _n() {
    return !0;
  }
  function nr() {
    return !1;
  }
  function ul(t) {
    function l(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var f in t)
        t.hasOwnProperty(f) && (e = t[f], this[f] = e ? e(n) : n[f]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? _n : nr, this.isPropagationStopped = nr, this;
    }
    return Y(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = _n);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = _n);
      },
      persist: function() {
      },
      isPersistent: _n
    }), l;
  }
  var _e = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, pn = ul(_e), bu = Y({}, _e, { view: 0, detail: 0 }), Y0 = ul(bu), ni, ci, Su, Nn = Y({}, bu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: fi,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Su && (Su && t.type === "mousemove" ? (ni = t.screenX - Su.screenX, ci = t.screenY - Su.screenY) : ci = ni = 0, Su = t), ni);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ci;
    }
  }), cr = ul(Nn), j0 = Y({}, Nn, { dataTransfer: 0 }), G0 = ul(j0), X0 = Y({}, bu, { relatedTarget: 0 }), ii = ul(X0), x0 = Y({}, _e, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Q0 = ul(x0), V0 = Y({}, _e, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Z0 = ul(V0), L0 = Y({}, _e, { data: 0 }), ir = ul(L0), K0 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, w0 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, J0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function F0(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = J0[t]) ? !!l[t] : !1;
  }
  function fi() {
    return F0;
  }
  var $0 = Y({}, bu, {
    key: function(t) {
      if (t.key) {
        var l = K0[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = Tn(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? w0[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: fi,
    charCode: function(t) {
      return t.type === "keypress" ? Tn(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Tn(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), W0 = ul($0), k0 = Y({}, Nn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), fr = ul(k0), I0 = Y({}, _e, { submitter: 0 }), P0 = ul(I0), tv = Y({}, bu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: fi
  }), lv = ul(tv), ev = Y({}, _e, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), av = ul(ev), uv = Y({}, Nn, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), nv = ul(uv), cv = Y({}, _e, {
    newState: 0,
    oldState: 0,
    source: 0
  }), iv = ul(cv), fv = [9, 13, 27, 32], oi = ne && "CompositionEvent" in window, Tu = null;
  ne && "documentMode" in document && (Tu = document.documentMode);
  var ov = ne && "TextEvent" in window && !Tu, or = ne && (!oi || Tu && 8 < Tu && 11 >= Tu), rr = " ", sr = !1;
  function mr(t, l) {
    switch (t) {
      case "keyup":
        return fv.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function dr(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ca = !1;
  function rv(t, l) {
    switch (t) {
      case "compositionend":
        return dr(l);
      case "keypress":
        return l.which !== 32 ? null : (sr = !0, rr);
      case "textInput":
        return t = l.data, t === rr && sr ? null : t;
      default:
        return null;
    }
  }
  function sv(t, l) {
    if (Ca)
      return t === "compositionend" || !oi && mr(t, l) ? (t = ur(), Sn = ui = Te = null, Ca = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return or && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var mv = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function vr(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!mv[t.type] : l === "textarea";
  }
  function yr(t, l, e, a) {
    Aa ? Da ? Da.push(a) : Da = [a] : Aa = a, l = zc(l, "onChange"), 0 < l.length && (e = new pn(
      "onChange",
      "change",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }));
  }
  var _u = null, pu = null;
  function dv(t) {
    ed(t, 0);
  }
  function zn(t) {
    var l = hu(t);
    if (Wo(l)) return t;
  }
  function hr(t, l) {
    if (t === "change") return l;
  }
  var gr = !1;
  if (ne) {
    var ri;
    if (ne) {
      var si = "oninput" in document;
      if (!si) {
        var Er = document.createElement("div");
        Er.setAttribute("oninput", "return;"), si = typeof Er.oninput == "function";
      }
      ri = si;
    } else ri = !1;
    gr = ri && (!document.documentMode || 9 < document.documentMode);
  }
  function br() {
    _u && (_u.detachEvent("onpropertychange", Sr), pu = _u = null);
  }
  function Sr(t) {
    if (t.propertyName === "value" && zn(pu)) {
      var l = [];
      yr(
        l,
        pu,
        t,
        li(t)
      ), ar(dv, l);
    }
  }
  function vv(t, l, e) {
    t === "focusin" ? (br(), _u = l, pu = e, _u.attachEvent("onpropertychange", Sr)) : t === "focusout" && br();
  }
  function yv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return zn(pu);
  }
  function hv(t, l) {
    if (t === "click") return zn(l);
  }
  function gv(t, l) {
    if (t === "input" || t === "change")
      return zn(l);
  }
  function Ev(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var El = typeof Object.is == "function" ? Object.is : Ev;
  function Nu(t, l) {
    if (El(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Lc.call(l, u) || !El(t[u], l[u]))
        return !1;
    }
    return !0;
  }
  function mi(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Tr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function _r(t, l) {
    var e = Tr(t);
    t = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = t + e.textContent.length, t <= l && a >= l)
          return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Tr(e);
    }
  }
  function pr(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? pr(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function Nr(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = mi(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = mi(t.document);
    }
    return l;
  }
  function di(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var bv = ne && "documentMode" in document && 11 >= document.documentMode, Ma = null, vi = null, zu = null, yi = !1;
  function zr(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    yi || Ma == null || Ma !== mi(a) || (a = Ma, "selectionStart" in a && di(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), zu && Nu(zu, a) || (zu = a, a = zc(vi, "onSelect"), 0 < a.length && (l = new pn(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: a }), l.target = Ma)));
  }
  function Pe(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var Ua = {
    animationend: Pe("Animation", "AnimationEnd"),
    animationiteration: Pe("Animation", "AnimationIteration"),
    animationstart: Pe("Animation", "AnimationStart"),
    transitionrun: Pe("Transition", "TransitionRun"),
    transitionstart: Pe("Transition", "TransitionStart"),
    transitioncancel: Pe("Transition", "TransitionCancel"),
    transitionend: Pe("Transition", "TransitionEnd")
  }, hi = {}, Or = {};
  ne && (Or = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);
  function ta(t) {
    if (hi[t]) return hi[t];
    if (!Ua[t]) return t;
    var l = Ua[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in Or)
        return hi[t] = l[e];
    return t;
  }
  var Ar = ta("animationend"), Dr = ta("animationiteration"), Cr = ta("animationstart"), Sv = ta("transitionrun"), Tv = ta("transitionstart"), _v = ta("transitioncancel"), Mr = ta("transitionend"), Ur = /* @__PURE__ */ new Map(), gi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  gi.push("scrollEnd");
  function Bl(t, l) {
    Ur.set(t, l), Ie(l, [t]);
  }
  var pv = 0;
  function ce(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = Xl.identifierPrefix;
    var e = pv++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function Rr(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = ka;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = t[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          l = l == null ? u : l + (" " + u);
        }
      }
    return l ?? t.default;
  }
  function ie(t, l) {
    return t = Rr(t), l = Rr(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var On = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ol = [], Ra = 0, Ei = 0;
  function An() {
    for (var t = Ra, l = Ei = Ra = 0; l < t; ) {
      var e = Ol[l];
      Ol[l++] = null;
      var a = Ol[l];
      Ol[l++] = null;
      var u = Ol[l];
      Ol[l++] = null;
      var n = Ol[l];
      if (Ol[l++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && Hr(e, u, n);
    }
  }
  function Dn(t, l, e, a) {
    Ol[Ra++] = t, Ol[Ra++] = l, Ol[Ra++] = e, Ol[Ra++] = a, Ei |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function bi(t, l, e, a) {
    return Dn(t, l, e, a), Cn(t);
  }
  function la(t, l) {
    return Dn(t, null, null, l), Cn(t);
  }
  function Hr(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = t.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (u = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, u && l !== null && (u = 31 - hl(e), t = n.hiddenUpdates, a = t[u], a === null ? t[u] = [l] : a.push(l), l.lane = e | 536870912), n) : null;
  }
  function Cn(t) {
    if (50 < Ju)
      throw Ju = 0, Ec = null, Error(v(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ha = {};
  function Nv(t, l, e, a) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ol(t, l, e, a) {
    return new Nv(t, l, e, a);
  }
  function Si(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function fe(t, l) {
    var e = t.alternate;
    return e === null ? (e = ol(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function qr(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function Mn(t, l, e, a, u, n) {
    var c = 0;
    if (a = t, typeof a == "function") Si(a) && (c = 1);
    else if (typeof a == "string")
      c = Iy(
        t,
        e,
        Zl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case ql:
          return t = ol(31, e, l, u), t.elementType = ql, t.lanes = n, t;
        case Mt:
          return ea(e.children, u, n, l);
        case Dt:
          c = 8, u |= 24;
          break;
        case Ql:
          return t = ol(12, e, l, u | 2), t.elementType = Ql, t.lanes = n, t;
        case L:
          return t = ol(13, e, l, u), t.elementType = L, t.lanes = n, t;
        case K:
          return t = ol(19, e, l, u), t.elementType = K, t.lanes = n, t;
        case le:
        case s:
          return t = u | 32, t = ol(30, e, l, t), t.elementType = s, t.lanes = n, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Lt:
                c = 10;
                break t;
              case Fe:
                c = 9;
                break t;
              case C:
                c = 11;
                break t;
              case Tt:
                c = 14;
                break t;
              case vt:
                c = 16, a = null;
                break t;
            }
          c = 29, e = Error(
            v(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return l = ol(c, e, l, u), l.elementType = t, l.type = a, l.lanes = n, l;
  }
  function ea(t, l, e, a) {
    return t = ol(7, t, a, l), t.lanes = e, t;
  }
  function Ti(t, l, e) {
    return t = ol(6, t, null, l), t.lanes = e, t;
  }
  function Br(t) {
    var l = ol(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function _i(t, l, e) {
    return l = ol(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var Yr = /* @__PURE__ */ new WeakMap();
  function Al(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = Yr.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: Mo(l)
      }, Yr.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: Mo(l)
    };
  }
  var qa = [], Ba = 0, Un = null, Ou = 0, Dl = [], Cl = 0, pe = null, Kl = 1, wl = "";
  function oe(t, l) {
    qa[Ba++] = Ou, qa[Ba++] = Un, Un = t, Ou = l;
  }
  function jr(t, l, e) {
    Dl[Cl++] = Kl, Dl[Cl++] = wl, Dl[Cl++] = pe, pe = t;
    var a = Kl;
    t = wl;
    var u = 32 - hl(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - hl(l) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Kl = 1 << 32 - hl(l) + u | e << u | a, wl = n + t;
    } else
      Kl = 1 << n | e << u | a, wl = t;
  }
  function Rn(t) {
    t.return !== null && (oe(t, 1), jr(t, 1, 0));
  }
  function pi(t) {
    for (; t === Un; )
      Un = qa[--Ba], qa[Ba] = null, Ou = qa[--Ba], qa[Ba] = null;
    for (; t === pe; )
      pe = Dl[--Cl], Dl[Cl] = null, wl = Dl[--Cl], Dl[Cl] = null, Kl = Dl[--Cl], Dl[Cl] = null;
  }
  function Gr(t, l) {
    Dl[Cl++] = Kl, Dl[Cl++] = wl, Dl[Cl++] = pe, Kl = l.id, wl = l.overflow, pe = t;
  }
  var wt = null, zt = null, tt = !1, Ne = null, Ml = !1, Ni = Error(v(519));
  function ze(t) {
    var l = Error(
      v(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Au(Al(l, t)), Ni;
  }
  function Xr(t) {
    var l = t.stateNode, e = t.type, a = t.memoizedProps;
    switch (l[Wt] = t, l[fl] = a, e) {
      case "dialog":
        at("cancel", l), at("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        at("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < $u.length; e++)
          at($u[e], l);
        break;
      case "source":
        at("error", l);
        break;
      case "img":
      case "image":
      case "link":
        at("error", l), at("load", l);
        break;
      case "details":
        at("toggle", l);
        break;
      case "input":
        at("invalid", l), ko(
          l,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        at("invalid", l);
        break;
      case "textarea":
        at("invalid", l), Po(l, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || a.suppressHydrationWarning === !0 || cd(l.textContent, e) ? (a.popover != null && (at("beforetoggle", l), at("toggle", l)), a.onScroll != null && at("scroll", l), a.onScrollEnd != null && at("scrollend", l), a.onClick != null && (l.onclick = Ll), l = !0) : l = !1, l || ze(t, !0);
  }
  function Hn(t) {
    for (wt = t.return; wt; )
      switch (wt.tag) {
        case 5:
        case 31:
        case 13:
          Ml = !1;
          return;
        case 27:
        case 3:
          Ml = !0;
          return;
        default:
          wt = wt.return;
      }
  }
  function Ya(t) {
    if (t !== wt) return !1;
    if (!tt) return Hn(t), tt = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || lo(t.type, t.memoizedProps)), e = !e), e && zt && ze(t), Hn(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(v(317));
      zt = zd(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(v(317));
      zt = zd(t);
    } else
      l === 27 ? (l = zt, Qe(t.type) ? (t = ro, ro = null, zt = t) : zt = l) : zt = wt ? Rl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    zt = wt = null, tt = !1;
  }
  function zi() {
    var t = Ne;
    return t !== null && (ml === null ? ml = t : ml.push.apply(
      ml,
      t
    ), Ne = null), t;
  }
  function Au(t) {
    Ne === null ? Ne = [t] : Ne.push(t);
  }
  var Oi = Vl(null), ua = null, re = null;
  function Oe(t, l, e) {
    Nt(Oi, l._currentValue), l._currentValue = e;
  }
  function se(t) {
    t._currentValue = Oi.current, $t(Oi);
  }
  function qn(t, l, e) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, a !== null && (a.childLanes |= l)) : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function Ai(t, l, e, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var f = n;
          n = u;
          for (var o = 0; o < l.length; o++)
            if (f.context === l[o]) {
              n.lanes |= e, f = n.alternate, f !== null && (f.lanes |= e), qn(
                n.return,
                e,
                t
              ), a || (c = null);
              break t;
            }
          n = f.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(v(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), qn(c, e, t), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), qn(
          u.return,
          e,
          t
        ), c = u.child, c = c !== null ? c.sibling : null) : c = u.child;
      if (c !== null) c.return = u;
      else
        for (c = u; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (u = c.sibling, u !== null) {
            u.return = c.return, c = u;
            break;
          }
          c = c.return;
        }
      u = c;
    }
  }
  function na(t, l, e, a) {
    t = null;
    for (var u = l, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(v(387));
        if (c = c.memoizedProps, c !== null) {
          var f = u.type;
          El(u.pendingProps.value, c.value) || (t !== null ? t.push(f) : t = [f]);
        }
      } else if (u === cn.current) {
        if (c = u.alternate, c === null) throw Error(v(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(iu) : t = [iu]);
      }
      u = u.return;
    }
    return t !== null && Ai(
      l,
      t,
      e,
      a
    ), l.flags |= 262144, t !== null;
  }
  function Bn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!El(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ca(t) {
    ua = t, re = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function kt(t) {
    return xr(ua, t);
  }
  function Yn(t, l) {
    return ua === null && ca(t), xr(t, l);
  }
  function xr(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, re === null) {
      if (t === null) throw Error(v(308));
      re = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else re = re.next = l;
    return e;
  }
  var zv = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, Ov = b.unstable_scheduleCallback, Av = b.unstable_NormalPriority, Gt = {
    $$typeof: Lt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Di() {
    return {
      controller: new zv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Du(t) {
    t.refCount--, t.refCount === 0 && Ov(Av, function() {
      t.controller.abort();
    });
  }
  function Qr(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var a = l[t];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Cu = null;
  function Dv(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var Mu = null, Ci = 0, ia = 0, ja = null;
  function Cv(t, l) {
    if (Mu === null) {
      var e = Mu = [];
      Ci = 0, ia = wf(), ja = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Ci++, l.then(Vr, Vr), l;
  }
  function Vr() {
    if (--Ci === 0 && (Cu = null, Mu !== null)) {
      ja !== null && (ja.status = "fulfilled");
      var t = Mu;
      Mu = null, ia = 0, ja = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function Mv(t, l) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = l;
        for (var u = 0; u < e.length; u++) (0, e[u])(l);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Zr = j.S;
  j.S = function(t, l) {
    if (Bm = vl(), typeof l == "object" && l !== null && typeof l.then == "function" && Cv(t, l), Cu !== null)
      for (var e = lu; e !== null; )
        Qr(e, Cu), e = e.next;
    if (e = t.types, e !== null) {
      for (var a = lu; a !== null; )
        Qr(a, e), a = a.next;
      if (ia !== 0) {
        a = Cu, a === null && (a = Cu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Zr !== null && Zr(t, l);
  };
  var fa = Vl(null);
  function Mi() {
    var t = fa.current;
    return t !== null ? t : _t.pooledCache;
  }
  function jn(t, l) {
    l === null ? Nt(fa, fa.current) : Nt(fa, l.pool);
  }
  function Lr() {
    var t = Mi();
    return t === null ? null : { parent: Gt._currentValue, pool: t };
  }
  var Ga = Error(v(460)), Ui = Error(v(474)), Gn = Error(v(542)), Xn = { then: function() {
  } };
  function Kr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function wr(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Ll, Ll), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, Fr(t), t === void 0 && !("reason" in l) ? Error(v(600)) : t;
      default:
        if (typeof l.status == "string") l.then(Ll, Ll);
        else {
          if (t = _t, t !== null && 100 < t.shellSuspendCounter)
            throw Error(v(482));
          t = l, t.status = "pending", t.then(
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (l.status === "pending") {
                var u = l;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, Fr(t), t;
        }
        throw ra = l, Ga;
    }
  }
  function oa(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ra = e, Ga) : e;
    }
  }
  var ra = null;
  function Jr() {
    if (ra === null) throw Error(v(459));
    var t = ra;
    return ra = null, t;
  }
  function Fr(t) {
    if (t === Ga || t === Gn)
      throw Error(v(483));
  }
  var Xa = null, Uu = 0;
  function xn(t) {
    var l = Uu;
    return Uu += 1, Xa === null && (Xa = []), wr(Xa, t, l);
  }
  function Ae(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function Qn(t, l) {
    throw l.$$typeof === lt ? Error(v(525)) : (t = Object.prototype.toString.call(l), Error(
      v(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function $r(t) {
    function l(d, r) {
      if (t) {
        var h = d.deletions;
        h === null ? (d.deletions = [r], d.flags |= 16) : h.push(r);
      }
    }
    function e(d, r) {
      if (!t) return null;
      for (; r !== null; )
        l(d, r), r = r.sibling;
      return null;
    }
    function a(d) {
      for (var r = /* @__PURE__ */ new Map(); d !== null; )
        d.key === null ? r.set(d.index, d) : r.set(d.key, d), d = d.sibling;
      return r;
    }
    function u(d, r) {
      return d = fe(d, r), d.index = 0, d.sibling = null, d;
    }
    function n(d, r, h) {
      return d.index = h, t ? (h = d.alternate, h !== null ? (h = h.index, h < r ? (d.flags |= 2, r) : h) : (d.flags |= 134217730, r)) : (d.flags |= 1048576, r);
    }
    function c(d) {
      return t && d.alternate === null && (d.flags |= 134217730), d;
    }
    function f(d, r, h, T) {
      return r === null || r.tag !== 6 ? (r = Ti(h, d.mode, T), r.return = d, r) : (r = u(r, h), r.return = d, r);
    }
    function o(d, r, h, T) {
      var M = h.type;
      return M === Mt ? (d = E(
        d,
        r,
        h.props.children,
        T,
        h.key
      ), Ae(d, h), d) : r !== null && (r.elementType === M || typeof M == "object" && M !== null && M.$$typeof === vt && oa(M) === r.type) ? (r = u(r, h.props), Ae(r, h), r.return = d, r) : (r = Mn(
        h.type,
        h.key,
        h.props,
        null,
        d.mode,
        T
      ), Ae(r, h), r.return = d, r);
    }
    function y(d, r, h, T) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== h.containerInfo || r.stateNode.implementation !== h.implementation ? (r = _i(h, d.mode, T), r.return = d, r) : (r = u(r, h.children || []), r.return = d, r);
    }
    function E(d, r, h, T, M) {
      return r === null || r.tag !== 7 ? (r = ea(
        h,
        d.mode,
        T,
        M
      ), r.return = d, r) : (r = u(r, h), r.return = d, r);
    }
    function _(d, r, h) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Ti(
          "" + r,
          d.mode,
          h
        ), r.return = d, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Yt:
            return h = Mn(
              r.type,
              r.key,
              r.props,
              null,
              d.mode,
              h
            ), Ae(h, r), h.return = d, h;
          case pt:
            return r = _i(
              r,
              d.mode,
              h
            ), r.return = d, r;
          case vt:
            return r = oa(r), _(d, r, h);
        }
        if (st(r) || Q(r))
          return r = ea(
            r,
            d.mode,
            h,
            null
          ), r.return = d, r;
        if (typeof r.then == "function")
          return _(d, xn(r), h);
        if (r.$$typeof === Lt)
          return _(
            d,
            Yn(d, r),
            h
          );
        Qn(d, r);
      }
      return null;
    }
    function m(d, r, h, T) {
      var M = r !== null ? r.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return M !== null ? null : f(d, r, "" + h, T);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Yt:
            return h.key === M ? o(d, r, h, T) : null;
          case pt:
            return h.key === M ? y(d, r, h, T) : null;
          case vt:
            return h = oa(h), m(d, r, h, T);
        }
        if (st(h) || Q(h))
          return M !== null ? null : E(d, r, h, T, null);
        if (typeof h.then == "function")
          return m(
            d,
            r,
            xn(h),
            T
          );
        if (h.$$typeof === Lt)
          return m(
            d,
            r,
            Yn(d, h),
            T
          );
        Qn(d, h);
      }
      return null;
    }
    function g(d, r, h, T, M) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return d = d.get(h) || null, f(r, d, "" + T, M);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Yt:
            return d = d.get(
              T.key === null ? h : T.key
            ) || null, o(r, d, T, M);
          case pt:
            return d = d.get(
              T.key === null ? h : T.key
            ) || null, y(r, d, T, M);
          case vt:
            return T = oa(T), g(
              d,
              r,
              h,
              T,
              M
            );
        }
        if (st(T) || Q(T))
          return d = d.get(h) || null, E(r, d, T, M, null);
        if (typeof T.then == "function")
          return g(
            d,
            r,
            h,
            xn(T),
            M
          );
        if (T.$$typeof === Lt)
          return g(
            d,
            r,
            h,
            Yn(r, T),
            M
          );
        Qn(r, T);
      }
      return null;
    }
    function A(d, r, h, T) {
      for (var M = null, nt = null, X = r, Z = r = 0, Qt = null; X !== null && Z < h.length; Z++) {
        X.index > Z ? (Qt = X, X = null) : Qt = X.sibling;
        var ct = m(
          d,
          X,
          h[Z],
          T
        );
        if (ct === null) {
          X === null && (X = Qt);
          break;
        }
        t && X && ct.alternate === null && l(d, X), r = n(ct, r, Z), nt === null ? M = ct : nt.sibling = ct, nt = ct, X = Qt;
      }
      if (Z === h.length)
        return e(d, X), tt && oe(d, Z), M;
      if (X === null) {
        for (; Z < h.length; Z++)
          X = _(d, h[Z], T), X !== null && (r = n(
            X,
            r,
            Z
          ), nt === null ? M = X : nt.sibling = X, nt = X);
        return tt && oe(d, Z), M;
      }
      for (X = a(X); Z < h.length; Z++)
        Qt = g(
          X,
          d,
          Z,
          h[Z],
          T
        ), Qt !== null && (t && (ct = Qt.alternate, ct !== null && X.delete(ct.key === null ? Z : ct.key)), r = n(
          Qt,
          r,
          Z
        ), nt === null ? M = Qt : nt.sibling = Qt, nt = Qt);
      return t && X.forEach(function(we) {
        return l(d, we);
      }), tt && oe(d, Z), M;
    }
    function R(d, r, h, T) {
      if (h == null) throw Error(v(151));
      for (var M = null, nt = null, X = r, Z = r = 0, Qt = null, ct = h.next(); X !== null && !ct.done; Z++, ct = h.next()) {
        X.index > Z ? (Qt = X, X = null) : Qt = X.sibling;
        var we = m(d, X, ct.value, T);
        if (we === null) {
          X === null && (X = Qt);
          break;
        }
        t && X && we.alternate === null && l(d, X), r = n(we, r, Z), nt === null ? M = we : nt.sibling = we, nt = we, X = Qt;
      }
      if (ct.done)
        return e(d, X), tt && oe(d, Z), M;
      if (X === null) {
        for (; !ct.done; Z++, ct = h.next())
          ct = _(d, ct.value, T), ct !== null && (r = n(ct, r, Z), nt === null ? M = ct : nt.sibling = ct, nt = ct);
        return tt && oe(d, Z), M;
      }
      for (X = a(X); !ct.done; Z++, ct = h.next())
        ct = g(X, d, Z, ct.value, T), ct !== null && (t && (Qt = ct.alternate, Qt !== null && X.delete(
          Qt.key === null ? Z : Qt.key
        )), r = n(ct, r, Z), nt === null ? M = ct : nt.sibling = ct, nt = ct);
      return t && X.forEach(function(rh) {
        return l(d, rh);
      }), tt && oe(d, Z), M;
    }
    function W(d, r, h, T) {
      if (typeof h == "object" && h !== null && h.type === Mt && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Yt:
            t: {
              for (var M = h.key; r !== null; ) {
                if (r.key === M) {
                  if (M = h.type, M === Mt) {
                    if (r.tag === 7) {
                      e(
                        d,
                        r.sibling
                      ), T = u(
                        r,
                        h.props.children
                      ), Ae(T, h), T.return = d, d = T;
                      break t;
                    }
                  } else if (r.elementType === M || typeof M == "object" && M !== null && M.$$typeof === vt && oa(M) === r.type) {
                    e(
                      d,
                      r.sibling
                    ), T = u(r, h.props), Ae(T, h), T.return = d, d = T;
                    break t;
                  }
                  e(d, r);
                  break;
                } else l(d, r);
                r = r.sibling;
              }
              h.type === Mt ? (T = ea(
                h.props.children,
                d.mode,
                T,
                h.key
              ), Ae(T, h), T.return = d, d = T) : (T = Mn(
                h.type,
                h.key,
                h.props,
                null,
                d.mode,
                T
              ), Ae(T, h), T.return = d, d = T);
            }
            return c(d);
          case pt:
            t: {
              for (M = h.key; r !== null; ) {
                if (r.key === M)
                  if (r.tag === 4 && r.stateNode.containerInfo === h.containerInfo && r.stateNode.implementation === h.implementation) {
                    e(
                      d,
                      r.sibling
                    ), T = u(r, h.children || []), T.return = d, d = T;
                    break t;
                  } else {
                    e(d, r);
                    break;
                  }
                else l(d, r);
                r = r.sibling;
              }
              T = _i(h, d.mode, T), T.return = d, d = T;
            }
            return c(d);
          case vt:
            return h = oa(h), W(
              d,
              r,
              h,
              T
            );
        }
        if (st(h))
          return A(
            d,
            r,
            h,
            T
          );
        if (Q(h)) {
          if (M = Q(h), typeof M != "function") throw Error(v(150));
          return h = M.call(h), R(
            d,
            r,
            h,
            T
          );
        }
        if (typeof h.then == "function")
          return W(
            d,
            r,
            xn(h),
            T
          );
        if (h.$$typeof === Lt)
          return W(
            d,
            r,
            Yn(d, h),
            T
          );
        Qn(d, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, r !== null && r.tag === 6 ? (e(d, r.sibling), T = u(r, h), T.return = d, d = T) : (e(d, r), T = Ti(h, d.mode, T), T.return = d, d = T), c(d)) : e(d, r);
    }
    return function(d, r, h, T) {
      try {
        Uu = 0;
        var M = W(
          d,
          r,
          h,
          T
        );
        return Xa = null, M;
      } catch (X) {
        if (X === Ga || X === Gn) throw X;
        var nt = ol(29, X, null, d.mode);
        return nt.lanes = T, nt.return = d, nt;
      }
    };
  }
  var sa = $r(!0), Wr = $r(!1), De = !1;
  function Ri(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Hi(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ce(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Me(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (mt & 2) !== 0) {
      var u = a.pending;
      return u === null ? l.next = l : (l.next = u.next, u.next = l), a.pending = l, l = Cn(t), Hr(t, null, e), l;
    }
    return Dn(t, a, l, e), Cn(t);
  }
  function Ru(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, jo(t, e);
    }
  }
  function qi(t, l) {
    var e = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = c : n = n.next = c, e = e.next;
        } while (e !== null);
        n === null ? u = n = l : n = n.next = l;
      } else u = n = l;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var Bi = !1;
  function Hu() {
    if (Bi) {
      var t = ja;
      if (t !== null) throw t;
    }
  }
  function qu(t, l, e, a) {
    Bi = !1;
    var u = t.updateQueue;
    De = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, f = u.shared.pending;
    if (f !== null) {
      u.shared.pending = null;
      var o = f, y = o.next;
      o.next = null, c === null ? n = y : c.next = y, c = o;
      var E = t.alternate;
      E !== null && (E = E.updateQueue, f = E.lastBaseUpdate, f !== c && (f === null ? E.firstBaseUpdate = y : f.next = y, E.lastBaseUpdate = o));
    }
    if (n !== null) {
      var _ = u.baseState;
      c = 0, E = y = o = null, f = n;
      do {
        var m = f.lane & -536870913, g = m !== f.lane;
        if (g ? (ut & m) === m : (a & m) === m) {
          m !== 0 && m === ia && (Bi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: null,
            next: null
          });
          t: {
            var A = t, R = f;
            m = l;
            var W = e;
            switch (R.tag) {
              case 1:
                if (A = R.payload, typeof A == "function") {
                  _ = A.call(W, _, m);
                  break t;
                }
                _ = A;
                break t;
              case 3:
                A.flags = A.flags & -65537 | 128;
              case 0:
                if (A = R.payload, m = typeof A == "function" ? A.call(W, _, m) : A, m == null) break t;
                _ = Y({}, _, m);
                break t;
              case 2:
                De = !0;
            }
          }
          m = f.callback, m !== null && (t.flags |= 64, g && (t.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [m] : g.push(m));
        } else
          g = {
            lane: m,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          }, E === null ? (y = E = g, o = _) : E = E.next = g, c |= m;
        if (f = f.next, f === null) {
          if (f = u.shared.pending, f === null)
            break;
          g = f, f = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null;
        }
      } while (!0);
      E === null && (o = _), u.baseState = o, u.firstBaseUpdate = y, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), je |= c, t.lanes = c, t.memoizedState = _;
    }
  }
  function kr(t, l) {
    if (typeof t != "function")
      throw Error(v(191, t));
    t.call(l);
  }
  function Ir(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        kr(e[t], l);
  }
  var Ue = Vl(null), Vn = Vl(0);
  function Pr(t, l) {
    t = he, Nt(Vn, t), Nt(Ue, l), he = t | l.baseLanes;
  }
  function Yi() {
    Nt(Vn, he), Nt(Ue, Ue.current);
  }
  function ji() {
    he = Vn.current, $t(Ue), $t(Vn);
  }
  var It = Vl(null), al = null;
  function Re(t) {
    var l = t.alternate;
    Nt(Pt, Pt.current & 1), Nt(It, t), al === null && (l === null || Ue.current !== null || l.memoizedState !== null) && (al = t);
  }
  function Gi(t) {
    Nt(Pt, Pt.current), Nt(It, t), al === null && (al = t);
  }
  function ts(t) {
    t.tag === 22 ? (Nt(Pt, Pt.current), Nt(It, t), al === null && (al = t)) : He();
  }
  function He() {
    Nt(Pt, Pt.current), Nt(It, It.current);
  }
  function bl(t) {
    $t(It), al === t && (al = null), $t(Pt);
  }
  var Pt = Vl(0);
  function Bu(t, l) {
    Nt(It, It.current), Nt(Pt, l);
  }
  function Xi(t) {
    $t(Pt), $t(It), al === t && (al = null);
  }
  function Zn(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || fo(e) || oo(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var me = 0, $ = null, bt = null, Xt = null, Ln = !1, xa = !1, ma = !1, Kn = 0, Yu = 0, Qa = null, Uv = 0;
  function Ht() {
    throw Error(v(321));
  }
  function xi(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!El(t[e], l[e])) return !1;
    return !0;
  }
  function Qi(t, l, e, a, u, n) {
    return me = n, $ = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, j.H = t === null || t.memoizedState === null ? js : Gs, ma = !1, n = e(a, u), ma = !1, xa && (n = es(
      l,
      e,
      a,
      u
    )), ls(t), n;
  }
  function ls(t) {
    j.H = In;
    var l = bt !== null && bt.next !== null;
    if (me = 0, Xt = bt = $ = null, Ln = !1, Yu = 0, Qa = null, l) throw Error(v(300));
    t === null || xt || (t = t.dependencies, t !== null && Bn(t) && (xt = !0));
  }
  function es(t, l, e, a) {
    $ = t;
    var u = 0;
    do {
      if (xa && (Qa = null), Yu = 0, xa = !1, 25 <= u) throw Error(v(301));
      if (u += 1, Xt = bt = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      j.H = Xv, n = l(e, a);
    } while (xa);
    return n;
  }
  function Rv() {
    var t = j.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? ju(l) : l, t = t.useState()[0], (bt !== null ? bt.memoizedState : null) !== t && ($.flags |= 1024), l;
  }
  function Vi() {
    var t = Kn !== 0;
    return Kn = 0, t;
  }
  function Zi(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function Li(t) {
    if (Ln) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      Ln = !1;
    }
    me = 0, Xt = bt = $ = null, xa = !1, Yu = Kn = 0, Qa = null;
  }
  function nl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xt === null ? $.memoizedState = Xt = t : Xt = Xt.next = t, Xt;
  }
  function jt() {
    if (bt === null) {
      var t = $.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = bt.next;
    var l = Xt === null ? $.memoizedState : Xt.next;
    if (l !== null)
      Xt = l, bt = t;
    else {
      if (t === null)
        throw $.alternate === null ? Error(v(467)) : Error(v(310));
      bt = t, t = {
        memoizedState: bt.memoizedState,
        baseState: bt.baseState,
        baseQueue: bt.baseQueue,
        queue: bt.queue,
        next: null
      }, Xt === null ? $.memoizedState = Xt = t : Xt = Xt.next = t;
    }
    return Xt;
  }
  function wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ju(t) {
    var l = Yu;
    return Yu += 1, Qa === null && (Qa = []), t = wr(Qa, t, l), l = $, (Xt === null ? l.memoizedState : Xt.next) === null && (l = l.alternate, j.H = l === null || l.memoizedState === null ? js : Gs), t;
  }
  function Jn(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ju(t);
      if (t.$$typeof === p) return;
      if (t.$$typeof === Lt) return kt(t);
    }
    throw Error(v(438, String(t)));
  }
  function Ki(t) {
    var l = null, e = $.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var a = $.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (l = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = wn(), $.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++)
        e[a] = $e;
    return l.index++, e;
  }
  function de(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function Fn(t) {
    var l = jt();
    return wi(l, bt, t);
  }
  function wi(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(v(311));
    a.lastRenderedReducer = e;
    var u = t.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var c = u.next;
        u.next = n.next, n.next = c;
      }
      l.baseQueue = u = n, a.pending = null;
    }
    if (n = t.baseState, u === null) t.memoizedState = n;
    else {
      l = u.next;
      var f = c = null, o = null, y = l, E = !1;
      do {
        var _ = y.lane & -536870913;
        if (_ !== y.lane ? (ut & _) === _ : (me & _) === _) {
          var m = y.revertLane;
          if (m === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }), _ === ia && (E = !0);
          else if ((me & m) === m) {
            y = y.next, m === ia && (E = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: y.revertLane,
              gesture: null,
              action: y.action,
              hasEagerState: y.hasEagerState,
              eagerState: y.eagerState,
              next: null
            }, o === null ? (f = o = _, c = n) : o = o.next = _, $.lanes |= m, je |= m;
          _ = y.action, ma && e(n, _), n = y.hasEagerState ? y.eagerState : e(n, _);
        } else
          m = {
            lane: _,
            revertLane: y.revertLane,
            gesture: y.gesture,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          }, o === null ? (f = o = m, c = n) : o = o.next = m, $.lanes |= _, je |= _;
        y = y.next;
      } while (y !== null && y !== l);
      if (o === null ? c = n : o.next = f, !El(n, t.memoizedState) && (xt = !0, E && (e = ja, e !== null)))
        throw e;
      t.memoizedState = n, t.baseState = c, t.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Ji(t) {
    var l = jt(), e = l.queue;
    if (e === null) throw Error(v(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch, u = e.pending, n = l.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = t(n, c.action), c = c.next;
      while (c !== u);
      El(n, l.memoizedState) || (xt = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function as(t, l, e) {
    var a = $, u = jt(), n = tt;
    if (n) {
      if (e === void 0) throw Error(v(407));
      e = e();
    } else e = l();
    var c = !El(
      (bt || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, xt = !0), u = u.queue, Wi(cs.bind(null, a, u, t), [
      t
    ]), t = u.getSnapshot !== l || c || Xt !== null && (Xt.memoizedState.tag & 1) !== 0, Va(
      t ? 9 : 8,
      { destroy: void 0 },
      ns.bind(null, a, u, e, l),
      null
    ), t) {
      if (a.flags |= 2048, _t === null) throw Error(v(349));
      n || (me & 127) !== 0 || us(a, l, e);
    }
    return e;
  }
  function us(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = $.updateQueue, l === null ? (l = wn(), $.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function ns(t, l, e, a) {
    l.value = e, l.getSnapshot = a, is(l) && fs(t);
  }
  function cs(t, l, e) {
    return e(function() {
      is(l) && fs(t);
    });
  }
  function is(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !El(t, e);
    } catch {
      return !0;
    }
  }
  function fs(t) {
    var l = la(t, 2);
    l !== null && dl(l, t, 2);
  }
  function Fi(t) {
    var l = nl();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), ma) {
        Se(!0);
        try {
          e();
        } finally {
          Se(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: de,
      lastRenderedState: t
    }, l;
  }
  function os(t, l, e, a) {
    return t.baseState = e, wi(
      t,
      bt,
      typeof a == "function" ? a : de
    );
  }
  function Hv(t, l, e, a, u) {
    if (kn(t)) throw Error(v(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          n.listeners.push(c);
        }
      };
      j.T !== null ? e(!0) : n.isTransition = !1, a(n), e = l.pending, e === null ? (n.next = l.pending = n, rs(l, n)) : (n.next = e.next, l.pending = e.next = n);
    }
  }
  function rs(t, l) {
    var e = l.action, a = l.payload, u = t.state;
    if (l.isTransition) {
      var n = j.T, c = {};
      c.types = n !== null ? n.types : null, j.T = c;
      try {
        var f = e(u, a), o = j.S;
        o !== null && o(c, f), ss(t, l, f);
      } catch (y) {
        $i(t, l, y);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), j.T = n;
      }
    } else
      try {
        n = e(u, a), ss(t, l, n);
      } catch (y) {
        $i(t, l, y);
      }
  }
  function ss(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        ms(t, l, a);
      },
      function(a) {
        return $i(t, l, a);
      }
    ) : ms(t, l, e);
  }
  function ms(t, l, e) {
    l.status = "fulfilled", l.value = e, ds(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, rs(t, e)));
  }
  function $i(t, l, e) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        l.status = "rejected", l.reason = e, ds(l), l = l.next;
      while (l !== a);
    }
    t.action = null;
  }
  function ds(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function vs(t, l) {
    return l;
  }
  function ys(t, l) {
    if (tt) {
      var e = _t.formState;
      if (e !== null) {
        t: {
          var a = $;
          if (tt) {
            if (zt) {
              l: {
                for (var u = zt, n = Ml; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (u = Rl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break l;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                zt = Rl(
                  u.nextSibling
                ), a = u.data === "F!";
                break t;
              }
            }
            ze(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return e = nl(), e.memoizedState = e.baseState = l, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vs,
      lastRenderedState: l
    }, e.queue = a, e = qs.bind(
      null,
      $,
      a
    ), a.dispatch = e, a = Fi(!1), n = lf.bind(
      null,
      $,
      !1,
      a.queue
    ), a = nl(), u = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, e = Hv.bind(
      null,
      $,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = t, [l, e, !1];
  }
  function hs(t) {
    var l = jt();
    return gs(l, bt, t);
  }
  function gs(t, l, e) {
    if (l = wi(
      t,
      l,
      vs
    )[0], t = Fn(de)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var a = ju(l);
      } catch (c) {
        throw c === Ga ? Gn : c;
      }
    else a = l;
    l = jt();
    var u = l.queue, n = u.dispatch;
    return e !== l.memoizedState && ($.flags |= 2048, Va(
      9,
      { destroy: void 0 },
      qv.bind(null, u, e),
      null
    )), [a, n, t];
  }
  function qv(t, l) {
    t.action = l;
  }
  function Es(t) {
    var l = jt(), e = bt;
    if (e !== null)
      return gs(l, e, t);
    jt(), l = l.memoizedState, e = jt();
    var a = e.queue.dispatch;
    return e.memoizedState = t, [l, a, !1];
  }
  function Va(t, l, e, a) {
    return t = { tag: t, create: e, deps: a, inst: l, next: null }, l = $.updateQueue, l === null && (l = wn(), $.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (a = e.next, e.next = t, t.next = a, l.lastEffect = t), t;
  }
  function bs() {
    return jt().memoizedState;
  }
  function $n(t, l, e, a) {
    var u = nl();
    $.flags |= t, u.memoizedState = Va(
      1 | l,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Wn(t, l, e, a) {
    var u = jt();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    bt !== null && a !== null && xi(a, bt.memoizedState.deps) ? u.memoizedState = Va(l, n, e, a) : ($.flags |= t, u.memoizedState = Va(
      1 | l,
      n,
      e,
      a
    ));
  }
  function Ss(t, l) {
    $n(8390656, 8, t, l);
  }
  function Wi(t, l) {
    Wn(2048, 8, t, l);
  }
  function Bv(t) {
    $.flags |= 4;
    var l = $.updateQueue;
    if (l === null)
      l = wn(), $.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function Ts(t) {
    var l = jt().memoizedState;
    return Bv({ ref: l, nextImpl: t }), function() {
      if ((mt & 2) !== 0) throw Error(v(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function _s(t, l) {
    return Wn(4, 2, t, l);
  }
  function ps(t, l) {
    return Wn(4, 4, t, l);
  }
  function Ns(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function zs(t, l, e) {
    e = e != null ? e.concat([t]) : null, Wn(4, 4, Ns.bind(null, l, t), e);
  }
  function ki() {
  }
  function Os(t, l) {
    var e = jt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && xi(l, a[1]) ? a[0] : (e.memoizedState = [t, l], t);
  }
  function As(t, l) {
    var e = jt();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && xi(l, a[1]))
      return a[0];
    if (a = t(), ma) {
      Se(!0);
      try {
        t();
      } finally {
        Se(!1);
      }
    }
    return e.memoizedState = [a, l], a;
  }
  function Ii(t, l, e) {
    return e === void 0 || (me & 1073741824) !== 0 && (ut & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = jm(), $.lanes |= t, je |= t, e);
  }
  function Ds(t, l, e, a) {
    return El(e, l) ? e : Ue.current !== null ? (t = Ii(t, e, a), El(t, l) || (xt = !0), t) : (me & 106) === 0 || (me & 1073741824) !== 0 && (ut & 261930) === 0 ? (xt = !0, t.memoizedState = e) : (t = jm(), $.lanes |= t, je |= t, l);
  }
  function Cs(t, l, e, a, u) {
    var n = w.p;
    w.p = n !== 0 && 8 > n ? n : 8;
    var c = j.T, f = {};
    f.types = c !== null ? c.types : null, j.T = f, lf(t, !1, l, e);
    try {
      var o = u(), y = j.S;
      if (y !== null && y(f, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = Mv(
          o,
          a
        );
        Gu(
          t,
          l,
          E,
          pl(t)
        );
      } else
        Gu(
          t,
          l,
          a,
          pl(t)
        );
    } catch (_) {
      Gu(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: _ },
        pl()
      );
    } finally {
      w.p = n, c !== null && f.types !== null && (c.types = f.types), j.T = c;
    }
  }
  function Yv() {
  }
  function Pi(t, l, e, a) {
    if (t.tag !== 5) throw Error(v(476));
    var u = Ms(t).queue;
    Cs(
      t,
      u,
      l,
      ee,
      e === null ? Yv : function() {
        return Us(t), e(a);
      }
    );
  }
  function Ms(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: ee
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: de,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Us(t) {
    var l = Ms(t);
    l.next === null && (l = t.alternate.memoizedState), Gu(
      t,
      l.next.queue,
      {},
      pl()
    );
  }
  function tf() {
    return kt(iu);
  }
  function Rs() {
    return jt().memoizedState;
  }
  function Hs() {
    return jt().memoizedState;
  }
  function jv(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = pl();
          t = Ce(e);
          var a = Me(l, t, e);
          a !== null && (dl(a, l, e), Ru(a, l, e)), l = { cache: Di() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function Gv(t, l, e) {
    var a = pl();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(t) ? Bs(l, e) : (e = bi(t, l, e, a), e !== null && (dl(e, t, a), Ys(e, l, a)));
  }
  function qs(t, l, e) {
    var a = pl();
    Gu(t, l, e, a);
  }
  function Gu(t, l, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (kn(t)) Bs(l, u);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var c = l.lastRenderedState, f = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = f, El(f, c))
            return Dn(t, l, u, 0), _t === null && An(), !1;
        } catch {
        }
      if (e = bi(t, l, u, a), e !== null)
        return dl(e, t, a), Ys(e, l, a), !0;
    }
    return !1;
  }
  function lf(t, l, e, a) {
    if (a = {
      lane: 2,
      revertLane: wf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(t)) {
      if (l) throw Error(v(479));
    } else
      l = bi(
        t,
        e,
        a,
        2
      ), l !== null && dl(l, t, 2);
  }
  function kn(t) {
    var l = t.alternate;
    return t === $ || l !== null && l === $;
  }
  function Bs(t, l) {
    xa = Ln = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function Ys(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      a &= t.pendingLanes, e |= a, l.lanes = e, jo(t, e);
    }
  }
  var In = {
    readContext: kt,
    use: Jn,
    useCallback: Ht,
    useContext: Ht,
    useEffect: Ht,
    useImperativeHandle: Ht,
    useLayoutEffect: Ht,
    useInsertionEffect: Ht,
    useMemo: Ht,
    useReducer: Ht,
    useRef: Ht,
    useState: Ht,
    useDebugValue: Ht,
    useDeferredValue: Ht,
    useTransition: Ht,
    useSyncExternalStore: Ht,
    useId: Ht,
    useHostTransitionStatus: Ht,
    useFormState: Ht,
    useActionState: Ht,
    useOptimistic: Ht,
    useMemoCache: Ht,
    useCacheRefresh: Ht,
    useEffectEvent: Ht
  }, js = {
    readContext: kt,
    use: Jn,
    useCallback: function(t, l) {
      return nl().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: kt,
    useEffect: Ss,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, $n(
        4194308,
        4,
        Ns.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return $n(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      $n(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = nl();
      l = l === void 0 ? null : l;
      var a = t();
      if (ma) {
        Se(!0);
        try {
          t();
        } finally {
          Se(!1);
        }
      }
      return e.memoizedState = [a, l], a;
    },
    useReducer: function(t, l, e) {
      var a = nl();
      if (e !== void 0) {
        var u = e(l);
        if (ma) {
          Se(!0);
          try {
            e(l);
          } finally {
            Se(!1);
          }
        }
      } else u = l;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = Gv.bind(
        null,
        $,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var l = nl();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = Fi(t);
      var l = t.queue, e = qs.bind(null, $, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: ki,
    useDeferredValue: function(t, l) {
      var e = nl();
      return Ii(e, t, l);
    },
    useTransition: function() {
      var t = Fi(!1);
      return t = Cs.bind(
        null,
        $,
        t.queue,
        !0,
        !1
      ), nl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var a = $, u = nl();
      if (tt) {
        if (e === void 0)
          throw Error(v(407));
        e = e();
      } else {
        if (e = l(), _t === null)
          throw Error(v(349));
        (ut & 127) !== 0 || us(a, l, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: l };
      return u.queue = n, Ss(cs.bind(null, a, n, t), [
        t
      ]), a.flags |= 2048, Va(
        9,
        { destroy: void 0 },
        ns.bind(
          null,
          a,
          n,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = nl(), l = _t.identifierPrefix;
      if (tt) {
        var e = wl, a = Kl;
        e = (a & ~(1 << 32 - hl(a) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = Kn++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = Uv++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: tf,
    useFormState: ys,
    useActionState: ys,
    useOptimistic: function(t) {
      var l = nl();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = lf.bind(
        null,
        $,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: Ki,
    useCacheRefresh: function() {
      return nl().memoizedState = jv.bind(
        null,
        $
      );
    },
    useEffectEvent: function(t) {
      var l = nl(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((mt & 2) !== 0)
          throw Error(v(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Gs = {
    readContext: kt,
    use: Jn,
    useCallback: Os,
    useContext: kt,
    useEffect: Wi,
    useImperativeHandle: zs,
    useInsertionEffect: _s,
    useLayoutEffect: ps,
    useMemo: As,
    useReducer: Fn,
    useRef: bs,
    useState: function() {
      return Fn(de);
    },
    useDebugValue: ki,
    useDeferredValue: function(t, l) {
      var e = jt();
      return Ds(
        e,
        bt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Fn(de)[0], l = jt().memoizedState;
      return [
        typeof t == "boolean" ? t : ju(t),
        l
      ];
    },
    useSyncExternalStore: as,
    useId: Rs,
    useHostTransitionStatus: tf,
    useFormState: hs,
    useActionState: hs,
    useOptimistic: function(t, l) {
      var e = jt();
      return os(e, bt, t, l);
    },
    useMemoCache: Ki,
    useCacheRefresh: Hs,
    useEffectEvent: Ts
  }, Xv = {
    readContext: kt,
    use: Jn,
    useCallback: Os,
    useContext: kt,
    useEffect: Wi,
    useImperativeHandle: zs,
    useInsertionEffect: _s,
    useLayoutEffect: ps,
    useMemo: As,
    useReducer: Ji,
    useRef: bs,
    useState: function() {
      return Ji(de);
    },
    useDebugValue: ki,
    useDeferredValue: function(t, l) {
      var e = jt();
      return bt === null ? Ii(e, t, l) : Ds(
        e,
        bt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Ji(de)[0], l = jt().memoizedState;
      return [
        typeof t == "boolean" ? t : ju(t),
        l
      ];
    },
    useSyncExternalStore: as,
    useId: Rs,
    useHostTransitionStatus: tf,
    useFormState: Es,
    useActionState: Es,
    useOptimistic: function(t, l) {
      var e = jt();
      return bt !== null ? os(e, bt, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: Ki,
    useCacheRefresh: Hs,
    useEffectEvent: Ts
  };
  function ef(t, l, e, a) {
    l = t.memoizedState, e = e(a, l), e = e == null ? l : Y({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var af = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var a = pl(), u = Ce(a);
      u.payload = l, e != null && (u.callback = e), l = Me(t, u, a), l !== null && (dl(l, t, a), Ru(l, t, a));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var a = pl(), u = Ce(a);
      u.tag = 1, u.payload = l, e != null && (u.callback = e), l = Me(t, u, a), l !== null && (dl(l, t, a), Ru(l, t, a));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = pl(), a = Ce(e);
      a.tag = 2, l != null && (a.callback = l), l = Me(t, a, e), l !== null && (dl(l, t, e), Ru(l, t, e));
    }
  };
  function Xs(t, l, e, a, u, n, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, n, c) : l.prototype && l.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function xs(t, l, e, a) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, a), l.state !== t && af.enqueueReplaceState(l, l.state, null);
  }
  function da(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l)
        a !== "ref" && (e[a] = l[a]);
    }
    if (t = t.defaultProps) {
      e === l && (e = Y({}, e));
      for (var u in t)
        e[u] === void 0 && (e[u] = t[u]);
    }
    return e;
  }
  function Qs(t) {
    On(t);
  }
  function Vs(t) {
    console.error(t);
  }
  function Zs(t) {
    On(t);
  }
  function Pn(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Ls(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function uf(t, l, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Pn(t, l);
    }, e;
  }
  function Ks(t) {
    return t = Ce(t), t.tag = 3, t;
  }
  function ws(t, l, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      t.payload = function() {
        return u(n);
      }, t.callback = function() {
        Ls(l, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Ls(l, e, a), typeof u != "function" && (Ge === null ? Ge = /* @__PURE__ */ new Set([this]) : Ge.add(this));
      var f = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: f !== null ? f : ""
      });
    });
  }
  function xv(t, l, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (l = e.alternate, l !== null && na(
        l,
        e,
        u,
        !0
      ), e = It.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return al === null ? Sc() : e.alternate === null && qt === 0 && (qt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Xn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : l.add(a), Zf(t, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Xn ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Zf(t, a, u)), !1;
        }
        throw Error(v(435, e.tag));
      }
      return Zf(t, a, u), Sc(), !1;
    }
    if (tt)
      return l = It.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = u, a !== Ni && (t = Error(v(422), { cause: a }), Au(Al(t, e)))) : (a !== Ni && (l = Error(v(423), {
        cause: a
      }), Au(
        Al(l, e)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = Al(a, e), u = uf(
        t.stateNode,
        a,
        u
      ), qi(t, u), qt !== 4 && (qt = 2)), !1;
    var n = Error(v(520), { cause: a });
    if (n = Al(n, e), wu === null ? wu = [n] : wu.push(n), qt !== 4 && (qt = 2), l === null) return !0;
    a = Al(a, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = u & -u, e.lanes |= t, t = uf(e.stateNode, a, t), qi(e, t), !1;
        case 1:
          if (l = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ge === null || !Ge.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Ks(u), ws(
              u,
              t,
              e,
              a
            ), qi(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var nf = Error(v(461)), xt = !1;
  function Zt(t, l, e, a) {
    l.child = t === null ? Wr(l, null, e, a) : sa(
      l,
      t.child,
      e,
      a
    );
  }
  function Js(t, l, e, a, u) {
    e = e.render;
    var n = l.ref;
    if ("ref" in a) {
      var c = {};
      for (var f in a)
        f !== "ref" && (c[f] = a[f]);
    } else c = a;
    return ca(l), a = Qi(
      t,
      l,
      e,
      c,
      n,
      u
    ), f = Vi(), t !== null && !xt ? (Zi(t, l, u), ve(t, l, u)) : (tt && f && Rn(l), l.flags |= 1, Zt(t, l, a, u), l.child);
  }
  function Fs(t, l, e, a, u) {
    if (t === null) {
      var n = e.type;
      return typeof n == "function" && !Si(n) && n.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = n, $s(
        t,
        l,
        n,
        a,
        u
      )) : (t = Mn(
        e.type,
        null,
        a,
        l,
        l.mode,
        u
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !vf(t, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(c, a) && t.ref === l.ref)
        return ve(t, l, u);
    }
    return l.flags |= 1, t = fe(n, a), t.ref = l.ref, t.return = l, l.child = t;
  }
  function $s(t, l, e, a, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Nu(n, a) && t.ref === l.ref)
        if (xt = !1, l.pendingProps = a = n, vf(t, u))
          (t.flags & 131072) !== 0 && (xt = !0);
        else
          return l.lanes = t.lanes, ve(t, l, u);
    }
    return cf(
      t,
      l,
      e,
      a,
      u
    );
  }
  function Ws(t, l, e, a) {
    var u = a.children, n = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, t !== null) {
          for (a = l.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, l.child = null;
        return ks(
          t,
          l,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && jn(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? Pr(l, n) : Yi(), ts(l);
      else
        return a = l.lanes = 536870912, ks(
          t,
          l,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (jn(l, n.cachePool), Pr(l, n), He(), l.memoizedState = null) : (t !== null && jn(l, null), Yi(), He());
    return Zt(t, l, u, e), l.child;
  }
  function Xu(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function ks(t, l, e, a, u) {
    var n = Mi();
    return n = n === null ? null : { parent: Gt._currentValue, pool: n }, l.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, t !== null && jn(l, null), Yi(), ts(l), t !== null && na(t, l, a, !0), l.childLanes = u, null;
  }
  function tc(t, l) {
    return l = lc(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Is(t, l, e) {
    return sa(l, t.child, null, e), t = tc(l, l.pendingProps), t.flags |= 2, bl(l), l.memoizedState = null, t;
  }
  function Qv(t, l, e) {
    var a = l.pendingProps, u = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (tt) {
        if (a.mode === "hidden")
          return t = tc(l, a), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xu(null, t);
        if (Gi(l), (t = zt) ? (t = Nd(
          t,
          Ml
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: pe !== null ? { id: Kl, overflow: wl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Br(t), e.return = l, l.child = e, wt = l, zt = null)) : t = null, t === null) throw ze(l);
        return l.lanes = 536870912, null;
      }
      return tc(l, a);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Gi(l), u)
        if (l.flags & 256)
          l.flags &= -257, l = Is(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(v(558));
      else if (xt || na(t, l, e, !1), u = (e & t.childLanes) !== 0, xt || u) {
        if (Ue.current === null) {
          if (a = _t, a !== null && (c = Go(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, la(t, c), dl(a, t, c), nf;
          Sc();
        }
        l = Is(
          t,
          l,
          e
        );
      } else
        t = n.treeContext, zt = Rl(c.nextSibling), wt = l, tt = !0, Ne = null, Ml = !1, t !== null && Gr(l, t), l = tc(l, a), l.flags |= 134221824;
      return l;
    }
    return t = fe(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Za(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(v(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function cf(t, l, e, a, u) {
    return ca(l), e = Qi(
      t,
      l,
      e,
      a,
      void 0,
      u
    ), a = Vi(), t !== null && !xt ? (Zi(t, l, u), ve(t, l, u)) : (tt && a && Rn(l), l.flags |= 1, Zt(t, l, e, u), l.child);
  }
  function Ps(t, l, e, a, u, n) {
    return ca(l), l.updateQueue = null, e = es(
      l,
      a,
      e,
      u
    ), ls(t), a = Vi(), t !== null && !xt ? (Zi(t, l, n), ve(t, l, n)) : (tt && a && Rn(l), l.flags |= 1, Zt(t, l, e, n), l.child);
  }
  function tm(t, l, e, a, u) {
    if (ca(l), l.stateNode === null) {
      var n = Ha, c = e.contextType;
      typeof c == "object" && c !== null && (n = kt(c)), n = new e(a, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = af, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = a, n.state = l.memoizedState, n.refs = {}, Ri(l), c = e.contextType, n.context = typeof c == "object" && c !== null ? kt(c) : Ha, n.state = l.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (ef(
        l,
        e,
        c,
        a
      ), n.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && af.enqueueReplaceState(n, n.state, null), qu(l, a, n, u), Hu(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !0;
    } else if (t === null) {
      n = l.stateNode;
      var f = l.memoizedProps, o = da(e, f);
      n.props = o;
      var y = n.context, E = e.contextType;
      c = Ha, typeof E == "object" && E !== null && (c = kt(E));
      var _ = e.getDerivedStateFromProps;
      E = typeof _ == "function" || typeof n.getSnapshotBeforeUpdate == "function", f = l.pendingProps !== f, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (f || y !== c) && xs(
        l,
        n,
        a,
        c
      ), De = !1;
      var m = l.memoizedState;
      n.state = m, qu(l, a, n, u), Hu(), y = l.memoizedState, f || m !== y || De ? (typeof _ == "function" && (ef(
        l,
        e,
        _,
        a
      ), y = l.memoizedState), (o = De || Xs(
        l,
        e,
        o,
        a,
        m,
        y,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = a, l.memoizedState = y), n.props = a, n.state = y, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), a = !1);
    } else {
      n = l.stateNode, Hi(t, l), c = l.memoizedProps, E = da(e, c), n.props = E, _ = l.pendingProps, m = n.context, y = e.contextType, o = Ha, typeof y == "object" && y !== null && (o = kt(y)), f = e.getDerivedStateFromProps, (y = typeof f == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== _ || m !== o) && xs(
        l,
        n,
        a,
        o
      ), De = !1, m = l.memoizedState, n.state = m, qu(l, a, n, u), Hu();
      var g = l.memoizedState;
      c !== _ || m !== g || De || t !== null && t.dependencies !== null && Bn(t.dependencies) ? (typeof f == "function" && (ef(
        l,
        e,
        f,
        a
      ), g = l.memoizedState), (E = De || Xs(
        l,
        e,
        E,
        a,
        m,
        g,
        o
      ) || t !== null && t.dependencies !== null && Bn(t.dependencies)) ? (y || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        o
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 1024), l.memoizedProps = a, l.memoizedState = g), n.props = a, n.state = g, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && m === t.memoizedState || (l.flags |= 1024), a = !1);
    }
    return n = a, Za(t, l), a = (l.flags & 128) !== 0, n || a ? (n = l.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && a ? (l.child = sa(
      l,
      t.child,
      null,
      u
    ), l.child = sa(
      l,
      null,
      e,
      u
    )) : Zt(t, l, e, u), l.memoizedState = n.state, t = l.child) : t = ve(
      t,
      l,
      u
    ), t;
  }
  function lm(t, l, e, a) {
    return aa(), l.flags |= 256, Zt(t, l, e, a), l.child;
  }
  var ff = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function of(t) {
    return { baseLanes: t, cachePool: Lr() };
  }
  function rf(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= _l), t;
  }
  function em(t, l, e) {
    var a = l.pendingProps, u = !1, n = (l.flags & 128) !== 0, c;
    if ((c = n) || (c = t !== null && t.memoizedState === null ? !1 : (Pt.current & 2) !== 0), c && (u = !0, l.flags &= -129), c = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (tt) {
        if (u ? Re(l) : He(), (t = zt) ? (t = Nd(
          t,
          Ml
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: pe !== null ? { id: Kl, overflow: wl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Br(t), e.return = l, l.child = e, wt = l, zt = null)) : t = null, t === null) throw ze(l);
        return oo(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (He(), u = l.mode, n = lc(
        { mode: "hidden", children: n },
        u
      ), a = ea(
        a,
        u,
        e,
        null
      ), n.return = l, a.return = l, n.sibling = a, l.child = n, a = l.child, a.memoizedState = of(e), a.childLanes = rf(
        t,
        c,
        e
      ), l.memoizedState = ff, Xu(null, a)) : (Re(l), sf(l, n));
    }
    var f = t.memoizedState;
    if (f !== null) {
      var o = f.dehydrated;
      if (o !== null)
        return Vv(
          t,
          l,
          n,
          c,
          a,
          o,
          f,
          e
        );
    }
    return u ? (He(), u = a.fallback, n = l.mode, f = t.child, o = f.sibling, a = fe(f, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = f.subtreeFlags & 1206910976, o !== null ? u = fe(o, u) : (u = ea(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = l, a.return = l, a.sibling = u, l.child = a, Xu(null, a), a = l.child, u = t.child.memoizedState, u === null ? u = of(e) : (n = u.cachePool, n !== null ? (f = Gt._currentValue, n = n.parent !== f ? { parent: f, pool: f } : n) : n = Lr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = rf(
      t,
      c,
      e
    ), l.memoizedState = ff, Xu(t.child, a)) : (Re(l), e = t.child, t = e.sibling, e = fe(e, {
      mode: "visible",
      children: a.children
    }), e.return = l, e.sibling = null, t !== null && (c = l.deletions, c === null ? (l.deletions = [t], l.flags |= 16) : c.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function sf(t, l) {
    return l = lc(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function lc(t, l) {
    return t = ol(22, t, null, l), t.lanes = 0, t;
  }
  function ec(t, l, e) {
    return sa(l, t.child, null, e), t = sf(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function Vv(t, l, e, a, u, n, c, f) {
    if (e)
      return l.flags & 256 ? (Re(l), l.flags &= -257, ec(
        t,
        l,
        f
      )) : l.memoizedState !== null ? (He(), l.child = t.child, l.flags |= 128, null) : (He(), n = u.fallback, c = l.mode, u = lc(
        { mode: "visible", children: u.children },
        c
      ), n = ea(
        n,
        c,
        f,
        null
      ), n.flags |= 2, u.return = l, n.return = l, u.sibling = n, l.child = u, sa(l, t.child, null, f), u = l.child, u.memoizedState = of(f), u.childLanes = rf(
        t,
        a,
        f
      ), l.memoizedState = ff, Xu(null, u));
    if (Re(l), oo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(v(419)), u.stack = "", u.digest = a, Au({ value: u, source: null, stack: null })), ec(
        t,
        l,
        f
      );
    }
    if (xt || na(t, l, f, !1), a = (f & t.childLanes) !== 0, xt || a) {
      if (Ue.current !== null)
        return ec(
          t,
          l,
          f
        );
      if (a = _t, a !== null && (u = Go(
        a,
        f
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, la(t, u), dl(a, t, u), nf;
      return fo(n) || Sc(), ec(
        t,
        l,
        f
      );
    }
    return fo(n) ? (l.flags |= 192, l.child = t.child, null) : (t = c.treeContext, zt = Rl(n.nextSibling), wt = l, tt = !0, Ne = null, Ml = !1, t !== null && Gr(l, t), l = sf(
      l,
      u.children
    ), l.flags |= 134221824, l);
  }
  function am(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l), qn(t.return, l, e);
  }
  function um(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && Zn(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function ac(t, l, e, a, u, n) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (c.isBackwards = l, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = u, c.treeForkCount = n);
  }
  function mf(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function df(t, l, e) {
    var a = l.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Pt.current;
    if (l.flags & 128)
      return Bu(l, c), null;
    var f = (c & 2) !== 0;
    if (f ? (c = c & 1 | 2, l.flags |= 128) : c &= 1, Bu(l, c), u === "backwards" && t !== null ? (mf(t), Zt(t, l, a, e), mf(t)) : Zt(t, l, a, e), a = tt ? Ou : 0, !f && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && am(t, e, l);
        else if (t.tag === 19)
          am(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (u) {
      case "backwards":
        e = um(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null, mf(l)), ac(
          l,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = l.child, l.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Zn(t) === null) {
            l.child = u;
            break;
          }
          t = u.sibling, u.sibling = e, e = u, u = t;
        }
        ac(
          l,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ac(
          l,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = um(l.child), e === null ? (u = l.child, l.child = null) : (u = e.sibling, e.sibling = null), ac(
          l,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return l.child;
  }
  function nm(t, l, e) {
    var a = l.pendingProps;
    return Oe(l, l.type, a.value), Zt(t, l, a.children, e), l.child;
  }
  function ve(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), je |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (na(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(v(153));
    if (l.child !== null) {
      for (t = l.child, e = fe(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = fe(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function vf(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Bn(t)));
  }
  function Zv(t, l, e) {
    switch (l.tag) {
      case 3:
        fn(l, l.stateNode.containerInfo), Oe(l, Gt, t.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        xc(l);
        break;
      case 4:
        fn(l, l.stateNode.containerInfo);
        break;
      case 10:
        Oe(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, Gi(l), null;
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Re(l), l.flags |= 128, null;
          a = na(
            t,
            l,
            e,
            !1
          );
          var u = l.child.childLanes;
          return a || (e & u) !== 0 ? em(t, l, e) : (Re(l), t = ve(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        Re(l);
        break;
      case 19:
        if (l.flags & 128)
          return df(
            t,
            l,
            e
          );
        if (u = (t.flags & 128) !== 0, a = (e & l.childLanes) !== 0, a || (na(
          t,
          l,
          e,
          !1
        ), a = (e & l.childLanes) !== 0), u) {
          if (a)
            return df(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (u = l.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Bu(l, Pt.current), a) break;
        return null;
      case 22:
        return l.lanes = 0, Ws(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        Oe(l, Gt, t.memoizedState.cache);
    }
    return ve(t, l, e);
  }
  function cm(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        xt = !0;
      else {
        if (!vf(t, e) && (l.flags & 128) === 0)
          return xt = !1, Zv(
            t,
            l,
            e
          );
        xt = (t.flags & 131072) !== 0;
      }
    else
      xt = !1, tt && (l.flags & 1048576) !== 0 && jr(l, Ou, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (t = oa(l.elementType), l.type = t, typeof t == "function")
            Si(t) ? (a = da(t, a), l.tag = 1, l = tm(
              null,
              l,
              t,
              a,
              e
            )) : (l.tag = 0, l = cf(
              null,
              l,
              t,
              a,
              e
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === C) {
                l.tag = 11, l = Js(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === Tt) {
                l.tag = 14, l = Fs(
                  null,
                  l,
                  t,
                  a,
                  e
                );
                break t;
              } else if (u === Lt) {
                l.tag = 10, l.type = t, l = nm(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = ot(t) || t, Error(v(306, l, ""));
          }
        }
        return l;
      case 0:
        return cf(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return a = l.type, u = da(
          a,
          l.pendingProps
        ), tm(
          t,
          l,
          a,
          u,
          e
        );
      case 3:
        t: {
          if (fn(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(v(387));
          a = l.pendingProps;
          var n = l.memoizedState;
          u = n.element, Hi(t, l), qu(l, a, null, e);
          var c = l.memoizedState;
          if (a = c.cache, Oe(l, Gt, a), a !== n.cache && Ai(
            l,
            [Gt],
            e,
            !0
          ), Hu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = lm(
                t,
                l,
                a,
                e
              );
              break t;
            } else if (a !== u) {
              u = Al(
                Error(v(424)),
                l
              ), Au(u), l = lm(
                t,
                l,
                a,
                e
              );
              break t;
            } else
              for (t = l.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, zt = Rl(t.firstChild), wt = l, tt = !0, Ne = null, Ml = !0, e = Wr(
                l,
                null,
                a,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (aa(), a === u) {
              l = ve(
                t,
                l,
                e
              );
              break t;
            }
            Zt(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return Za(t, l), t === null ? (e = Ud(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : tt || (l.stateNode = rd(
          l.type,
          l.pendingProps,
          Ee.current,
          l
        )) : l.memoizedState = Ud(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return xc(l), t === null && tt && (a = l.stateNode = Ad(
          l.type,
          l.pendingProps,
          Ee.current
        ), wt = l, Ml = !0, u = zt, Qe(l.type) ? (ro = u, zt = Rl(a.firstChild)) : zt = u), Zt(
          t,
          l,
          l.pendingProps.children,
          e
        ), Za(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && tt && ((u = a = zt) && (a = jy(
          a,
          l.type,
          l.pendingProps,
          Ml
        ), a !== null ? (l.stateNode = a, wt = l, zt = Rl(a.firstChild), Ml = !1, u = !0) : u = !1), u || ze(l)), xc(l), u = l.type, n = l.pendingProps, c = t !== null ? t.memoizedProps : null, a = n.children, lo(u, n) ? a = null : c !== null && lo(u, c) && (l.flags |= 32), l.memoizedState !== null && (u = Qi(
          t,
          l,
          Rv,
          null,
          null,
          e
        ), iu._currentValue = u), Za(t, l), Zt(t, l, a, e), l.child;
      case 6:
        return t === null && tt && ((t = e = zt) && (e = Gy(
          e,
          l.pendingProps,
          Ml
        ), e !== null ? (l.stateNode = e, wt = l, zt = null, t = !0) : t = !1), t || ze(l)), null;
      case 13:
        return em(t, l, e);
      case 4:
        return fn(
          l,
          l.stateNode.containerInfo
        ), a = l.pendingProps, t === null ? l.child = sa(
          l,
          null,
          a,
          e
        ) : Zt(t, l, a, e), l.child;
      case 11:
        return Js(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return a = l.pendingProps, Za(t, l), Zt(t, l, a, e), l.child;
      case 8:
        return Zt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Zt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return nm(t, l, e);
      case 9:
        return u = l.type._context, a = l.pendingProps.children, ca(l), u = kt(u), a = a(u), l.flags |= 1, Zt(t, l, a, e), l.child;
      case 14:
        return Fs(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return $s(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return df(t, l, e);
      case 31:
        return Qv(t, l, e);
      case 22:
        return Ws(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return ca(l), a = kt(Gt), t === null ? (u = Mi(), u === null && (u = _t, n = Di(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), l.memoizedState = { parent: a, cache: u }, Ri(l), Oe(l, Gt, u)) : ((t.lanes & e) !== 0 && (Hi(t, l), qu(l, null, null, e), Hu()), u = t.memoizedState, n = l.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, l.memoizedState = u, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = u), Oe(l, Gt, a)) : (a = n.cache, Oe(l, Gt, a), a !== u.cache && Ai(
          l,
          [Gt],
          e,
          !0
        ))), Zt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = l.pendingProps, a.name != null && a.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : tt && Rn(l), t !== null && t.memoizedProps.name !== a.name ? l.flags |= 4194816 : Za(t, l), Zt(t, l, a.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(v(156, l.tag));
  }
  function ye(t) {
    t.flags |= 4;
  }
  function yf(t, l, e, a, u) {
    var n;
    if ((n = (t.mode & 32) !== 0) && (n = e === null ? Bd(l, a) : Bd(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Qm()) t.flags |= 8192;
        else
          throw ra = Xn, Ui;
    } else t.flags &= -16777217;
  }
  function im(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Yd(l))
      if (Qm()) t.flags |= 8192;
      else
        throw ra = Xn, Ui;
  }
  function uc(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? Bo() : 536870912, t.lanes |= l, Fa |= l);
  }
  function xu(t, l) {
    if (!tt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function Ot(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, a = 0;
    if (l)
      for (var u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = e, l;
  }
  function Lv(t, l, e) {
    var a = l.pendingProps;
    switch (pi(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ot(l), null;
      case 1:
        return Ot(l), null;
      case 3:
        return e = l.stateNode, a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), se(Gt), Sa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && (Ya(l) ? ye(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, zi())), Ot(l), null;
      case 26:
        var u = l.type, n = l.memoizedState;
        return t === null ? (ye(l), n !== null ? (Ot(l), im(l, n)) : (Ot(l), yf(
          l,
          u,
          null,
          a,
          e
        ))) : n ? n !== t.memoizedState ? (ye(l), Ot(l), im(l, n)) : (Ot(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== a && ye(l), Ot(l), yf(
          l,
          u,
          t,
          a,
          e
        )), null;
      case 27:
        if (on(l), e = Ee.current, u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && ye(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(v(166));
            return Ot(l), l.subtreeFlags &= -33554433, null;
          }
          t = Zl.current, Ya(l) ? Xr(l) : (t = Ad(u, a, e), l.stateNode = t, ye(l));
        }
        return Ot(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if (on(l), u = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== a && ye(l);
        else {
          if (!a) {
            if (l.stateNode === null)
              throw Error(v(166));
            return Ot(l), l.subtreeFlags &= -33554433, null;
          }
          if (n = Zl.current, Ya(l))
            Xr(l);
          else {
            var c = ku(
              Ee.current
            );
            switch (n) {
              case 1:
                n = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = c.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? c.createElement(u, { is: a.is }) : c.createElement(u);
                }
            }
            n[Wt] = l, n[fl] = a;
            t: for (c = l.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === l) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === l)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            l.stateNode = n;
            t: switch (ll(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && ye(l);
          }
        }
        return Ot(l), l.subtreeFlags &= -33554433, yf(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== a && ye(l);
        else {
          if (typeof a != "string" && l.stateNode === null)
            throw Error(v(166));
          if (t = Ee.current, Ya(l)) {
            if (t = l.stateNode, e = l.memoizedProps, a = null, u = wt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[Wt] = l, t = !!(t.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || cd(t.nodeValue, e)), t || ze(l, !0);
          } else
            t = ku(t).createTextNode(
              a
            ), t[Wt] = l, l.stateNode = t;
        }
        return Ot(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ya(l), e !== null) {
            if (t === null) {
              if (!a) throw Error(v(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(v(557));
              t[Wt] = l;
            } else
              aa(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            Ot(l), t = !1;
          } else
            e = zi(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (bl(l), l) : (bl(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(v(558));
        }
        return Ot(l), null;
      case 13:
        if (a = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Ya(l), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(v(318));
              if (u = l.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(v(317));
              u[Wt] = l;
            } else
              aa(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            Ot(l), u = !1;
          } else
            u = zi(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return l.flags & 256 ? (bl(l), l) : (bl(l), null);
        }
        return bl(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = a !== null, t = t !== null && t.memoizedState !== null, e && (a = l.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), uc(l, l.updateQueue), Ot(l), null);
      case 4:
        return Sa(), t === null && Wf(l.stateNode.containerInfo), l.flags |= 67108864, Ot(l), null;
      case 10:
        return se(l.type), Ot(l), null;
      case 19:
        if (Xi(l), a = l.memoizedState, a === null) return Ot(l), null;
        if (u = (l.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) xu(a, !1);
          else {
            if (qt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = Zn(t), n !== null) {
                  for (l.flags |= 128, xu(a, !1), t = n.updateQueue, l.updateQueue = t, uc(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    qr(e, t), e = e.sibling;
                  return Bu(
                    l,
                    Pt.current & 1 | 2
                  ), tt && oe(l, a.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            a.tail !== null && vl() > hc && (l.flags |= 128, u = !0, xu(a, !1), l.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Zn(n), t !== null) {
              if (l.flags |= 128, u = !0, t = t.updateQueue, l.updateQueue = t, uc(l, t), xu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !tt)
                return Ot(l), null;
            } else
              2 * vl() - a.renderingStartTime > hc && e !== 536870912 && (l.flags |= 128, u = !0, xu(a, !1), l.lanes = 4194304);
          a.isBackwards ? (n.sibling = l.child, l.child = n) : (t = a.last, t !== null ? t.sibling = n : l.child = n, a.last = n);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = vl(), t.sibling = null, n = Pt.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || tt ? Bu(l, n) : (e = n, Nt(It, l), Nt(Pt, e), al === null && (al = l)), tt && oe(l, a.treeForkCount), t;
        }
        return Ot(l), null;
      case 22:
      case 23:
        return bl(l), ji(), a = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (l.flags |= 8192) : a && (l.flags |= 8192), a ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (Ot(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : Ot(l), e = l.updateQueue, e !== null && uc(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), a = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (a = l.memoizedState.cachePool.pool), a !== e && (l.flags |= 2048), t !== null && $t(fa), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), se(Gt), Ot(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, Ot(l), null;
    }
    throw Error(v(156, l.tag));
  }
  function Kv(t, l) {
    switch (pi(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return se(Gt), Sa(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return on(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (bl(l), l.alternate === null)
            throw Error(v(340));
          aa();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (bl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(v(340));
          aa();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Xi(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return Sa(), null;
      case 10:
        return se(l.type), null;
      case 22:
      case 23:
        return bl(l), ji(), t !== null && $t(fa), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return se(Gt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function fm(t, l) {
    switch (pi(l), l.tag) {
      case 3:
        se(Gt), Sa();
        break;
      case 26:
      case 27:
      case 5:
        on(l);
        break;
      case 4:
        Sa();
        break;
      case 31:
        l.memoizedState !== null && bl(l);
        break;
      case 13:
        bl(l);
        break;
      case 19:
        Xi(l);
        break;
      case 10:
        se(l.type);
        break;
      case 22:
      case 23:
        bl(l), ji(), t !== null && $t(fa);
        break;
      case 24:
        se(Gt);
    }
  }
  function Qu(t, l) {
    try {
      var e = l.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var n = e.create, c = e.inst;
            a = n(), c.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (f) {
      gt(l, l.return, f);
    }
  }
  function qe(t, l, e) {
    try {
      var a = l.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, f = c.destroy;
            if (f !== void 0) {
              c.destroy = void 0, u = l;
              var o = e, y = f;
              try {
                y();
              } catch (E) {
                gt(
                  u,
                  o,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (E) {
      gt(l, l.return, E);
    }
  }
  function om(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        Ir(l, e);
      } catch (a) {
        gt(t, t.return, a);
      }
    }
  }
  function rm(t, l, e) {
    e.props = da(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      gt(t, l, a);
    }
  }
  function Jl(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, n = ce(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = gd(n)), a = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new Nl(t);
              S(
                t.child,
                !1,
                By,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(a) : e.current = a;
      }
    } catch (f) {
      gt(t, l, f);
    }
  }
  function tl(t, l) {
    var e = t.ref, a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          gt(t, l, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          gt(t, l, u);
        }
      else e.current = null;
  }
  function nc(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        pd(
          t.stateNode,
          l[e]
        );
  }
  function sm(t) {
    for (var l = t.return; l !== null && (gf(l) && pd(t.stateNode, l.stateNode), !hf(l)); )
      l = l.return;
  }
  function Vu(t) {
    for (var l = t.return; l !== null && (gf(l) && Yy(t.stateNode, l.stateNode), !hf(l)); )
      l = l.return;
  }
  function hf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function gf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ef(t) {
    var l = t.type, e = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      gt(t, t.return, u);
    }
  }
  function bf(t, l, e) {
    try {
      var a = t.stateNode;
      gy(a, t.type, e, l), a[fl] = l;
    } catch (u) {
      gt(t, t.return, u);
    }
  }
  function mm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Qe(t.type) || t.tag === 4;
  }
  function Sf(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || mm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Qe(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Tf(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(u), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Ll)), nc(t, a), rt = !0;
    else if (u !== 4 && (u === 27 && (nc(t, a), a = null, Qe(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (Tf(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        Tf(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function cc(t, l, e, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, l ? e.insertBefore(u, l) : e.appendChild(u), nc(t, a), rt = !0;
    else if (u !== 4 && (u === 27 && (nc(t, a), a = null, Qe(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (cc(
        t,
        l,
        e,
        a
      ), t = t.sibling; t !== null; )
        cc(
          t,
          l,
          e,
          a
        ), t = t.sibling;
  }
  function dm(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var a = t.type, u = l.attributes; u.length; )
        l.removeAttributeNode(u[0]);
      ll(l, a, e), l[Wt] = t, l[fl] = e;
    } catch (n) {
      gt(t, t.return, n);
    }
  }
  var ic = !1, Sl = null;
  function vm(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (ic = !0);
  }
  var Fl = null;
  function ym() {
    var t = Fl;
    return Fl = null, t;
  }
  var rl = 0;
  function La(t, l, e, a, u) {
    return rl = 0, hm(
      t.child,
      l,
      e,
      a,
      u
    );
  }
  function hm(t, l, e, a, u) {
    for (var n = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var f = uo(c);
          a.push(f), f.view && (n = !0);
        } else
          n || uo(c).view && (n = !0);
        ic = !0, yd(
          c,
          rl === 0 ? l : l + "_" + rl,
          e
        ), rl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || hm(
        t.child,
        l,
        e,
        a,
        u
      ) && (n = !0));
      t = t.sibling;
    }
    return n;
  }
  function $l(t, l) {
    for (; t !== null; )
      t.tag === 5 ? hd(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || $l(
        t.child,
        l
      )), t = t.sibling;
  }
  function fc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (fc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(v(544));
          var e = l.name;
          l = ie(l.default, l.share), l !== "none" && (La(
            t,
            e,
            l,
            null,
            !1
          ) || $l(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function _f(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, a = t.memoizedProps, u = ce(a, e), n = ie(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? La(t, u, n, null, !1) ? (fc(t), e.paired || l || Ia(t, a.onEnter)) : $l(t.child, !1) : fc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        _f(t, l), t = t.sibling;
    else fc(t);
  }
  function pf(t) {
    if (Sl !== null && Sl.size !== 0) {
      var l = Sl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = l.get(a);
                if (u !== void 0) {
                  var n = ie(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (La(
                    t,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = t.stateNode, u.paired = n, n.paired = u, Ia(t, e.onShare)) : $l(t.child, !1)), l.delete(a), l.size === 0) break;
                }
              }
            }
            pf(t);
          }
          t = t.sibling;
        }
    }
  }
  function Nf(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = ce(l, t.stateNode), a = Sl !== null ? Sl.get(e) : void 0, u = ie(
        l.default,
        a !== void 0 ? l.share : l.exit
      );
      u !== "none" && (La(t, e, u, null, !1) ? a !== void 0 ? (u = t.stateNode, a.paired = u, u.paired = a, Sl.delete(e), Ia(t, l.onShare)) : Ia(t, l.onExit) : $l(t.child, !1)), Sl !== null && pf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Nf(t), t = t.sibling;
    else
      Sl !== null && pf(t);
  }
  function gm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = ce(l, t.stateNode);
        l = ie(l.default, l.update), t.flags &= -5, l !== "none" && La(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && gm(t);
      t = t.sibling;
    }
  }
  function zf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, $l(t.child, !1));
          }
          zf(t);
        }
        t = t.sibling;
      }
  }
  function oc(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, $l(t.child, !1), zf(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        oc(t), t = t.sibling;
    else zf(t);
  }
  function Em(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? $l(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Em(t), t = t.sibling;
  }
  function Of(t, l, e, a, u, n, c) {
    for (var f = !1; l !== null; ) {
      if (l.tag === 5) {
        var o = l.stateNode;
        if (n !== null && rl < n.length) {
          var y = n[rl], E = uo(o);
          (y.view || E.view) && (f = !0);
          var _;
          if (_ = (t.flags & 4) === 0)
            if (E.clip) _ = !0;
            else {
              _ = y.rect;
              var m = E.rect;
              _ = _.y !== m.y || _.x !== m.x || _.height !== m.height || _.width !== m.width;
            }
          _ && (t.flags |= 4), E.abs ? E = !y.abs : (y = y.rect, E = E.rect, E = y.height !== E.height || y.width !== E.width), E && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && yd(
          o,
          rl === 0 ? e : e + "_" + rl,
          u
        ), f && (t.flags & 4) !== 0 || (Fl === null && (Fl = []), Fl.push(
          o,
          rl === 0 ? a : a + "_" + rl,
          l.memoizedProps
        )), rl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && c ? t.flags |= l.flags & 32 : Of(
        t,
        l.child,
        e,
        a,
        u,
        n,
        c
      ) && (f = !0));
      l = l.sibling;
    }
    return f;
  }
  function bm(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = t.stateNode, u = ce(e, a), n = ie(e.default, e.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var f = t.child;
        rl = 0, u = Of(
          a,
          f,
          u,
          u,
          n,
          c,
          !1
        ), (t.flags & 4) !== 0 && u && Ia(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && bm(t);
      t = t.sibling;
    }
  }
  var Jt = !1, yt = !1, Wl = !1, Af = !1, Sm = typeof WeakSet == "function" ? WeakSet : Set, Ft = null, kl = !1, Zu = !1, rc = !1, Df = !1;
  function wv(t, l, e) {
    if (t = t.containerInfo, Pf = fu, t = Nr(t), di(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, c = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var f = 0, o = -1, y = -1, E = 0, _ = 0, m = t, g = null;
            l: for (; ; ) {
              for (var A; m !== a || n !== 0 && m.nodeType !== 3 || (o = f + n), m !== c || u !== 0 && m.nodeType !== 3 || (y = f + u), m.nodeType === 3 && (f += m.nodeValue.length), (A = m.firstChild) !== null; )
                g = m, m = A;
              for (; ; ) {
                if (m === t) break l;
                if (g === a && ++E === n && (o = f), g === c && ++_ === u && (y = f), (A = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = A;
            }
            a = o === -1 || y === -1 ? null : { start: o, end: y };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (to = { focusedElem: t, selectionRange: a }, fu = !1, e = (e & 335544064) === e, Ft = l, l = e ? 9270 : 1024; Ft !== null; ) {
      if (t = Ft, e && (a = t.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Nf(a[n]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && vm(t), sc(e);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Nf(a), sc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && vm(t), sc(e);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & l) !== 0 && a !== null ? (a.return = t, Ft = a) : (e && gm(t), sc(e));
      }
    }
    Sl = null;
  }
  function sc(t) {
    for (; Ft !== null; ) {
      var l = Ft, e = t, a = l.alternate, u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = l.stateNode;
            try {
              var c = da(
                l.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (f) {
              gt(l, l.return, f);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = l.stateNode.containerInfo, e = a.nodeType, e === 9)
              io(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  io(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = ce(
            a.memoizedProps,
            a.stateNode
          ), u = l.memoizedProps, u = ie(u.default, u.update), u !== "none" && La(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(v(163));
      }
      if (a = l.sibling, a !== null) {
        a.return = l.return, Ft = a;
        break;
      }
      Ft = l.return;
    }
  }
  function Tm(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Il(t, e), a & 4 && Qu(5, e);
        break;
      case 1:
        if (Il(t, e), a & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (c) {
              gt(e, e.return, c);
            }
          else {
            var u = da(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              gt(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && om(e), a & 512 && Jl(e, e.return);
        break;
      case 3:
        if (Il(t, e), a & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            Ir(t, l);
          } catch (c) {
            gt(e, e.return, c);
          }
        }
        break;
      case 27:
        l === null && a & 4 && dm(e);
      case 26:
      case 5:
        Il(t, e), l === null && a & 4 && Ef(e), a & 512 && Jl(e, e.return);
        break;
      case 12:
        Il(t, e);
        break;
      case 31:
        Il(t, e), a & 4 && zm(t, e);
        break;
      case 13:
        Il(t, e), a & 4 && Om(t, e), a & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = uy.bind(
          null,
          e
        ), Xy(t, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Jt, !a) {
          var n = l !== null && l.memoizedState !== null || yt;
          l = Jt, u = yt, Jt = a, (yt = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Gl(
            t,
            e,
            a
          )) : Il(t, e), Jt = l, yt = u;
        }
        break;
      case 30:
        Il(t, e), a & 512 && Jl(e, e.return);
        break;
      case 7:
        a & 512 && Jl(e, e.return);
      default:
        Il(t, e);
    }
  }
  function Cf(t, l) {
    for (t = t.child; t !== null; )
      _m(t, l), t = t.sibling;
  }
  function _m(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = t.stateNode, n = t.memoizedProps.style, c = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (o) {
          gt(t, t.return, o);
        }
        Mf(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, rt = !0;
        } catch (o) {
          gt(t, t.return, o);
        }
        break;
      case 18:
        try {
          var f = t.stateNode;
          l ? vd(f, !0) : vd(t.stateNode, !1);
        } catch (o) {
          gt(t, t.return, o);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Cf(t, l);
        break;
      default:
        Cf(t, l);
    }
  }
  function Mf(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, a = l;
          switch (e.tag) {
            case 4:
              _m(e, a);
              break t;
            case 22:
              e.memoizedState === null && Mf(e, a);
              break t;
            default:
              Mf(e, a);
          }
        }
        t = t.sibling;
      }
  }
  function pm(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, pm(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && hn(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ut = null, sl = !1;
  function Yl(t, l, e) {
    for (e = e.child; e !== null; )
      Nm(t, l, e), e = e.sibling;
  }
  function Nm(t, l, e) {
    if (yl && typeof yl.onCommitFiberUnmount == "function")
      try {
        yl.onCommitFiberUnmount(mu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        yt || tl(e, l), Yl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !yt && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        yt || tl(e, l), Vu(e);
        var a = Ut, u = sl;
        Qe(e.type) && (Ut = e.stateNode, sl = !1), Yl(
          t,
          l,
          e
        ), Dd(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ut = a, sl = u;
        break;
      case 5:
        yt || tl(e, l), Vu(e);
      case 6:
        if (e.tag === 6 && Vu(e), a = Ut, u = sl, Ut = null, Yl(
          t,
          l,
          e
        ), Ut = a, sl = u, Ut !== null)
          if (sl)
            try {
              (Ut.nodeType === 9 ? Ut.body : Ut.nodeName === "HTML" ? Ut.ownerDocument.body : Ut).removeChild(e.stateNode), rt = !0;
            } catch (n) {
              gt(
                e,
                l,
                n
              );
            }
          else
            try {
              Ut.removeChild(e.stateNode), rt = !0;
            } catch (n) {
              gt(
                e,
                l,
                n
              );
            }
        break;
      case 18:
        Ut !== null && (sl ? (t = Ut, dd(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), ou(t)) : dd(Ut, e.stateNode));
        break;
      case 4:
        a = Ut, u = sl, Ut = e.stateNode.containerInfo, sl = !0, Yl(
          t,
          l,
          e
        ), Ut = a, sl = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        qe(2, e, l), yt || qe(4, e, l), Yl(
          t,
          l,
          e
        );
        break;
      case 1:
        yt || (tl(e, l), a = e.stateNode, typeof a.componentWillUnmount == "function" && rm(
          e,
          l,
          a
        )), Yl(
          t,
          l,
          e
        );
        break;
      case 21:
        Yl(
          t,
          l,
          e
        );
        break;
      case 22:
        yt = (a = yt) || e.memoizedState !== null, Yl(
          t,
          l,
          e
        ), yt = a;
        break;
      case 30:
        tl(e, l), Yl(
          t,
          l,
          e
        );
        break;
      case 7:
        yt || tl(e, l), Yl(
          t,
          l,
          e
        );
        break;
      default:
        Yl(
          t,
          l,
          e
        );
    }
  }
  function zm(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        ou(t);
      } catch (e) {
        gt(l, l.return, e);
      }
    }
  }
  function Om(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        ou(t);
      } catch (e) {
        gt(l, l.return, e);
      }
  }
  function Jv(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new Sm()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new Sm()), l;
      default:
        throw Error(v(435, t.tag));
    }
  }
  function mc(t, l) {
    var e = Jv(t);
    l.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = ny.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function cl(t, l, e) {
    var a = l.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = t, f = l, o = f;
        t: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Qe(o.type)) {
                Ut = o.stateNode, sl = !1;
                break t;
              }
              break;
            case 5:
              Ut = o.stateNode, sl = !1;
              break t;
            case 3:
            case 4:
              Ut = o.stateNode.containerInfo, sl = !0;
              break t;
          }
          o = o.return;
        }
        if (Ut === null) throw Error(v(160));
        Nm(c, f, n), Ut = null, sl = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        Am(l, t, e), l = l.sibling;
  }
  var jl = null;
  function Am(t, l, e) {
    var a = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var c = a[n];
            c.ref.impl = c.nextImpl;
          }
        cl(l, t, e), il(t), u & 4 && (qe(3, t, t.return), Qu(3, t), qe(5, t, t.return));
        break;
      case 1:
        cl(l, t, e), il(t), u & 512 && (yt || a === null || tl(a, a.return)), u & 64 && Jt && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (n = jl, cl(l, t, e), il(t), u & 512 && (yt || a === null || tl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = t.memoizedState, a === null)
            if (e === null)
              if (t.stateNode === null)
                if (Jt)
                  t.stateNode = rd(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, u = n.ownerDocument || n;
                    l: switch (l) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[yu] || a[Wt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(l), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), ll(a, l, e), a[Wt] = t, Kt(a), l = a;
                        break t;
                      case "link":
                        if (n = qd(
                          "link",
                          "href",
                          u
                        ).get(l + (e.href || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(c, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), ll(a, l, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = qd(
                          "meta",
                          "content",
                          u
                        ).get(l + (e.content || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(c, 1);
                              break l;
                            }
                        }
                        a = u.createElement(l), ll(a, l, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(v(468, l));
                    }
                    a[Wt] = t, Kt(a), l = a;
                  }
                  t.stateNode = l;
                }
              else
                Jt || yo(n, t.type, t.stateNode);
            else
              t.stateNode = Hd(
                n,
                e,
                t.memoizedProps
              );
          else
            u !== e ? (u === null ? (l = a.stateNode, l === null || yt || l.parentNode.removeChild(l)) : u.count--, e === null ? Jt || yo(n, t.type, t.stateNode) : Hd(n, e, t.memoizedProps)) : e === null && t.stateNode !== null && bf(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        cl(l, t, e), il(t), u & 512 && (yt || a === null || tl(a, a.return)), a !== null && u & 4 && bf(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wl, Wl = !1, cl(l, t, e), Wl = n, il(t), u & 512 && (yt || a === null || tl(a, a.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Oa(l, ""), rt = !0;
          } catch (E) {
            gt(t, t.return, E);
          }
        }
        u & 4 && t.stateNode != null && (l = t.memoizedProps, bf(
          t,
          l,
          a !== null ? a.memoizedProps : l
        )), u & 1024 && (Af = !0);
        break;
      case 6:
        if (cl(l, t, e), il(t), u & 4) {
          if (t.stateNode === null)
            throw Error(v(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, rt = !0;
          } catch (E) {
            gt(t, t.return, E);
          }
        }
        break;
      case 3:
        if (rt = !1, Ac = null, n = jl, jl = Iu(l.containerInfo), cl(l, t, e), jl = n, il(t), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ou(l.containerInfo);
          } catch (E) {
            gt(t, t.return, E);
          }
        Af && (Af = !1, Dm(t)), rt = !1;
        break;
      case 4:
        u = Wl, Wl = Jt, a = Fo(), n = jl, jl = Iu(
          t.stateNode.containerInfo
        ), cl(l, t, e), il(t), jl = n, rt && Zu && (rc = !0), rt = a, Wl = u;
        break;
      case 12:
        cl(l, t, e), il(t);
        break;
      case 31:
        cl(l, t, e), il(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, mc(t, l)));
        break;
      case 13:
        cl(l, t, e), il(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yc = vl()), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, mc(t, l)));
        break;
      case 22:
        n = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var f = Jt, o = yt, y = Wl;
        Jt = f || n, Wl = y || n, yt = o || c, cl(l, t, e), yt = o, Wl = y, Jt = f, il(t), u & 8192 && (l = t.stateNode, l._visibility = n ? l._visibility & -2 : l._visibility | 1, !n || a === null || c || Jt || yt || (l = c || yt, e = Jt, a = yt, Jt = n || Jt, yt = l, Be(t, 2), Jt = e, yt = a), !n && Wl || Cf(t, n)), u & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, mc(t, e))));
        break;
      case 19:
        cl(l, t, e), il(t), u & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, mc(t, l)));
        break;
      case 30:
        u & 512 && (yt || a === null || tl(a, a.return)), u = Fo(), n = Zu, c = (e & 335544064) === e, f = t.memoizedProps, Zu = c && ie(
          f.default,
          f.update
        ) !== "none", cl(l, t, e), il(t), c && a !== null && rt && (t.flags |= 4), Zu = n, rt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (yt || a === null || tl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        cl(l, t, e), il(t);
    }
  }
  function il(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null; ) {
          if (mm(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = t.return; u !== null; ) {
          if (gf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (hf(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(v(160));
        switch (e.tag) {
          case 27:
            var f = e.stateNode, o = Sf(t);
            cc(
              t,
              o,
              f,
              c
            );
            break;
          case 5:
            var y = e.stateNode;
            e.flags & 32 && (Oa(y, ""), e.flags &= -33);
            var E = Sf(t);
            cc(
              t,
              E,
              y,
              c
            );
            break;
          case 3:
          case 4:
            var _ = e.stateNode.containerInfo, m = Sf(t);
            Tf(
              t,
              m,
              _,
              c
            );
            break;
          default:
            throw Error(v(161));
        }
      } catch (g) {
        gt(t, t.return, g);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Dm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        Dm(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, fu = !0, l.reset(), fu = !1), t = t.sibling;
      }
  }
  function Ka(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        Cm(l, t), l = l.sibling;
    else bm(l);
  }
  function Cm(t, l) {
    var e = t.alternate;
    if (e === null) _f(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Df = kl = !1, ym(), Ka(l, t), !kl && !rc) {
            if (t = Fl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                e = t[a];
                var u = t[a + 1];
                hd(e, t[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Df = !0;
          }
          Fl = null;
          break;
        case 5:
          Ka(l, t);
          break;
        case 4:
          a = kl, kl = !1, Ka(l, t), kl && (rc = !0), kl = a;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? _f(t, !1) : Ka(l, t));
          break;
        case 30:
          a = kl, u = ym(), kl = !1, Ka(l, t), kl && (t.flags |= 4);
          var n = t.memoizedProps, c = t.stateNode;
          l = ce(n, c), c = ce(e.memoizedProps, c);
          var f = ie(n.default, n.update);
          f === "none" ? l = !1 : (n = e.memoizedState, e.memoizedState = null, e = t.child, rl = 0, l = Of(
            t,
            e,
            l,
            c,
            f,
            n,
            !0
          ), rl !== (n === null ? 0 : n.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (Ia(
            t,
            t.memoizedProps.onUpdate
          ), Fl = u) : u !== null && (u.push.apply(u, Fl), Fl = u), kl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ka(l, t);
      }
  }
  function Il(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Tm(t, l.alternate, l), l = l.sibling;
  }
  function Be(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, a = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          qe(4, e, e.return), Be(
            e,
            a
          );
          break;
        case 1:
          tl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && rm(
            e,
            e.return,
            u
          ), Be(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Dd(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          tl(e, e.return), e.tag !== 5 && e.tag !== 27 || Vu(e), Be(
            e,
            a
          );
          break;
        case 6:
          Vu(e);
          break;
        case 26:
          tl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || yt || u.parentNode.removeChild(u), Be(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Be(
            e,
            a
          );
          break;
        case 30:
          tl(e, e.return), Be(
            e,
            a
          );
          break;
        case 7:
          tl(e, e.return);
        default:
          Be(
            e,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Gl(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var a = l.alternate, u = t, n = l, c = n.flags, f = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Gl(
            u,
            n,
            e
          ), Qu(4, n);
          break;
        case 1:
          if (Gl(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              gt(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var y = u.shared.hiddenCallbacks;
              if (y !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < y.length; u++)
                  kr(y[u], o);
            } catch (E) {
              gt(a, a.return, E);
            }
          }
          f && c & 64 && om(n), Jl(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && dm(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || sm(n), Gl(
            u,
            n,
            e
          ), f && a === null && c & 4 && Ef(n), Jl(n, n.return);
          break;
        case 6:
          sm(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Jt || yo(
            Iu(o.ownerDocument),
            n.type,
            o
          ), Gl(
            u,
            n,
            e
          ), f && a === null && c & 4 && Ef(n), Jl(n, n.return);
          break;
        case 12:
          Gl(
            u,
            n,
            e
          );
          break;
        case 31:
          Gl(
            u,
            n,
            e
          ), f && c & 4 && zm(u, n);
          break;
        case 13:
          Gl(
            u,
            n,
            e
          ), f && c & 4 && Om(u, n);
          break;
        case 22:
          n.memoizedState === null && Gl(
            u,
            n,
            e
          ), Jl(n, n.return);
          break;
        case 30:
          Gl(
            u,
            n,
            e
          ), Jl(n, n.return);
          break;
        case 7:
          Jl(n, n.return);
        default:
          Gl(
            u,
            n,
            e
          );
      }
      l = l.sibling;
    }
  }
  function Uf(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Du(e));
  }
  function Rf(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Du(t));
  }
  function Ul(t, l, e, a) {
    var u = (e & 335544064) === e;
    if (l.subtreeFlags & (u ? 10262 : 10256))
      for (l = l.child; l !== null; )
        Mm(
          t,
          l,
          e,
          a
        ), l = l.sibling;
    else u && Em(l);
  }
  function Mm(t, l, e, a) {
    var u = (e & 335544064) === e;
    u && l.alternate === null && l.return !== null && l.return.alternate !== null && oc(l);
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ul(
          t,
          l,
          e,
          a
        ), n & 2048 && Qu(9, l);
        break;
      case 1:
        Ul(
          t,
          l,
          e,
          a
        );
        break;
      case 3:
        Ul(
          t,
          l,
          e,
          a
        ), u && Df && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), n & 2048 && (n = null, l.alternate !== null && (n = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== n && (l.refCount++, n != null && Du(n)));
        break;
      case 12:
        if (n & 2048) {
          Ul(
            t,
            l,
            e,
            a
          ), n = l.stateNode;
          try {
            var c = l.memoizedProps, f = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              f,
              l.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (y) {
            gt(l, l.return, y);
          }
        } else
          Ul(
            t,
            l,
            e,
            a
          );
        break;
      case 31:
        Ul(
          t,
          l,
          e,
          a
        );
        break;
      case 13:
        Ul(
          t,
          l,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = l.stateNode, f = l.alternate, l.memoizedState !== null ? (u && f !== null && f.memoizedState === null && oc(f), c._visibility & 2 ? Ul(
          t,
          l,
          e,
          a
        ) : Lu(
          t,
          l
        )) : (u && f !== null && f.memoizedState !== null && oc(l), c._visibility & 2 ? Ul(
          t,
          l,
          e,
          a
        ) : (c._visibility |= 2, wa(
          t,
          l,
          e,
          a,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Uf(f, l);
        break;
      case 24:
        Ul(
          t,
          l,
          e,
          a
        ), n & 2048 && Rf(l.alternate, l);
        break;
      case 30:
        u && (n = l.alternate, n !== null && ($l(n.child, !0), $l(l.child, !0))), Ul(
          t,
          l,
          e,
          a
        );
        break;
      default:
        Ul(
          t,
          l,
          e,
          a
        );
    }
  }
  function wa(t, l, e, a, u) {
    for (u = u && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var n = t, c = l, f = e, o = a, y = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            n,
            c,
            f,
            o,
            u
          ), Qu(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? wa(
            n,
            c,
            f,
            o,
            u
          ) : Lu(
            n,
            c
          ) : (E._visibility |= 2, wa(
            n,
            c,
            f,
            o,
            u
          )), u && y & 2048 && Uf(
            c.alternate,
            c
          );
          break;
        case 24:
          wa(
            n,
            c,
            f,
            o,
            u
          ), u && y & 2048 && Rf(c.alternate, c);
          break;
        default:
          wa(
            n,
            c,
            f,
            o,
            u
          );
      }
      l = l.sibling;
    }
  }
  function Lu(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, a = l, u = a.flags;
        switch (a.tag) {
          case 22:
            Lu(e, a), u & 2048 && Uf(
              a.alternate,
              a
            );
            break;
          case 24:
            Lu(e, a), u & 2048 && Rf(a.alternate, a);
            break;
          default:
            Lu(e, a);
        }
        l = l.sibling;
      }
  }
  var va = 8192;
  function ya(t, l, e) {
    if (t.subtreeFlags & va)
      for (t = t.child; t !== null; )
        Um(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function Um(t, l, e) {
    switch (t.tag) {
      case 26:
        ya(
          t,
          l,
          e
        ), t.flags & va && (t.memoizedState !== null ? Py(
          e,
          jl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && Gd(e, t)));
        break;
      case 5:
        ya(
          t,
          l,
          e
        ), t.flags & va && (t = t.stateNode, (l & 335544128) === l && Gd(e, t));
        break;
      case 3:
      case 4:
        var a = jl;
        jl = Iu(t.stateNode.containerInfo), ya(
          t,
          l,
          e
        ), jl = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = va, va = 16777216, ya(
          t,
          l,
          e
        ), va = a) : ya(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & va) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var u = t.stateNode;
          u.paired = null, Sl === null && (Sl = /* @__PURE__ */ new Map()), Sl.set(a, u);
        }
        ya(
          t,
          l,
          e
        );
        break;
      default:
        ya(
          t,
          l,
          e
        );
    }
  }
  function Rm(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function Ku(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Ft = a, qm(
            a,
            t
          );
        }
      Rm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Hm(t), t = t.sibling;
  }
  function Hm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ku(t), t.flags & 2048 && qe(9, t, t.return);
        break;
      case 3:
        Ku(t);
        break;
      case 12:
        Ku(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, dc(t)) : Ku(t);
        break;
      default:
        Ku(t);
    }
  }
  function dc(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          Ft = a, qm(
            a,
            t
          );
        }
      Rm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, l, l.return), dc(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, dc(l));
          break;
        default:
          dc(l);
      }
      t = t.sibling;
    }
  }
  function qm(t, l) {
    for (; Ft !== null; ) {
      var e = Ft;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          qe(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Du(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Ft = a;
      else
        t: for (e = t; Ft !== null; ) {
          a = Ft;
          var u = a.sibling, n = a.return;
          if (pm(a), a === e) {
            Ft = null;
            break t;
          }
          if (u !== null) {
            u.return = n, Ft = u;
            break t;
          }
          Ft = n;
        }
    }
  }
  var Fv = {
    getCacheForType: function(t) {
      var l = kt(Gt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return kt(Gt).controller.signal;
    }
  }, $v = typeof WeakMap == "function" ? WeakMap : Map, mt = 0, _t = null, et = null, ut = 0, ht = 0, Tl = null, Ye = !1, Ja = !1, Hf = !1, he = 0, qt = 0, je = 0, ha = 0, vc = 0, _l = 0, Fa = 0, wu = null, ml = null, qf = !1, yc = 0, Bm = 0, hc = 1 / 0, gc = null, Ge = null, Rt = 0, Xl = null, ga = null, Pl = 0, Bf = 0, Yf = null, Ym = null, $a = null, Wa = null, ka = null, Ju = 0, Ec = null;
  function pl() {
    return (mt & 2) !== 0 && ut !== 0 ? ut & -ut : j.T !== null ? wf() : Xo();
  }
  function jm() {
    if (_l === 0)
      if ((ut & 536870912) === 0 || tt) {
        var t = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), _l = t;
      } else _l = 536870912;
    return t = It.current, t !== null && (t.flags |= 32), _l;
  }
  function Ia(t, l) {
    if (l != null) {
      var e = t.stateNode, a = e.ref;
      a === null && (a = e.ref = gd(
        ce(t.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(l.bind(null, a));
    }
  }
  function dl(t, l, e) {
    (t === _t && (ht === 2 || ht === 9) || t.cancelPendingCommit !== null) && (Pa(t, 0), Xe(
      t,
      ut,
      _l,
      !1
    )), vu(t, e), ((mt & 2) === 0 || t !== _t) && (t === _t && ((mt & 2) === 0 && (ha |= e), qt === 4 && Xe(
      t,
      ut,
      _l,
      !1
    )), te(t));
  }
  function Gm(t, l, e) {
    if ((mt & 6) !== 0) throw Error(v(327));
    var a = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || du(t, l), u = a ? Iv(t, l) : Gf(t, l, !0), n = a;
    do {
      if (u === 0) {
        Ja && !a && Xe(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, n && !Wv(e)) {
          u = Gf(t, l, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            l = c;
            t: {
              var f = t;
              u = wu;
              var o = f.current.memoizedState.isDehydrated;
              if (o && (Pa(f, c).flags |= 256), c = Gf(
                f,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Hf && !o) {
                  f.errorRecoveryDisabledLanes |= n, ha |= n, u = 4;
                  break t;
                }
                n = ml, ml = u, n !== null && (ml === null ? ml = n : ml.push.apply(
                  ml,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Pa(t, 0), Xe(t, l, 0, !0);
          break;
        }
        t: {
          switch (a = t, n = u, n) {
            case 0:
            case 1:
              throw Error(v(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              Xe(
                a,
                l,
                _l,
                !Ye
              );
              break t;
            case 2:
              ml = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(v(329));
          }
          if ((l & 62914560) === l && (u = yc + 300 - vl(), 10 < u)) {
            if (Xe(
              a,
              l,
              _l,
              !Ye
            ), vn(a, 0, !0) !== 0) break t;
            Pl = l, a.timeoutHandle = ao(
              Xm.bind(
                null,
                a,
                e,
                ml,
                gc,
                qf,
                l,
                _l,
                ha,
                Fa,
                Ye,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          Xm(
            a,
            e,
            ml,
            gc,
            qf,
            l,
            _l,
            ha,
            Fa,
            Ye,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    te(t);
  }
  function Xm(t, l, e, a, u, n, c, f, o, y, E, _, m, g) {
    t.timeoutHandle = -1;
    var A = l.subtreeFlags, R = (n & 335544064) === n;
    if (_ = null, (R || A & 8192 || (A & 16785408) === 16785408) && (_ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ll
    }, Sl = null, Um(
      l,
      n,
      _
    ), R && (A = _, R = t.containerInfo, R = (R.nodeType === 9 ? R : R.ownerDocument).__reactViewTransition, R != null && (A.count++, A.waitingForViewTransition = !0, A = ln.bind(A), R.finished.then(A, A))), A = (n & 62914560) === n ? yc - vl() : (n & 4194048) === n ? Bm - vl() : 0, A = th(
      _,
      A
    ), A !== null)) {
      Pl = n, t.cancelPendingCommit = A(
        Jm.bind(
          null,
          t,
          l,
          n,
          e,
          a,
          u,
          c,
          f,
          o,
          y,
          E,
          _,
          null,
          m,
          g
        )
      ), Xe(t, n, c, !y);
      return;
    }
    Jm(
      t,
      l,
      n,
      e,
      a,
      u,
      c,
      f,
      o,
      y,
      E,
      _
    );
  }
  function Wv(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!El(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function Xe(t, l, e, a) {
    l = qo(t, l), l &= ~vc, l &= ~ha, t.suspendedLanes |= l, t.pingedLanes &= ~l, a && (t.warmLanes |= l), a = t.expirationTimes;
    for (var u = l; 0 < u; ) {
      var n = 31 - hl(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && Yo(t, e, l);
  }
  function bc() {
    return (mt & 6) === 0 ? (Fu(0), !1) : !0;
  }
  function jf() {
    if (et !== null) {
      if (ht === 0)
        var t = et.return;
      else
        t = et, re = ua = null, Li(t), Xa = null, Uu = 0, t = et;
      for (; t !== null; )
        fm(t.alternate, t), t = t.return;
      et = null;
    }
  }
  function Pa(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, Sy(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), Pl = 0, jf(), _t = t, et = e = fe(t.current, null), ut = l, ht = 0, Tl = null, Ye = !1, Ja = du(t, l), Hf = !1, Fa = _l = vc = ha = je = qt = 0, ml = wu = null, qf = !1, he = qo(t, l), An(), e;
  }
  function xm(t, l) {
    $ = null, j.H = In, l === Ga || l === Gn ? (l = Jr(), ht = 3) : l === Ui ? (l = Jr(), ht = 4) : ht = l === nf ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, Tl = l, et === null && (qt = 1, Pn(
      t,
      Al(l, t.current)
    ));
  }
  function Qm() {
    var t = It.current;
    return t === null ? !0 : (ut & 4194048) === ut ? al === null : (ut & 62914560) === ut || (ut & 536870912) !== 0 ? t === al : !1;
  }
  function Vm() {
    var t = j.H;
    return j.H = In, t === null ? In : t;
  }
  function Zm() {
    var t = j.A;
    return j.A = Fv, t;
  }
  function Sc() {
    qt = 4, Ye || (ut & 4194048) !== ut && It.current !== null || (Ja = !0), (je & 134217727) === 0 && (ha & 134217727) === 0 || _t === null || Xe(
      _t,
      ut,
      _l,
      !1
    );
  }
  function Gf(t, l, e) {
    var a = mt;
    mt |= 2;
    var u = Vm(), n = Zm();
    (_t !== t || ut !== l) && (gc = null, Pa(t, l)), l = !1;
    var c = qt;
    t: do
      try {
        if (ht !== 0 && et !== null) {
          var f = et, o = Tl;
          switch (ht) {
            case 8:
              jf(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              It.current === null && (l = !0);
              var y = ht;
              if (ht = 0, Tl = null, tu(t, f, o, y), e && Ja) {
                c = 0;
                break t;
              }
              break;
            default:
              y = ht, ht = 0, Tl = null, tu(t, f, o, y);
          }
        }
        kv(), c = qt;
        break;
      } catch (E) {
        xm(t, E);
      }
    while (!0);
    return l && t.shellSuspendCounter++, re = ua = null, mt = a, j.H = u, j.A = n, et === null && (_t = null, ut = 0, An()), c;
  }
  function kv() {
    for (; et !== null; ) Lm(et);
  }
  function Iv(t, l) {
    var e = mt;
    mt |= 2;
    var a = Vm(), u = Zm();
    _t !== t || ut !== l ? (gc = null, hc = vl() + 500, Pa(t, l)) : Ja = du(
      t,
      l
    );
    t: do
      try {
        if (ht !== 0 && et !== null) {
          l = et;
          var n = Tl;
          l: switch (ht) {
            case 1:
              ht = 0, Tl = null, tu(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (Kr(n)) {
                ht = 0, Tl = null, Km(l);
                break;
              }
              l = function() {
                ht !== 2 && ht !== 9 || _t !== t || (ht = 7), te(t);
              }, n.then(l, l);
              break t;
            case 3:
              ht = 7;
              break t;
            case 4:
              ht = 5;
              break t;
            case 7:
              Kr(n) ? (ht = 0, Tl = null, Km(l)) : (ht = 0, Tl = null, tu(t, l, n, 7));
              break;
            case 5:
              var c = null;
              switch (et.tag) {
                case 26:
                  c = et.memoizedState;
                case 5:
                case 27:
                  var f = et;
                  if (c ? Yd(c) : f.stateNode.complete) {
                    ht = 0, Tl = null;
                    var o = f.sibling;
                    if (o !== null) et = o;
                    else {
                      var y = f.return;
                      y !== null ? (et = y, Tc(y)) : et = null;
                    }
                    break l;
                  }
              }
              ht = 0, Tl = null, tu(t, l, n, 5);
              break;
            case 6:
              ht = 0, Tl = null, tu(t, l, n, 6);
              break;
            case 8:
              jf(), qt = 6;
              break t;
            default:
              throw Error(v(462));
          }
        }
        Pv();
        break;
      } catch (E) {
        xm(t, E);
      }
    while (!0);
    return re = ua = null, j.H = a, j.A = u, mt = e, et !== null ? 0 : (_t = null, ut = 0, An(), qt);
  }
  function Pv() {
    for (; et !== null && !h0(); )
      Lm(et);
  }
  function Lm(t) {
    var l = cm(t.alternate, t, he);
    t.memoizedProps = t.pendingProps, l === null ? Tc(t) : et = l;
  }
  function Km(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = Ps(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          ut
        );
        break;
      case 11:
        l = Ps(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          ut
        );
        break;
      case 5:
        Li(l);
        var a = l;
        a === wt && (tt ? (Hn(a), a.tag === 5 && a.stateNode != null && (zt = a.stateNode)) : (Hn(a), tt = !0));
      default:
        fm(e, l), l = et = qr(l, he), l = cm(e, l, he);
    }
    t.memoizedProps = t.pendingProps, l === null ? Tc(t) : et = l;
  }
  function tu(t, l, e, a) {
    re = ua = null, Li(l), Xa = null, Uu = 0;
    var u = l.return;
    try {
      if (xv(
        t,
        u,
        l,
        e,
        ut
      )) {
        qt = 1, Pn(
          t,
          Al(e, t.current)
        ), et = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw et = u, n;
      qt = 1, Pn(
        t,
        Al(e, t.current)
      ), et = null;
      return;
    }
    l.flags & 32768 ? (tt || a === 1 ? t = !0 : Ja || (ut & 536870912) !== 0 ? t = !1 : (Ye = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = It.current, a !== null && a.tag === 13 && (a.flags |= 16384))), wm(l, t)) : Tc(l);
  }
  function Tc(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        wm(
          l,
          Ye
        );
        return;
      }
      t = l.return;
      var e = Lv(
        l.alternate,
        l,
        he
      );
      if (e !== null) {
        et = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        et = l;
        return;
      }
      et = l = t;
    } while (l !== null);
    qt === 0 && (qt = 5);
  }
  function wm(t, l) {
    do {
      var e = Kv(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, et = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        et = t;
        return;
      }
      et = t = e;
    } while (t !== null);
    qt = 6, et = null;
  }
  function Jm(t, l, e, a, u, n, c, f, o, y, E, _) {
    t.cancelPendingCommit = null;
    do
      _c();
    while (Rt !== 0);
    if ((mt & 6) !== 0) throw Error(v(327));
    if (l !== null) {
      if (l === t.current) throw Error(v(177));
      t === _t && (et = _t = null, ut = 0), ga = l, Xl = t, Pl = e, Yf = u, Ym = a, ty(
        t,
        l,
        e,
        c,
        f,
        o,
        _
      );
    }
  }
  function ty(t, l, e, a, u, n, c) {
    var f = l.lanes | l.childLanes;
    if (Bf = f, f |= Ei, O0(
      t,
      e,
      f,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? (ka = Dv(t), a = 10262) : (ka = null, a = 10256), (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, cy(rn, function() {
      return Vf(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), ic = !1, a = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || a) {
      a = j.T, j.T = null, u = w.p, w.p = 2, n = mt, mt |= 4;
      try {
        wv(t, l, e);
      } finally {
        mt = n, w.p = u, j.T = a;
      }
    }
    Rt = 1, ic ? $a = Oy(
      c,
      t.containerInfo,
      ka,
      Xf,
      xf,
      ey,
      Qf,
      Vf,
      ly
    ) : (Xf(), xf(), Qf());
  }
  function ly(t) {
    if (Rt !== 0) {
      var l = Xl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function ey() {
    Rt === 3 && (Rt = 0, Cm(ga, Xl), Rt = 4);
  }
  function Xf() {
    if (Rt === 1) {
      Rt = 0;
      var t = Xl, l = ga, e = Pl, a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        a = j.T, j.T = null;
        var u = w.p;
        w.p = 2;
        var n = mt;
        mt |= 4;
        try {
          Zu = rc = !1, Am(l, t, e), e = to;
          var c = Nr(t.containerInfo), f = e.focusedElem, o = e.selectionRange;
          if (c !== f && f && f.ownerDocument && pr(
            f.ownerDocument.documentElement,
            f
          )) {
            if (o !== null && di(f)) {
              var y = o.start, E = o.end;
              if (E === void 0 && (E = y), "selectionStart" in f)
                f.selectionStart = y, f.selectionEnd = Math.min(
                  E,
                  f.value.length
                );
              else {
                var _ = f.ownerDocument || document, m = _ && _.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), A = f.textContent.length, R = Math.min(o.start, A), W = o.end === void 0 ? R : Math.min(o.end, A);
                  !g.extend && R > W && (c = W, W = R, R = c);
                  var d = _r(
                    f,
                    R
                  ), r = _r(
                    f,
                    W
                  );
                  if (d && r && (g.rangeCount !== 1 || g.anchorNode !== d.node || g.anchorOffset !== d.offset || g.focusNode !== r.node || g.focusOffset !== r.offset)) {
                    var h = _.createRange();
                    h.setStart(d.node, d.offset), g.removeAllRanges(), R > W ? (g.addRange(h), g.extend(r.node, r.offset)) : (h.setEnd(r.node, r.offset), g.addRange(h));
                  }
                }
              }
            }
            for (_ = [], g = f; g = g.parentNode; )
              g.nodeType === 1 && _.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof f.focus == "function" && f.focus(), f = 0; f < _.length; f++) {
              var T = _[f];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          fu = !!Pf, to = Pf = null;
        } finally {
          mt = n, w.p = u, j.T = a;
        }
      }
      t.current = l, Rt = 2;
    }
  }
  function xf() {
    if (Rt === 2) {
      Rt = 0;
      var t = Xl, l = ga, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = j.T, j.T = null;
        var a = w.p;
        w.p = 2;
        var u = mt;
        mt |= 4;
        try {
          Tm(t, l.alternate, l);
        } finally {
          mt = u, w.p = a, j.T = e;
        }
      }
      Rt = 3;
    }
  }
  function Qf() {
    if (Rt === 4 || Rt === 3) {
      Rt = 0;
      var t = $a;
      $a = null, g0();
      var l = Xl, e = ga, a = Pl, u = Ym, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Rt = 5 : (Rt = 0, ga = Xl = null, Fm(l, l.pendingLanes)), n = l.pendingLanes, n === 0 && (Ge = null), $c(a), e = e.stateNode, yl && typeof yl.onCommitFiberRoot == "function")
        try {
          yl.onCommitFiberRoot(
            mu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = j.T, n = w.p, w.p = 2, j.T = null;
        try {
          for (var c = l.onRecoverableError, f = 0; f < u.length; f++) {
            var o = u[f];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          j.T = e, w.p = n;
        }
      }
      if (u = Wa, c = ka, ka = null, u !== null && (Wa = null, c === null && (c = []), t !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && t.finished.finally(e);
      (Pl & 3) !== 0 && _c(), te(l), n = l.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? l === Ec ? Ju++ : (Ju = 0, Ec = l) : (Ju = 0, Ec = null), Fu(0);
    }
  }
  function Fm(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Du(l)));
  }
  function _c() {
    return $a !== null && ($a.skipTransition(), $a = null), Xf(), xf(), Qf(), Vf();
  }
  function Vf() {
    if (Rt !== 5) return !1;
    var t = Xl, l = Bf;
    Bf = 0;
    var e = $c(Pl), a = j.T, u = w.p;
    try {
      w.p = 32 > e ? 32 : e, j.T = null, e = Yf, Yf = null;
      var n = Xl, c = Pl;
      if (Rt = 0, ga = Xl = null, Pl = 0, (mt & 6) !== 0) throw Error(v(331));
      var f = mt;
      if (mt |= 4, Hm(n.current), Mm(
        n,
        n.current,
        c,
        e
      ), mt = f, Fu(0, !1), yl && typeof yl.onPostCommitFiberRoot == "function")
        try {
          yl.onPostCommitFiberRoot(mu, n);
        } catch {
        }
      return !0;
    } finally {
      w.p = u, j.T = a, Fm(t, l);
    }
  }
  function $m(t, l, e) {
    l = Al(e, l), l = uf(t.stateNode, l, 2), t = Me(t, l, 2), t !== null && (vu(t, 2), te(t));
  }
  function gt(t, l, e) {
    if (t.tag === 3)
      $m(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          $m(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ge === null || !Ge.has(a))) {
            t = Al(e, t), e = Ks(2), a = Me(l, e, 2), a !== null && (ws(
              e,
              a,
              l,
              t
            ), vu(a, 2), te(a));
            break;
          }
        }
        l = l.return;
      }
  }
  function Zf(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new $v();
      var u = /* @__PURE__ */ new Set();
      a.set(l, u);
    } else
      u = a.get(l), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(l, u));
    u.has(e) || (Hf = !0, u.add(e), t = ay.bind(null, t, l, e), l.then(t, t));
  }
  function ay(t, l, e) {
    var a = t.pingCache;
    a !== null && a.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, _t === t && (ut & e) === e && ((qt === 4 || qt === 3 && (ut & 62914560) === ut && 300 > vl() - yc) && (mt & 2) === 0 ? Pa(t, 0) : vc |= e, Fa === ut && (Fa = 0)), te(t);
  }
  function Wm(t, l) {
    l === 0 && (l = Bo()), t = la(t, l), t !== null && (vu(t, l), te(t));
  }
  function uy(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), Wm(t, e);
  }
  function ny(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(v(314));
    }
    a !== null && a.delete(l), Wm(t, e);
  }
  function cy(t, l) {
    return Kc(t, l);
  }
  var lu = null, eu = null, Lf = !1, pc = !1, Kf = !1, xe = 0;
  function te(t) {
    t !== eu && t.next === null && (eu === null ? lu = eu = t : eu = eu.next = t), pc = !0, Lf || (Lf = !0, fy());
  }
  function Fu(t, l) {
    if (!Kf && pc) {
      Kf = !0;
      do
        for (var e = !1, a = lu; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, f = a.pingedLanes;
              n = (1 << 31 - hl(42 | t) + 1) - 1, n &= u & ~(c & ~f), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, td(a, n));
          } else
            n = ut, n = vn(
              a,
              a === _t ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || du(a, n) || (e = !0, td(a, n));
          a = a.next;
        }
      while (e);
      Kf = !1;
    }
  }
  function iy() {
    km();
  }
  function km() {
    pc = Lf = !1;
    var t = 0;
    xe !== 0 && by() && (t = xe);
    for (var l = vl(), e = null, a = lu; a !== null; ) {
      var u = a.next, n = Im(a, l);
      n === 0 ? (a.next = null, e === null ? lu = u : e.next = u, u === null && (eu = e)) : (e = a, (t !== 0 || (n & 3) !== 0) && (pc = !0)), a = u;
    }
    Rt !== 0 && Rt !== 5 || Fu(t), xe !== 0 && (xe = 0);
  }
  function Im(t, l) {
    for (var e = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - hl(n), f = 1 << c, o = u[c];
      o === -1 ? ((f & e) === 0 || (f & a) !== 0) && (u[c] = z0(f, l)) : o <= l && (t.expiredLanes |= f), n &= ~f;
    }
    if (l = _t, e = ut, e = vn(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, e === 0 || t === l && (ht === 2 || ht === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && wc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || du(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (a !== null && wc(a), $c(e)) {
        case 2:
        case 8:
          e = Ro;
          break;
        case 32:
          e = rn;
          break;
        case 268435456:
          e = Ho;
          break;
        default:
          e = rn;
      }
      return a = Pm.bind(null, t), e = Kc(e, a), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return a !== null && a !== null && wc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Pm(t, l) {
    if (Rt !== 0 && Rt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (_c() && t.callbackNode !== e)
      return null;
    var a = ut;
    return a = vn(
      t,
      t === _t ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Gm(t, a, l), Im(t, vl()), t.callbackNode != null && t.callbackNode === e ? Pm.bind(null, t) : null);
  }
  function td(t, l) {
    if (_c()) return null;
    Gm(t, l, !0);
  }
  function fy() {
    Ty(function() {
      (mt & 6) !== 0 ? Kc(
        Uo,
        iy
      ) : km();
    });
  }
  function wf() {
    if (xe === 0) {
      var t = ia;
      t === 0 && (t = sn, sn <<= 1, (sn & 261888) === 0 && (sn = 256)), xe = t;
    }
    return xe;
  }
  function ld(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : bn(t);
  }
  function oy(t, l, e, a, u) {
    if (l === "submit" && e && e.stateNode === u) {
      var n = ld(
        (u[fl] || null).action
      ), c = a.submitter;
      c && (l = (l = c[fl] || null) ? ld(l.formAction) : c.getAttribute("formAction"), l !== null && (n = l, c = null));
      var f = new pn(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (xe !== 0) {
                  var o = new FormData(u, c);
                  Pi(
                    e,
                    {
                      pending: !0,
                      data: o,
                      method: u.method,
                      action: n
                    },
                    null,
                    o
                  );
                }
              } else
                typeof n == "function" && (f.preventDefault(), o = new FormData(u, c), Pi(
                  e,
                  {
                    pending: !0,
                    data: o,
                    method: u.method,
                    action: n
                  },
                  n,
                  o
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Jf = 0; Jf < gi.length; Jf++) {
    var Ff = gi[Jf], ry = Ff.toLowerCase(), sy = Ff[0].toUpperCase() + Ff.slice(1);
    Bl(
      ry,
      "on" + sy
    );
  }
  Bl(Ar, "onAnimationEnd"), Bl(Dr, "onAnimationIteration"), Bl(Cr, "onAnimationStart"), Bl("dblclick", "onDoubleClick"), Bl("focusin", "onFocus"), Bl("focusout", "onBlur"), Bl(Sv, "onTransitionRun"), Bl(Tv, "onTransitionStart"), Bl(_v, "onTransitionCancel"), Bl(Mr, "onTransitionEnd"), Na("onMouseEnter", ["mouseout", "mouseover"]), Na("onMouseLeave", ["mouseout", "mouseover"]), Na("onPointerEnter", ["pointerout", "pointerover"]), Na("onPointerLeave", ["pointerout", "pointerover"]), Ie(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ie(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ie("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ie(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $u = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), my = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($u)
  );
  function ed(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e], u = a.event;
      a = a.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var c = a.length - 1; 0 <= c; c--) {
            var f = a[c], o = f.instance, y = f.currentTarget;
            if (f = f.listener, o !== n && u.isPropagationStopped())
              break t;
            n = f, u.currentTarget = y;
            try {
              n(u);
            } catch (E) {
              On(E);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (f = a[c], o = f.instance, y = f.currentTarget, f = f.listener, o !== n && u.isPropagationStopped())
              break t;
            n = f, u.currentTarget = y;
            try {
              n(u);
            } catch (E) {
              On(E);
            }
            u.currentTarget = null, n = o;
          }
      }
    }
  }
  function at(t, l) {
    var e = l[Qo];
    e === void 0 && (e = l[Qo] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    e.has(a) || (ad(l, t, 2, !1), e.add(a));
  }
  function $f(t, l, e) {
    var a = 0;
    l && (a |= 4), ad(
      e,
      t,
      a,
      l
    );
  }
  var Nc = "_reactListening" + Math.random().toString(36).slice(2);
  function Wf(t) {
    if (!t[Nc]) {
      t[Nc] = !0, Lo.forEach(function(e) {
        e !== "selectionchange" && (my.has(e) || $f(e, !1, t), $f(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Nc] || (l[Nc] = !0, $f("selectionchange", !1, l));
    }
  }
  function ad(t, l, e, a) {
    switch (wd(l)) {
      case 2:
        var u = uh;
        break;
      case 8:
        u = nh;
        break;
      default:
        u = go;
    }
    e = u.bind(
      null,
      l,
      e,
      t
    ), u = void 0, !ai || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: u
    }) : t.addEventListener(l, e, !0) : u !== void 0 ? t.addEventListener(l, e, {
      passive: u
    }) : t.addEventListener(l, e, !1);
  }
  function kf(t, l, e, a, u) {
    var n = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var f = a.stateNode.containerInfo;
          if (f === u) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; f !== null; ) {
            if (c = ke(f), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = c;
              continue t;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    ar(function() {
      var y = n, E = li(e), _ = [];
      t: {
        var m = Ur.get(t);
        if (m !== void 0) {
          var g = pn, A = t;
          switch (t) {
            case "keypress":
              if (Tn(e) === 0) break t;
            case "keydown":
            case "keyup":
              g = W0;
              break;
            case "focusin":
              A = "focus", g = ii;
              break;
            case "focusout":
              A = "blur", g = ii;
              break;
            case "beforeblur":
            case "afterblur":
              g = ii;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = cr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = G0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = lv;
              break;
            case Ar:
            case Dr:
            case Cr:
              g = Q0;
              break;
            case Mr:
              g = av;
              break;
            case "scroll":
            case "scrollend":
              g = Y0;
              break;
            case "wheel":
              g = nv;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = Z0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = fr;
              break;
            case "submit":
              g = P0;
              break;
            case "toggle":
            case "beforetoggle":
              g = iv;
          }
          var R = (l & 4) !== 0, W = !R && (t === "scroll" || t === "scrollend"), d = R ? m !== null ? m + "Capture" : null : m;
          R = [];
          for (var r = y, h; r !== null; ) {
            var T = r;
            if (h = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || h === null || d === null || (T = gu(r, d), T != null && R.push(
              Wu(r, T, h)
            )), W) break;
            r = r.return;
          }
          0 < R.length && (m = new g(
            m,
            A,
            null,
            e,
            E
          ), _.push({ event: m, listeners: R }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (g = t === "mouseover" || t === "pointerover", m = t === "mouseout" || t === "pointerout", g && e !== ti && (A = e.relatedTarget || e.fromElement) && (ke(A) || A[Ta]))
            break t;
          (m || g) && (A = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = e.relatedTarget || e.toElement, m = y, g = g ? ke(g) : null, g !== null && (W = N(g), R = g.tag, g !== W || R !== 5 && R !== 27 && R !== 6) && (g = null)) : (m = null, g = y), m !== g && (R = cr, T = "onMouseLeave", d = "onMouseEnter", r = "mouse", (t === "pointerout" || t === "pointerover") && (R = fr, T = "onPointerLeave", d = "onPointerEnter", r = "pointer"), W = m == null ? A : hu(m), h = g == null ? A : hu(g), A = new R(
            T,
            r + "leave",
            m,
            e,
            E
          ), A.target = W, A.relatedTarget = h, T = null, ke(E) === y && (R = new R(
            d,
            r + "enter",
            g,
            e,
            E
          ), R.target = h, R.relatedTarget = W, T = R), W = T, R = m && g ? z(
            m,
            g,
            dy
          ) : null, m !== null && ud(
            _,
            A,
            m,
            R,
            !1
          ), g !== null && W !== null && ud(
            _,
            W,
            g,
            R,
            !0
          )));
        }
        t: {
          if (m = y ? hu(y) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var M = hr;
          else if (vr(m))
            if (gr)
              M = gv;
            else {
              M = yv;
              var nt = vv;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? y && Pc(y.elementType) && (M = hr) : M = hv;
          if (M && (M = M(t, y))) {
            yr(
              _,
              M,
              e,
              E
            );
            break t;
          }
          nt && nt(t, m, y);
        }
        switch (nt = y ? hu(y) : window, t) {
          case "focusin":
            (vr(nt) || nt.contentEditable === "true") && (Ma = nt, vi = y, zu = null);
            break;
          case "focusout":
            zu = vi = Ma = null;
            break;
          case "mousedown":
            yi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            yi = !1, zr(_, e, E);
            break;
          case "selectionchange":
            if (bv) break;
          case "keydown":
          case "keyup":
            zr(_, e, E);
        }
        var X;
        if (oi)
          t: {
            switch (t) {
              case "compositionstart":
                var Z = "onCompositionStart";
                break t;
              case "compositionend":
                Z = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Z = "onCompositionUpdate";
                break t;
            }
            Z = void 0;
          }
        else
          Ca ? mr(t, e) && (Z = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (Z = "onCompositionStart");
        Z && (or && e.locale !== "ko" && (Ca || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && Ca && (X = ur()) : (Te = E, ui = "value" in Te ? Te.value : Te.textContent, Ca = !0)), nt = zc(y, Z), 0 < nt.length && (Z = new ir(
          Z,
          t,
          null,
          e,
          E
        ), _.push({ event: Z, listeners: nt }), X ? Z.data = X : (X = dr(e), X !== null && (Z.data = X)))), (X = ov ? rv(t, e) : sv(t, e)) && (Z = zc(y, "onBeforeInput"), 0 < Z.length && (nt = new ir(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), _.push({
          event: nt,
          listeners: Z
        }), nt.data = X)), oy(
          _,
          t,
          y,
          e,
          E
        );
      }
      ed(_, l);
    });
  }
  function Wu(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function zc(t, l) {
    for (var e = l + "Capture", a = []; t !== null; ) {
      var u = t, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = gu(t, e), u != null && a.unshift(
        Wu(t, u, n)
      ), u = gu(t, l), u != null && a.push(
        Wu(t, u, n)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function dy(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function ud(t, l, e, a, u) {
    for (var n = l._reactName, c = []; e !== null && e !== a; ) {
      var f = e, o = f.alternate, y = f.stateNode;
      if (f = f.tag, o !== null && o === a) break;
      f !== 5 && f !== 26 && f !== 27 || y === null || (o = y, u ? (y = gu(e, n), y != null && c.unshift(
        Wu(e, y, o)
      )) : u || (y = gu(e, n), y != null && c.push(
        Wu(e, y, o)
      ))), e = e.return;
    }
    c.length !== 0 && t.push({ event: l, listeners: c });
  }
  var vy = /\r\n?/g, yy = /\u0000|\uFFFD/g;
  function nd(t) {
    return (typeof t == "string" ? t : "" + t).replace(vy, `
`).replace(yy, "");
  }
  function cd(t, l) {
    return l = nd(l), nd(t) === l;
  }
  function Et(t, l, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          l === "body" || l === "textarea" && a === "" || Oa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          l !== "body" && Oa(t, "" + a);
        else return;
        break;
      case "className":
        En(t, "class", a);
        break;
      case "tabIndex":
        En(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(t, e, a);
        break;
      case "style":
        lr(t, a, n);
        return;
      case "data":
        if (l !== "object") {
          En(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = bn(a), t.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (l !== "input" && Et(t, l, "name", u.name, u, null), Et(
            t,
            l,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Et(
            t,
            l,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Et(
            t,
            l,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Et(t, l, "encType", u.encType, u, null), Et(t, l, "method", u.method, u, null), Et(t, l, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        a = bn(a), t.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (t.onclick = Ll);
        return;
      case "onScroll":
        a != null && at("scroll", t);
        return;
      case "onScrollEnd":
        a != null && at("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(v(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(v(60));
            n?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        e = bn(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(e, a) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(e) : t.setAttribute(e, a);
        break;
      case "popover":
        at("beforetoggle", t), at("toggle", t), gn(t, "popover", a);
        break;
      case "xlinkActuate":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ue(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ue(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ue(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ue(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        gn(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = q0.get(e) || e, gn(t, e, a);
        else return;
    }
    rt = !0;
  }
  function If(t, l, e, a, u, n) {
    switch (e) {
      case "style":
        lr(t, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(v(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(v(60));
            n?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && at("scroll", t);
        return;
      case "onScrollEnd":
        a != null && at("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Ll);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ko.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), l = t[fl] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(n, l, u), typeof a == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(n, a, u);
              break t;
            }
            rt = !0, e in t ? t[e] = a : a === !0 ? t.setAttribute(e, "") : gn(t, e, a);
          }
        return;
    }
    rt = !0;
  }
  function ll(t, l, e) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        at("error", t), at("load", t);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var c = e[n];
            if (c != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(v(137, l));
                default:
                  Et(t, l, n, c, e, null);
              }
          }
        u && Et(t, l, "srcSet", e.srcSet, e, null), a && Et(t, l, "src", e.src, e, null);
        return;
      case "input":
        at("invalid", t);
        var f = n = c = u = null, o = null, y = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var E = e[a];
            if (E != null)
              switch (a) {
                case "name":
                  u = E;
                  break;
                case "type":
                  c = E;
                  break;
                case "checked":
                  o = E;
                  break;
                case "defaultChecked":
                  y = E;
                  break;
                case "value":
                  n = E;
                  break;
                case "defaultValue":
                  f = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(v(137, l));
                  break;
                default:
                  Et(t, l, a, E, e, null);
              }
          }
        ko(
          t,
          n,
          f,
          o,
          y,
          c,
          u,
          !1
        );
        return;
      case "select":
        at("invalid", t), a = c = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (f = e[u], f != null))
            switch (u) {
              case "value":
                n = f;
                break;
              case "defaultValue":
                c = f;
                break;
              case "multiple":
                a = f;
              default:
                Et(t, l, u, f, e, null);
            }
        l = n, e = c, t.multiple = !!a, l != null ? za(t, !!a, l, !1) : e != null && za(t, !!a, e, !0);
        return;
      case "textarea":
        at("invalid", t), n = u = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (f = e[c], f != null))
            switch (c) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                u = f;
                break;
              case "children":
                n = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(v(91));
                break;
              default:
                Et(t, l, c, f, e, null);
            }
        Po(t, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Et(t, l, o, a, e, null));
        return;
      case "dialog":
        at("beforetoggle", t), at("toggle", t), at("cancel", t), at("close", t);
        break;
      case "iframe":
      case "object":
        at("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < $u.length; a++)
          at($u[a], t);
        break;
      case "image":
        at("error", t), at("load", t);
        break;
      case "details":
        at("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        at("error", t), at("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (y in e)
          if (e.hasOwnProperty(y) && (a = e[y], a != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(v(137, l));
              default:
                Et(t, l, y, a, e, null);
            }
        return;
      default:
        if (Pc(l)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && If(
              t,
              l,
              E,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (f in e)
      e.hasOwnProperty(f) && (a = e[f], a != null && Et(t, l, f, a, e, null));
  }
  var hy = {};
  function gy(t, l, e, a) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, c = null, f = null, o = null, y = null, E = null;
        for (g in e) {
          var _ = e[g];
          if (e.hasOwnProperty(g) && _ != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = _;
              default:
                a.hasOwnProperty(g) || Et(t, l, g, null, a, _);
            }
        }
        for (var m in a) {
          var g = a[m];
          if (_ = e[m], a.hasOwnProperty(m) && (g != null || _ != null))
            switch (m) {
              case "type":
                g !== _ && (rt = !0), n = g;
                break;
              case "name":
                g !== _ && (rt = !0), u = g;
                break;
              case "checked":
                g !== _ && (rt = !0), y = g;
                break;
              case "defaultChecked":
                g !== _ && (rt = !0), E = g;
                break;
              case "value":
                g !== _ && (rt = !0), c = g;
                break;
              case "defaultValue":
                g !== _ && (rt = !0), f = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(v(137, l));
                break;
              default:
                g !== _ && Et(
                  t,
                  l,
                  m,
                  g,
                  a,
                  _
                );
            }
        }
        kc(
          t,
          c,
          f,
          o,
          y,
          E,
          n,
          u
        );
        return;
      case "select":
        g = c = f = m = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = o;
              default:
                a.hasOwnProperty(n) || Et(
                  t,
                  l,
                  n,
                  null,
                  a,
                  o
                );
            }
        for (u in a)
          if (n = a[u], o = e[u], a.hasOwnProperty(u) && (n != null || o != null))
            switch (u) {
              case "value":
                n !== o && (rt = !0), m = n;
                break;
              case "defaultValue":
                n !== o && (rt = !0), f = n;
                break;
              case "multiple":
                n !== o && (rt = !0), c = n;
              default:
                n !== o && Et(
                  t,
                  l,
                  u,
                  n,
                  a,
                  o
                );
            }
        l = f, e = c, a = g, m != null ? za(t, !!e, m, !1) : !!a != !!e && (l != null ? za(t, !!e, l, !0) : za(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = m = null;
        for (f in e)
          if (u = e[f], e.hasOwnProperty(f) && u != null && !a.hasOwnProperty(f))
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                Et(t, l, f, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (rt = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (rt = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(v(91));
                break;
              default:
                u !== n && Et(t, l, c, u, a, n);
            }
        Io(t, m, g);
        return;
      case "option":
        for (var A in e)
          m = e[A], e.hasOwnProperty(A) && m != null && !a.hasOwnProperty(A) && (A === "selected" ? t.selected = !1 : Et(
            t,
            l,
            A,
            null,
            a,
            m
          ));
        for (o in a)
          m = a[o], g = e[o], a.hasOwnProperty(o) && m !== g && (m != null || g != null) && (o === "selected" ? (m !== g && (rt = !0), t.selected = m && typeof m != "function" && typeof m != "symbol") : Et(
            t,
            l,
            o,
            m,
            a,
            g
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var R in e)
          m = e[R], e.hasOwnProperty(R) && m != null && !a.hasOwnProperty(R) && Et(t, l, R, null, a, m);
        for (y in a)
          if (m = a[y], g = e[y], a.hasOwnProperty(y) && m !== g && (m != null || g != null))
            switch (y) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(v(137, l));
                break;
              default:
                Et(
                  t,
                  l,
                  y,
                  m,
                  a,
                  g
                );
            }
        return;
      default:
        if (Pc(l)) {
          for (var W in e)
            m = e[W], e.hasOwnProperty(W) && m !== void 0 && !a.hasOwnProperty(W) && If(
              t,
              l,
              W,
              void 0,
              a,
              m
            );
          for (E in a)
            m = a[E], g = e[E], !a.hasOwnProperty(E) || m === g || m === void 0 && g === void 0 || If(
              t,
              l,
              E,
              m,
              a,
              g
            );
          return;
        }
    }
    for (var d in e)
      m = e[d], e.hasOwnProperty(d) && m != null && !a.hasOwnProperty(d) && Et(t, l, d, null, a, m);
    for (_ in a)
      m = a[_], g = e[_], !a.hasOwnProperty(_) || m === g || m == null && g == null || Et(t, l, _, m, a, g);
  }
  function id(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Ey() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, f = u.duration;
        if (n && f && id(c)) {
          for (c = 0, f = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], y = o.startTime;
            if (y > f) break;
            var E = o.transferSize, _ = o.initiatorType;
            E && id(_) && (o = o.responseEnd, c += E * (o < f ? 1 : (f - y) / (o - y)));
          }
          if (--a, l += 8 * (n + c) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Pf = null, to = null;
  function ku(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function fd(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function od(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function rd(t, l, e, a) {
    return e = ku(
      e
    ).createElement(t), e[Wt] = a, e[fl] = l, ll(e, t, l), Kt(e), e;
  }
  function lo(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var eo = null;
  function by() {
    var t = window.event;
    return t && t.type === "popstate" ? t === eo ? !1 : (eo = t, !0) : (eo = null, !1);
  }
  var ao = typeof setTimeout == "function" ? setTimeout : void 0, Sy = typeof clearTimeout == "function" ? clearTimeout : void 0, sd = typeof Promise == "function" ? Promise : void 0, md = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ao, Ty = typeof queueMicrotask == "function" ? queueMicrotask : typeof sd < "u" ? function(t) {
    return sd.resolve(null).then(t).catch(_y);
  } : ao;
  function _y(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Qe(t) {
    return t === "head";
  }
  function dd(t, l) {
    var e = l, a = 0;
    do {
      var u = e.nextSibling;
      if (t.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            t.removeChild(u), ou(l);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          so(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, so(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, f = n.nodeName;
            n[yu] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && so(t.ownerDocument.body);
      e = u;
    } while (e);
    ou(l);
  }
  function vd(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = a;
    } while (e);
  }
  function yd(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var a = 1;
      else
        for (var u = a = 0; u < l.length; u++) {
          var n = l[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function hd(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function py(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function uo(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return py(l, e, t);
  }
  function Ny(t) {
    return t.documentElement.clientHeight;
  }
  function zy(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Oy(t, l, e, a, u, n, c, f, o) {
    var y = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var E = y.startViewTransition({
        update: function() {
          var m = y.defaultView, g = m.navigation && m.navigation.transition, A = y.fonts.status;
          a();
          var R = [];
          if (A === "loaded" && (Ny(y), y.fonts.status === "loading" && R.push(y.fonts.ready)), A = R.length, t !== null)
            for (var W = t.suspenseyImages, d = 0, r = 0; r < W.length; r++) {
              var h = W[r];
              if (!h.complete) {
                var T = h.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < m.innerHeight && T.left < m.innerWidth) {
                  if (d += jd(h), d > Dc) {
                    R.length = A;
                    break;
                  }
                  h = new Promise(
                    zy.bind(h)
                  ), R.push(h);
                }
              }
            }
          if (0 < R.length)
            return m = Promise.race([
              Promise.all(R),
              new Promise(function(M) {
                return setTimeout(M, 500);
              })
            ]).then(u, u), (g ? Promise.allSettled([g.finished, m]) : m).then(n, n);
          if (u(), g)
            return g.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      y.__reactViewTransition = E;
      var _ = [];
      return E.ready.then(
        function() {
          for (var m = y.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var A = m[g], R = A.effect, W = R.pseudoElement;
            if (W != null && W.startsWith("::view-transition")) {
              _.push(A), A = R.getKeyframes();
              for (var d = W = void 0, r = !0, h = 0; h < A.length; h++) {
                var T = A[h], M = T.width;
                if (W === void 0) W = M;
                else if (W !== M) {
                  r = !1;
                  break;
                }
                if (M = T.height, d === void 0) d = M;
                else if (d !== M) {
                  r = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              r && W !== void 0 && d !== void 0 && (R.setKeyframes(A), r = getComputedStyle(
                R.target,
                R.pseudoElement
              ), r.width !== W || r.height !== d) && (r = A[0], r.width = W, r.height = d, r = A[A.length - 1], r.width = W, r.height = d, R.setKeyframes(A));
            }
          }
          c();
        },
        function(m) {
          y.__reactViewTransition === E && (y.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && o(m);
          } finally {
            a(), u(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var m = 0; m < _.length; m++)
          _[m].cancel();
        y.__reactViewTransition === E && (y.__reactViewTransition = null), f();
      }), E;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function Ea(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  Ea.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : Y({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, Ea.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === t && n.pseudoElement === l && a.push(e[u]);
    }
    return a;
  }, Ea.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function gd(t) {
    return {
      name: t,
      group: new Ea("group", t),
      imagePair: new Ea("image-pair", t),
      old: new Ea("old", t),
      new: new Ea("new", t)
    };
  }
  function Nl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Nl.prototype.addEventListener = function(t, l, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (bd(n, t, l, e) === -1) {
        var c = this, f = l;
        e != null && typeof e != "boolean" && e.once === !0 && (f = function(o) {
          c.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, o) : l.handleEvent(o);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          t,
          l,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = au(e), n.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: f,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          Ay,
          t,
          f,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ay(t, l, e, a) {
    return G(t).addEventListener(
      l,
      e,
      a
    ), !1;
  }
  Nl.prototype.removeEventListener = function(t, l, e) {
    var a = this._eventListeners;
    if (a !== null && (l = bd(
      a,
      t,
      l,
      e
    ), l !== -1)) {
      var u = a[l];
      e = u.attachedListener;
      var n = u.cleanup;
      u = au(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Dy,
        t,
        e,
        u
      ), a.splice(l, 1), n !== null && n();
    }
  };
  function Dy(t, l, e, a) {
    return G(t).removeEventListener(
      l,
      e,
      a
    ), !1;
  }
  function au(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Ed(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function bd(t, l, e, a) {
    if (t.length === 0) return -1;
    a = Ed(a);
    for (var u = 0; u < t.length; u++) {
      var n = t[u];
      if (n.type === l && n.listener === e && Ed(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Nl.prototype.dispatchEvent = function(t) {
    var l = B(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = G(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
        }
      if (l.appendChild(a), t = a.dispatchEvent(t), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
      return l.removeChild(a), t;
    }
    return l.dispatchEvent(t);
  }, Nl.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      Sd,
      t,
      void 0,
      void 0
    );
  };
  function Sd(t, l) {
    return t.tag === 6 ? !1 : (t = G(t), xy(t, l));
  }
  Nl.prototype.focusLast = function(t) {
    var l = [];
    S(
      this._fragmentFiber.child,
      !0,
      no,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !Sd(l[e], t); e--) ;
  };
  function no(t, l) {
    return l.push(t), !1;
  }
  Nl.prototype.blur = function() {
    var t = B(
      this._fragmentFiber
    );
    t !== null && (t = G(t), t = ku(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      Cy,
      t,
      void 0,
      void 0
    ));
  };
  function Cy(t, l) {
    return t.tag === 6 ? !1 : (t = G(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  Nl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      My,
      t,
      void 0,
      void 0
    );
  };
  function My(t, l) {
    return t.tag === 6 || (t = G(t), l.observe(t)), !1;
  }
  Nl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), S(
        this._fragmentFiber.child,
        !1,
        Uy,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < xl.length; e++) {
        var a = xl[e];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : xl[l++] = a;
      }
      xl.length = l;
    }
  };
  function Uy(t, l) {
    return t.tag === 6 || (t = G(t), l.unobserve(t)), !1;
  }
  var xl = [], co = !1;
  function Ry(t, l, e) {
    xl.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), co || (co = !0, Qy(function() {
      co = !1;
      var a = xl;
      xl = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Nl.prototype.getClientRects = function() {
    var t = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Hy,
      t,
      void 0,
      void 0
    ), t;
  };
  function Hy(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = G(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  Nl.prototype.getRootNode = function(t) {
    var l = B(
      this._fragmentFiber
    );
    return l === null ? this : G(l).getRootNode(t);
  }, Nl.prototype.compareDocumentPosition = function(t) {
    var l = B(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      no,
      e,
      void 0,
      void 0
    );
    var a = G(l);
    if (e.length === 0) {
      if (e = a, F(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(t);
      return e === t ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = dt(l)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = G(e).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = G(e[0]), u = G(e[e.length - 1]);
    var n = F(this._fragmentFiber) ? l.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = l.compareDocumentPosition(t), f = u.compareDocumentPosition(t), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || f & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return f = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && f & Node.DOCUMENT_POSITION_PRECEDING, l = a && l === t || n && u === t || o || f ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && l === t || !n && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qy(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qy(t, l, e, a, u) {
    var n = ke(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        t: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === l || n.alternate === l)) {
              e = !0;
              break t;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      t: {
        for (n = l, l = B(l); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== l && n.alternate !== l)) {
            n = !0;
            break t;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!n) && !(l = n === e) && (l = z(
      e,
      n,
      Vt
    ), l === null ? l = !1 : (S(
      l,
      !0,
      Ct,
      n,
      e
    ), n = P, P = null, l = n !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!n) && !(l = n === a) && (l = z(
      a,
      n,
      Vt
    ), l === null ? l = !1 : (S(
      l,
      !0,
      Bt,
      n,
      a
    ), n = P, H = P = null, l = n !== null)), l) : !1;
  }
  function Td(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Nl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(v(566));
    var l = [];
    S(
      this._fragmentFiber.child,
      !1,
      no,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var a = dt(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = G(a), Td(t, e);
        return;
      }
      if (a = G(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length); ) {
      var u = l[a];
      u.tag === 6 ? (u = G(u), Td(u, e)) : G(u).scrollIntoView(t), a += e ? -1 : 1;
    }
  };
  function By(t, l) {
    return t = G(t), _d(t, l), !1;
  }
  function _d(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function pd(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.addEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, f = 0; f < xl.length; f++) {
        var o = xl[f];
        (o.fragmentInstance !== l || o.observer !== n || o.instance !== t) && (xl[c++] = o);
      }
      xl.length = c, n.observe(t);
    }), _d(t, l));
  }
  function Yy(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Ry(
        l,
        n,
        t
      ) : n.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function io(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          io(e), hn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function jy(t, l, e, a) {
    for (; t.nodeType === 1; ) {
      var u = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[yu])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = Rl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Gy(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Rl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Nd(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Rl(t.nextSibling), t === null)) return null;
    return t;
  }
  function fo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function oo(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Xy(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var a = function() {
        l(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Rl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var ro = null;
  function zd(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return Rl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Od(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function xy(t, l) {
    function e() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Qy(t) {
    md(function() {
      md(function(l) {
        return t(l);
      });
    });
  }
  function Ad(t, l, e) {
    switch (l = ku(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(v(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(v(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(v(454));
        return t;
      default:
        throw Error(v(451));
    }
  }
  function Dd(t, l, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && Et(t, l, a, null, hy, u);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Ll && (t.onclick = null), hn(t);
  }
  function so(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    hn(t);
  }
  var Hl = /* @__PURE__ */ new Map(), Cd = /* @__PURE__ */ new Set();
  function Iu(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var ge = w.d;
  w.d = {
    f: Vy,
    r: Zy,
    D: Ly,
    C: Ky,
    L: wy,
    m: Jy,
    X: $y,
    S: Fy,
    M: Wy
  };
  function Vy() {
    var t = ge.f(), l = bc();
    return t || l;
  }
  function Zy(t) {
    var l = _a(t);
    l !== null && l.tag === 5 && l.type === "form" ? Us(l) : ge.r(t);
  }
  var uu = typeof document > "u" ? null : document;
  function Md(t, l, e) {
    var a = uu;
    if (a && typeof l == "string" && l) {
      var u = zl(l);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Cd.has(u) || (Cd.add(u), t = { rel: t, crossOrigin: e, href: l }, a.querySelector(u) === null && (l = a.createElement("link"), ll(l, "link", t), Kt(l), a.head.appendChild(l)));
    }
  }
  function Ly(t) {
    ge.D(t), Md("dns-prefetch", t, null);
  }
  function Ky(t, l) {
    ge.C(t, l), Md("preconnect", t, l);
  }
  function wy(t, l, e) {
    ge.L(t, l, e);
    var a = uu;
    if (a && t && l) {
      var u = 'link[rel="preload"][as="' + zl(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + zl(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + zl(
        e.imageSizes
      ) + '"]')) : u += '[href="' + zl(t) + '"]';
      var n = u;
      switch (l) {
        case "style":
          n = nu(t);
          break;
        case "script":
          n = cu(t);
      }
      if (!(Hl.has(n) || (t = Y(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), Hl.set(n, t), a.querySelector(u) !== null || l === "style" && a.querySelector(Pu(n)) || l === "script" && a.querySelector(tn(n))))) {
        var c = a.createElement("link");
        ll(c, "link", t), l === "style" && (c[yn] = !0, c.onload = c.onerror = function() {
          Zo(c);
        }), Kt(c), a.head.appendChild(c);
      }
    }
  }
  function Jy(t, l) {
    ge.m(t, l);
    var e = uu;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script", u = 'link[rel="modulepreload"][as="' + zl(a) + '"][href="' + zl(t) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = cu(t);
      }
      if (!Hl.has(n) && (t = Y({ rel: "modulepreload", href: t }, l), Hl.set(n, t), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(tn(n)))
              return;
        }
        a = e.createElement("link"), ll(a, "link", t), Kt(a), e.head.appendChild(a);
      }
    }
  }
  function Fy(t, l, e) {
    ge.S(t, l, e);
    var a = uu;
    if (a && t) {
      var u = pa(a).hoistableStyles, n = nu(t);
      l = l || "default";
      var c = u.get(n);
      if (!c) {
        var f = { loading: 0, preload: null };
        if (c = a.querySelector(
          Pu(n)
        ))
          f.loading = 5;
        else {
          t = Y(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = Hl.get(n)) && mo(t, e);
          var o = c = a.createElement("link");
          Kt(o), ll(o, "link", t), o._p = new Promise(function(y, E) {
            o.onload = y, o.onerror = E;
          }), o.addEventListener("load", function() {
            f.loading |= 1;
          }), o.addEventListener("error", function() {
            f.loading |= 2;
          }), f.loading |= 4, Oc(c, l, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: f
        }, u.set(n, c);
      }
    }
  }
  function $y(t, l) {
    ge.X(t, l);
    var e = uu;
    if (e && t) {
      var a = pa(e).hoistableScripts, u = cu(t), n = a.get(u);
      n || (n = e.querySelector(tn(u)), n || (t = Y({ src: t, async: !0 }, l), (l = Hl.get(u)) && vo(t, l), n = e.createElement("script"), Kt(n), ll(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Wy(t, l) {
    ge.M(t, l);
    var e = uu;
    if (e && t) {
      var a = pa(e).hoistableScripts, u = cu(t), n = a.get(u);
      n || (n = e.querySelector(tn(u)), n || (t = Y({ src: t, async: !0, type: "module" }, l), (l = Hl.get(u)) && vo(t, l), n = e.createElement("script"), Kt(n), ll(n, "link", t), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Ud(t, l, e, a) {
    var u = (u = Ee.current) ? Iu(u) : null;
    if (!u) throw Error(v(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = nu(e.href), l = pa(
          u
        ).hoistableStyles, a = l.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = nu(e.href);
          var n = pa(
            u
          ).hoistableStyles, c = n.get(t);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, c), (n = u.querySelector(
            Pu(t)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = Hl.get(t), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Hl.set(t, n)), ky(
            u,
            t,
            n,
            c.state
          ))), l && a === null)
            throw Error(v(528, ""));
          return c;
        }
        if (l && a !== null)
          throw Error(v(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = cu(e), l = pa(
          u
        ).hoistableScripts, a = l.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(v(444, t));
    }
  }
  function nu(t) {
    return 'href="' + zl(t) + '"';
  }
  function Pu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Rd(t) {
    return Y({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ky(t, l, e, a) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[yn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[yn] = !0, l.onload = l.onerror = Zo.bind(null, l), ll(l, "link", e), Kt(l), t.head.appendChild(l);
    a.preload = l, l.addEventListener("load", function() {
      return a.loading |= 1;
    }), l.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function cu(t) {
    return '[src="' + zl(t) + '"]';
  }
  function tn(t) {
    return "script[async]" + t;
  }
  function Hd(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + zl(e.href) + '"]'
          );
          if (a)
            return l.instance = a, Kt(a), a;
          var u = Y({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Kt(a), ll(a, "style", u), Oc(a, e.precedence, t), l.instance = a;
        case "stylesheet":
          u = nu(e.href);
          var n = t.querySelector(
            Pu(u)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, Kt(n), n;
          a = Rd(e), (u = Hl.get(u)) && mo(a, u), n = (t.ownerDocument || t).createElement("link"), Kt(n);
          var c = n;
          return c._p = new Promise(function(f, o) {
            c.onload = f, c.onerror = o;
          }), ll(n, "link", a), l.state.loading |= 4, Oc(n, e.precedence, t), l.instance = n;
        case "script":
          return n = cu(e.src), (u = t.querySelector(
            tn(n)
          )) ? (l.instance = u, Kt(u), u) : (a = e, (u = Hl.get(n)) && (a = Y({}, e), vo(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), Kt(u), ll(u, "link", a), t.head.appendChild(u), l.instance = u);
        case "void":
          return null;
        default:
          throw Error(v(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (a = l.instance, l.state.loading |= 4, Oc(a, e.precedence, t));
    return l.instance;
  }
  function Oc(t, l, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var f = a[c];
      if (f.dataset.precedence === l) n = f;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function mo(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function vo(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Ac = null;
  function qd(t, l, e) {
    if (Ac === null) {
      var a = /* @__PURE__ */ new Map(), u = Ac = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ac, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[yu] || n[Wt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(l) || "";
        c = t + c;
        var f = a.get(c);
        f ? f.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function yo(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function Iy(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        return l.rel === "stylesheet" ? (t = l.disabled, typeof l.precedence == "string" && t == null) : !0;
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function Bd(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function Yd(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function jd(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gd(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += jd(l), t.suspenseyImages.push(l)), t = lh.bind(t), l.decode().then(t, t));
  }
  function Py(t, l, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = nu(a.href), n = l.querySelector(
          Pu(u)
        );
        if (n) {
          l = n._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = ln.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = n, Kt(n);
          return;
        }
        n = l.ownerDocument || l, a = Rd(a), (u = Hl.get(u)) && mo(a, u), n = n.createElement("link"), Kt(n);
        var c = n;
        c._p = new Promise(function(f, o) {
          c.onload = f, c.onerror = o;
        }), ll(n, "link", a), e.instance = n;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = ln.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var Dc = 0;
  function th(t, l) {
    return t.stylesheets && t.count === 0 && Mc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (t.stylesheets && Mc(t, t.stylesheets), t.unsuspend) {
          var n = t.unsuspend;
          t.unsuspend = null, n();
        }
      }, 6e4 + l);
      0 < t.imgBytes && Dc === 0 && (Dc = 62500 * Ey());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Mc(t, t.stylesheets), t.unsuspend)) {
            var n = t.unsuspend;
            t.unsuspend = null, n();
          }
        },
        (t.imgBytes > Dc ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Xd(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Mc(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function ln() {
    this.count--, Xd(this);
  }
  function lh() {
    this.imgCount--, Xd(this);
  }
  var Cc = null;
  function Mc(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Cc = /* @__PURE__ */ new Map(), l.forEach(eh, t), Cc = null, ln.call(t));
  }
  function eh(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Cc.get(t);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Cc.set(t, e);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = l.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = ln.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), l.state.loading |= 4;
    }
  }
  var iu = {
    $$typeof: Lt,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function ah(t, l, e, a, u, n, c, f, o) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Jc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Jc(0), this.hiddenUpdates = Jc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function xd(t, l, e, a, u, n, c, f, o, y, E, _) {
    return t = new ah(
      t,
      l,
      e,
      c,
      o,
      y,
      E,
      _,
      f
    ), l = 1, n === !0 && (l |= 24), n = ol(3, null, null, l), t.current = n, n.stateNode = t, l = Di(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: l
    }, Ri(n), t;
  }
  function Qd(t) {
    return t ? (t = Ha, t) : Ha;
  }
  function Vd(t, l, e, a, u, n) {
    u = Qd(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(l), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Me(t, a, l), e !== null && (dl(e, t, l), Ru(e, t, l));
  }
  function Zd(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function ho(t, l) {
    Zd(t, l), (t = t.alternate) && Zd(t, l);
  }
  function Ld(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = la(t, 67108864);
      l !== null && dl(l, t, 67108864), ho(t, 67108864);
    }
  }
  function Kd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = pl();
      l = Fc(l);
      var e = la(t, l);
      e !== null && dl(e, t, l), ho(t, l);
    }
  }
  var fu = !0;
  function uh(t, l, e, a) {
    var u = j.T;
    j.T = null;
    var n = w.p;
    try {
      w.p = 2, go(t, l, e, a);
    } finally {
      w.p = n, j.T = u;
    }
  }
  function nh(t, l, e, a) {
    var u = j.T;
    j.T = null;
    var n = w.p;
    try {
      w.p = 8, go(t, l, e, a);
    } finally {
      w.p = n, j.T = u;
    }
  }
  function go(t, l, e, a) {
    if (fu) {
      var u = Eo(a);
      if (u === null)
        kf(
          t,
          l,
          a,
          Uc,
          e
        ), Jd(t, a);
      else if (ih(
        u,
        t,
        l,
        e,
        a
      ))
        a.stopPropagation();
      else if (Jd(t, a), l & 4 && -1 < ch.indexOf(t)) {
        for (; u !== null; ) {
          var n = _a(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = We(n.pendingLanes);
                  if (c !== 0) {
                    var f = n;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - hl(c);
                      f.entanglements[1] |= o, c &= ~o;
                    }
                    te(n), (mt & 6) === 0 && (hc = vl() + 500, Fu(0));
                  }
                }
                break;
              case 31:
              case 13:
                f = la(n, 2), f !== null && dl(f, n, 2), bc(), ho(n, 2);
            }
          if (n = Eo(a), n === null && kf(
            t,
            l,
            a,
            Uc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        kf(
          t,
          l,
          a,
          null,
          e
        );
    }
  }
  function Eo(t) {
    return t = li(t), bo(t);
  }
  var Uc = null;
  function bo(t) {
    if (Uc = null, t = ke(t), t !== null) {
      var l = N(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = V(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = k(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return Uc = t, null;
  }
  function wd(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (E0()) {
          case Uo:
            return 2;
          case Ro:
            return 8;
          case rn:
          case b0:
            return 32;
          case Ho:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var So = !1, Ve = null, Ze = null, Le = null, en = /* @__PURE__ */ new Map(), an = /* @__PURE__ */ new Map(), Ke = [], ch = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Jd(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ve = null;
        break;
      case "dragenter":
      case "dragleave":
        Ze = null;
        break;
      case "mouseover":
      case "mouseout":
        Le = null;
        break;
      case "pointerover":
      case "pointerout":
        en.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        an.delete(l.pointerId);
    }
  }
  function un(t, l, e, a, u, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, l !== null && (l = _a(l), l !== null && Ld(l)), t) : (t.eventSystemFlags |= a, l = t.targetContainers, u !== null && l.indexOf(u) === -1 && l.push(u), t);
  }
  function ih(t, l, e, a, u) {
    switch (l) {
      case "focusin":
        return Ve = un(
          Ve,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ze = un(
          Ze,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Le = un(
          Le,
          t,
          l,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return en.set(
          n,
          un(
            en.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, an.set(
          n,
          un(
            an.get(n) || null,
            t,
            l,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Fd(t) {
    var l = ke(t.target);
    if (l !== null) {
      var e = N(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = V(e), l !== null) {
            t.blockedOn = l, xo(t.priority, function() {
              Kd(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = k(e), l !== null) {
            t.blockedOn = l, xo(t.priority, function() {
              Kd(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Rc(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = Eo(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        ti = a, e.target.dispatchEvent(a), ti = null;
      } else
        return l = _a(e), l !== null && Ld(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function $d(t, l, e) {
    Rc(t) && e.delete(l);
  }
  function fh() {
    So = !1, Ve !== null && Rc(Ve) && (Ve = null), Ze !== null && Rc(Ze) && (Ze = null), Le !== null && Rc(Le) && (Le = null), en.forEach($d), an.forEach($d);
  }
  function Hc(t, l) {
    t.blockedOn === l && (t.blockedOn = null, So || (So = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      fh
    )));
  }
  var qc = null;
  function Wd(t) {
    qc !== t && (qc = t, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        qc === t && (qc = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], a = t[l + 1], u = t[l + 2];
          if (typeof a != "function") {
            if (bo(a || e) === null)
              continue;
            break;
          }
          var n = _a(e);
          n !== null && (t.splice(l, 3), l -= 3, Pi(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function ou(t) {
    function l(o) {
      return Hc(o, t);
    }
    Ve !== null && Hc(Ve, t), Ze !== null && Hc(Ze, t), Le !== null && Hc(Le, t), en.forEach(l), an.forEach(l);
    for (var e = 0; e < Ke.length; e++) {
      var a = Ke[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Ke.length && (e = Ke[0], e.blockedOn === null); )
      Fd(e), e.blockedOn === null && Ke.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[fl] || null;
        if (typeof n == "function")
          c || Wd(e);
        else if (c) {
          var f = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[fl] || null)
              f = c.formAction;
            else if (bo(u) !== null) continue;
          } else f = c.action;
          typeof f == "function" ? e[a + 1] = f : (e.splice(a, 3), a -= 3), Wd(e);
        }
      }
  }
  function kd() {
    function t(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(c) {
            return u = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), u !== null && (u(), u = null);
      };
    }
  }
  function To(t) {
    this._internalRoot = t;
  }
  Bc.prototype.render = To.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(v(409));
    var e = l.current, a = pl();
    Vd(e, a, t, l, null, null);
  }, Bc.prototype.unmount = To.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      Vd(t.current, 2, null, t, null, null), bc(), l[Ta] = null;
    }
  };
  function Bc(t) {
    this._internalRoot = t;
  }
  Bc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = Xo();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < Ke.length && l !== 0 && l < Ke[e].priority; e++) ;
      Ke.splice(e, 0, t), e === 0 && Fd(t);
    }
  };
  var Id = O.version;
  if (Id !== "19.3.0")
    throw Error(
      v(
        527,
        Id,
        "19.3.0"
      )
    );
  w.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(v(188)) : (t = Object.keys(t).join(","), Error(v(268, t)));
    return t = I(l), t = t !== null ? q(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var oh = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: j,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yc.isDisabled && Yc.supportsFiber)
      try {
        mu = Yc.inject(
          oh
        ), yl = Yc;
      } catch {
      }
  }
  return nn.createRoot = function(t, l) {
    if (!U(t)) throw Error(v(299));
    var e = !1, a = "", u = Qs, n = Vs, c = Zs;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError)), l = xd(
      t,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      c,
      kd
    ), t[Ta] = l.current, Wf(t), new To(l);
  }, nn.hydrateRoot = function(t, l, e) {
    if (!U(t)) throw Error(v(299));
    var a = !1, u = "", n = Qs, c = Vs, f = Zs, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), l = xd(
      t,
      1,
      !0,
      l,
      e ?? null,
      a,
      u,
      o,
      n,
      c,
      f,
      kd
    ), l.context = Qd(null), e = l.current, a = pl(), a = Fc(a), u = Ce(a), u.callback = null, Me(e, u, a), e = a, l.current.lanes = e, vu(l, e), te(l), t[Ta] = l.current, Wf(t), new Bc(l);
  }, nn.version = "19.3.0", nn;
}
var c0;
function gh() {
  if (c0) return po.exports;
  c0 = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (O) {
        console.error(O);
      }
  }
  return b(), po.exports = hh(), po.exports;
}
var Eh = gh();
async function i0(b, O) {
  const D = await fetch(b, {
    signal: O,
    headers: { "X-Page-Data": "1" },
    cache: "no-store",
    redirect: "error"
  });
  if (!D.ok || D.redirected) throw new Error("Use browser navigation");
  return D.json();
}
var bh = d0();
const f0 = /* @__PURE__ */ new Set(["/dashboard", "/personality", "/providers", "/upload", "/chat", "/admin"]);
function o0(b) {
  const O = b.target.closest?.("a[href]");
  return !O || O.origin !== location.origin || O.target || O.hash || O.hasAttribute("download") ? null : O;
}
function Sh(b) {
  const [O, D] = St.useState(b), [v, U] = St.useState(!1);
  return St.useEffect(() => {
    let N, V;
    function k() {
      V?.controller.abort(), V = void 0;
    }
    function ft(G) {
      const P = o0(G);
      if (!P || !["/providers", "/personality"].includes(P.pathname) || P.href === location.href || N || !b.currentUser || V?.url === P.href && V.expires > Date.now()) return;
      k();
      const H = new AbortController();
      V = {
        url: P.href,
        controller: H,
        expires: Date.now() + 4e3,
        data: i0(P.href, H.signal).catch(() => null)
      };
    }
    function I() {
      N?.abort(), k(), U(!0);
    }
    async function q(G, P) {
      N?.abort();
      const H = V?.url === G && V.expires > Date.now() ? V : null;
      H || k();
      const Ct = H?.controller || new AbortController();
      N = Ct, U(!0), V = void 0;
      try {
        const Bt = H ? await H.data : null;
        if (Ct.signal.aborted) return;
        const Vt = Bt || await i0(G, Ct.signal);
        if (Ct.signal.aborted) return;
        P && history.pushState(null, "", G), document.title = Vt.title, bh.flushSync(() => {
          D(Vt), U(!1);
        }), window.scrollTo(0, 0), document.querySelector("main")?.focus({ preventScroll: !0 });
      } catch {
        Ct.signal.aborted || location.assign(G);
      } finally {
        N === Ct && (N = void 0);
      }
    }
    function S(G) {
      if (G.defaultPrevented || G.button !== 0 || G.ctrlKey || G.shiftKey || G.altKey || G.metaKey)
        return;
      const P = o0(G);
      if (P) {
        if (!b.currentUser || !f0.has(P.pathname)) return I();
        G.preventDefault(), P.href !== location.href ? q(P.href, !0) : dt();
      }
    }
    function B(G) {
      !G.defaultPrevented && !G.target.target && I();
    }
    function F() {
      f0.has(location.pathname) ? q(location.href, !1) : location.reload();
    }
    function dt() {
      N?.abort(), N = void 0, k(), U(!1);
    }
    const At = {
      click: S,
      submit: B,
      pointerover: ft,
      focusin: ft,
      popstate: F,
      pageshow: dt,
      pagehide: dt
    };
    document.addEventListener("visibilitychange", k);
    for (const [G, P] of Object.entries(At)) window.addEventListener(G, P);
    return () => {
      N?.abort(), k(), document.removeEventListener("visibilitychange", k);
      for (const [G, P] of Object.entries(At))
        window.removeEventListener(G, P);
    };
  }, [b]), [O, v];
}
function ru() {
  return /* @__PURE__ */ i.createElement("span", { "aria-hidden": "true", className: "loading-wheel" });
}
function Je({ href: b, children: O }) {
  const D = window.location.pathname === b;
  return /* @__PURE__ */ i.createElement(
    "a",
    {
      href: b,
      className: D ? "active" : void 0,
      "aria-current": D ? "page" : void 0
    },
    O
  );
}
function Th({ loading: b, currentUser: O, flashes: D = [], children: v }) {
  const U = O ? "/dashboard" : "/login";
  return /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("header", { className: "site-header" }, /* @__PURE__ */ i.createElement("div", { className: "container" }, /* @__PURE__ */ i.createElement("div", { className: "masthead-meta", "aria-label": "Project edition metadata" }, /* @__PURE__ */ i.createElement("span", null, "Sketchbook build"), /* @__PURE__ */ i.createElement("span", null, "FastAPI · React"), /* @__PURE__ */ i.createElement("span", null, "Personal AI workspace")), /* @__PURE__ */ i.createElement("div", { className: "nav-row" }, /* @__PURE__ */ i.createElement("a", { className: "brand", href: U }, /* @__PURE__ */ i.createElement("span", { className: "brand-kicker" }, "Personal Knowledge Notes"), /* @__PURE__ */ i.createElement("span", { className: "brand-title" }, "RAG Bot Builder")), /* @__PURE__ */ i.createElement("nav", { className: "nav-links", "aria-label": "Primary navigation" }, O ? /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement(Je, { href: "/dashboard" }, "Dashboard"), /* @__PURE__ */ i.createElement(Je, { href: "/personality" }, "Personality"), /* @__PURE__ */ i.createElement(Je, { href: "/providers" }, "Providers"), /* @__PURE__ */ i.createElement(Je, { href: "/upload" }, "Upload"), /* @__PURE__ */ i.createElement(Je, { href: "/chat" }, "Chat"), O.role === "admin" && /* @__PURE__ */ i.createElement(Je, { href: "/admin" }, "Admin"), /* @__PURE__ */ i.createElement("a", { href: "/logout" }, "Logout")) : /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement(Je, { href: "/login" }, "Login"), /* @__PURE__ */ i.createElement(Je, { href: "/signup" }, "Signup")))))), b && /* @__PURE__ */ i.createElement("div", { role: "status", className: "page-loading" }, /* @__PURE__ */ i.createElement(ru, null), "Loading…"), /* @__PURE__ */ i.createElement("main", { className: "container page-shell", tabIndex: -1, "aria-busy": b, inert: b }, D.length > 0 && /* @__PURE__ */ i.createElement("section", { className: "flash-stack", "aria-live": "polite" }, D.map(([N, V], k) => /* @__PURE__ */ i.createElement("div", { className: `flash flash-${N}`, key: `${N}-${k}` }, V))), v));
}
function _h() {
  return /* @__PURE__ */ i.createElement("section", { className: "auth-shell" }, /* @__PURE__ */ i.createElement("div", { className: "card narrow-card" }, /* @__PURE__ */ i.createElement("h1", { className: "auth-title" }, "Welcome back."), /* @__PURE__ */ i.createElement("p", { className: "muted auth-subtitle" }, "Sign in to your personal AI workspace."), /* @__PURE__ */ i.createElement("form", { method: "post", action: "/login", className: "stack-form" }, /* @__PURE__ */ i.createElement("label", null, "Email", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "email",
      name: "email",
      required: !0,
      autoComplete: "email",
      placeholder: "you@example.com"
    }
  )), /* @__PURE__ */ i.createElement("label", null, "Password", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "password",
      name: "password",
      required: !0,
      autoComplete: "current-password",
      placeholder: "••••••••"
    }
  )), /* @__PURE__ */ i.createElement("button", { type: "submit" }, "Login →")), /* @__PURE__ */ i.createElement("p", { className: "inline-note auth-note" }, "Need a test account? ", /* @__PURE__ */ i.createElement("a", { href: "/signup" }, "Create one"), ".")));
}
function ph() {
  return /* @__PURE__ */ i.createElement("section", { className: "auth-shell" }, /* @__PURE__ */ i.createElement("div", { className: "card narrow-card" }, /* @__PURE__ */ i.createElement("h1", { className: "auth-title" }, "Create account."), /* @__PURE__ */ i.createElement("p", { className: "muted auth-subtitle" }, "Set up your personal AI knowledge base."), /* @__PURE__ */ i.createElement("form", { method: "post", action: "/signup", className: "stack-form" }, /* @__PURE__ */ i.createElement("label", null, "Email", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "email",
      name: "email",
      required: !0,
      autoComplete: "email",
      placeholder: "you@example.com"
    }
  )), /* @__PURE__ */ i.createElement("label", null, "Password", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "password",
      name: "password",
      required: !0,
      autoComplete: "new-password",
      placeholder: "Choose a strong password"
    }
  )), /* @__PURE__ */ i.createElement("label", null, "Confirm Password", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "password",
      name: "confirm_password",
      required: !0,
      autoComplete: "new-password",
      placeholder: "Repeat password"
    }
  )), /* @__PURE__ */ i.createElement("button", { type: "submit" }, "Create Account →")), /* @__PURE__ */ i.createElement("p", { className: "inline-note auth-note" }, "Already have an account? ", /* @__PURE__ */ i.createElement("a", { href: "/login" }, "Login"), ".")));
}
function v0({ message: b }) {
  const O = b.role === "user" ? "user" : "assistant", D = O === "user" ? "User" : "Assistant";
  return /* @__PURE__ */ i.createElement("div", { className: `chat-bubble ${O}` }, /* @__PURE__ */ i.createElement("strong", null, D), /* @__PURE__ */ i.createElement("p", null, b.content));
}
function Nh({ profile: b, providers: O, documents: D = [], messages: v = [] }) {
  return /* @__PURE__ */ i.createElement("div", { className: "dashboard-fit" }, /* @__PURE__ */ i.createElement("section", { className: "page-header dashboard-header section-row" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("h1", null, "Dashboard"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Your RAG workspace — personality, providers, knowledge base, and chat history.")), /* @__PURE__ */ i.createElement("a", { className: "button-link", href: "/chat" }, "Open Chat →")), /* @__PURE__ */ i.createElement("section", { className: "dashboard-metrics" }, /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ i.createElement("h2", null, "Files"), /* @__PURE__ */ i.createElement("p", { className: "metric" }, D.length), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Indexed source documents.")), /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ i.createElement("h2", null, "Messages"), /* @__PURE__ */ i.createElement("p", { className: "metric" }, v.length), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Recent records for this account.")), /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ i.createElement("h2", null, "Mode"), /* @__PURE__ */ i.createElement("p", { className: "compact-mode-line" }, /* @__PURE__ */ i.createElement("strong", null, O.chat_provider), " ", /* @__PURE__ */ i.createElement("span", { className: "muted" }, "chat")), /* @__PURE__ */ i.createElement("p", { className: "compact-text" }, /* @__PURE__ */ i.createElement("strong", null, O.embedding_provider), " ", /* @__PURE__ */ i.createElement("span", { className: "muted" }, "embed")))), /* @__PURE__ */ i.createElement("section", { className: "dashboard-details" }, /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ i.createElement("h2", null, "Bot Personality"), /* @__PURE__ */ i.createElement("p", null, /* @__PURE__ */ i.createElement("strong", null, "Name:"), " ", b.bot_name), /* @__PURE__ */ i.createElement("p", null, /* @__PURE__ */ i.createElement("strong", null, "Tone:"), " ", b.tone || "Not set"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, b.description || "No description set."), /* @__PURE__ */ i.createElement("a", { className: "button-link btn-secondary", href: "/personality" }, "Edit Personality")), /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ i.createElement("h2", null, "Providers"), /* @__PURE__ */ i.createElement("p", null, /* @__PURE__ */ i.createElement("strong", null, "Chat:"), " ", O.chat_provider, " / ", O.chat_model), /* @__PURE__ */ i.createElement("p", null, /* @__PURE__ */ i.createElement("strong", null, "Embedding:"), " ", O.embedding_provider, " / ", O.embedding_model), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Chat and embeddings are configured separately."), /* @__PURE__ */ i.createElement("a", { className: "button-link btn-secondary", href: "/providers" }, "Edit Providers")), /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card detail-card knowledge-card" }, /* @__PURE__ */ i.createElement("div", { className: "section-row compact-section-row" }, /* @__PURE__ */ i.createElement("h2", null, "Knowledge Base"), /* @__PURE__ */ i.createElement("a", { href: "/upload" }, "Upload files →")), D.length ? /* @__PURE__ */ i.createElement("table", null, /* @__PURE__ */ i.createElement("thead", null, /* @__PURE__ */ i.createElement("tr", null, /* @__PURE__ */ i.createElement("th", null, "File"), /* @__PURE__ */ i.createElement("th", null, "Type"), /* @__PURE__ */ i.createElement("th", null, "Chunks"))), /* @__PURE__ */ i.createElement("tbody", null, D.map((U) => /* @__PURE__ */ i.createElement("tr", { key: U.id }, /* @__PURE__ */ i.createElement("td", null, U.original_filename), /* @__PURE__ */ i.createElement("td", null, U.file_type), /* @__PURE__ */ i.createElement("td", null, U.chunk_count))))) : /* @__PURE__ */ i.createElement("p", { className: "muted" }, "No files uploaded yet.")), /* @__PURE__ */ i.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ i.createElement("div", { className: "section-row compact-section-row" }, /* @__PURE__ */ i.createElement("h2", null, "Recent Chat"), /* @__PURE__ */ i.createElement("a", { href: "/chat" }, "Open chat →")), v.length ? /* @__PURE__ */ i.createElement("div", { className: "chat-preview" }, v.map((U) => /* @__PURE__ */ i.createElement(
    v0,
    {
      message: U,
      key: U.id ?? `${U.role}-${U.content}`
    }
  ))) : /* @__PURE__ */ i.createElement("p", { className: "muted" }, "No chat history yet."))));
}
function zh({ profile: b }) {
  return /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("section", { className: "page-header" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("h1", null, "Bot Personality"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Configure how your personal assistant should behave."))), /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("form", { method: "post", action: "/personality", className: "stack-form" }, /* @__PURE__ */ i.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ i.createElement("label", null, "Bot Name", /* @__PURE__ */ i.createElement("input", { type: "text", name: "bot_name", defaultValue: b.bot_name, required: !0 })), /* @__PURE__ */ i.createElement("label", null, "Tone", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "text",
      name: "tone",
      defaultValue: b.tone,
      placeholder: "Clear, concise, friendly"
    }
  ))), /* @__PURE__ */ i.createElement("label", null, "Personality / System Prompt", /* @__PURE__ */ i.createElement(
    "textarea",
    {
      name: "personality_prompt",
      rows: "3",
      defaultValue: b.personality_prompt,
      required: !0
    }
  )), /* @__PURE__ */ i.createElement("label", null, "Short Description", /* @__PURE__ */ i.createElement(
    "textarea",
    {
      name: "description",
      rows: "2",
      defaultValue: b.description,
      placeholder: "What is this bot optimized for?"
    }
  )), /* @__PURE__ */ i.createElement("div", { className: "form-footer-row" }, /* @__PURE__ */ i.createElement("span", { className: "muted inline-note" }, "💡 Safety & instruction rules are automatically applied to keep your bot schema clean."), /* @__PURE__ */ i.createElement("button", { type: "submit" }, "Save Personality")))));
}
async function Oh(b) {
  const O = await fetch("/providers/test", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(b)
  }), D = await O.json();
  return { ok: O.ok && D.ok, message: D.message || "Connection test failed." };
}
const jc = {
  chat: {
    groq: [
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "qwen/qwen3.8-27b",
      "meta-llama/llama-4-scout-17b-16e-instruct"
    ],
    ollama: ["llama3.2", "llama3.1", "mistral", "gemma2", "phi3"],
    gemini: ["gemini-1.5-flash", "gemini-1.5-pro"],
    openrouter: [
      "meta-llama/llama-3.1-8b-instruct",
      "anthropic/claude-3.5-sonnet",
      "google/gemini-pro-1.5"
    ],
    huggingface: ["meta-llama/Meta-Llama-3-8B-Instruct", "mistralai/Mistral-7B-Instruct-v0.2"]
  },
  embedding: {
    gemini: ["gemini-embedding-001", "gemini-embedding-2"],
    huggingface: ["sentence-transformers/all-MiniLM-L6-v2", "BAAI/bge-small-en-v1.5"],
    ollama: ["nomic-embed-text", "mxbai-embed-large", "all-minilm"],
    pinecone: ["multilingual-e5-large"],
    fastembed: ["BAAI/bge-small-en-v1.5"],
    "sentence-transformers": ["all-MiniLM-L6-v2", "all-mpnet-base-v2"]
  }
}, r0 = {
  "text-embedding-004": "gemini-embedding-001",
  "llama-3.3-70b-versatile": "openai/gpt-oss-120b",
  "llama-3.1-8b-instant": "openai/gpt-oss-20b",
  "gemma2-9b-it": "openai/gpt-oss-20b",
  "llama3-8b-8192": "openai/gpt-oss-20b",
  "llama3-70b-8192": "openai/gpt-oss-120b"
};
function s0({ name: b, label: O }) {
  return /* @__PURE__ */ i.createElement("div", { style: { marginTop: -6, marginBottom: 12 } }, /* @__PURE__ */ i.createElement(
    "label",
    {
      style: {
        fontSize: "0.85rem",
        fontWeight: "normal",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 6
      }
    },
    /* @__PURE__ */ i.createElement("input", { type: "checkbox", name: b, value: "1" }),
    " ",
    O
  ));
}
function Ah({
  providers: b,
  chat_providers: O,
  embedding_providers: D
}) {
  const [v, U] = St.useState(
    O.includes(b.chat_provider) ? b.chat_provider : ""
  ), [N, V] = St.useState(
    r0[b.chat_model] || b.chat_model
  ), [k, ft] = St.useState(
    D.includes(b.embedding_provider) ? b.embedding_provider : ""
  ), [I, q] = St.useState(
    r0[b.embedding_model] || b.embedding_model
  ), [S, B] = St.useState(!1), [F, dt] = St.useState(null), At = St.useMemo(
    () => m0(jc.chat[v], N),
    [v, N]
  ), G = St.useMemo(
    () => m0(jc.embedding[k], I),
    [k, I]
  );
  async function P() {
    B(!0), dt({ kind: "pending", text: "Contacting provider API..." });
    try {
      const { ok: H, message: Ct } = await Oh({
        chat_provider: v,
        chat_model: N,
        chat_api_key: document.getElementById("chat_api_key")?.value || ""
      });
      dt({ kind: H ? "success" : "error", text: `${H ? "✓" : "✗"} ${Ct}` });
    } catch (H) {
      dt({ kind: "error", text: `✗ Request failed: ${H.message}` });
    } finally {
      B(!1);
    }
  }
  return /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("section", { className: "page-header" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("h1", null, "Providers"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Choose separate providers for generation and embeddings. API keys stay server-side only."))), /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("details", { className: "info-box-details" }, /* @__PURE__ */ i.createElement("summary", null, "💡 View API Key & Pricing Links"), /* @__PURE__ */ i.createElement("div", { className: "info-box", style: { marginTop: 10, marginBottom: 0 } }, /* @__PURE__ */ i.createElement("strong", null, "Pricing Tiers & API Keys:"), /* @__PURE__ */ i.createElement("ul", null, /* @__PURE__ */ i.createElement("li", null, /* @__PURE__ */ i.createElement("strong", null, "Groq:"), " Free beta tier available.", " ", /* @__PURE__ */ i.createElement("a", { href: "https://console.groq.com/keys", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ i.createElement("li", null, /* @__PURE__ */ i.createElement("strong", null, "Gemini:"), " Generous free tier available.", " ", /* @__PURE__ */ i.createElement("a", { href: "https://aistudio.google.com/app/apikey", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ i.createElement("li", null, /* @__PURE__ */ i.createElement("strong", null, "Pinecone:"), " Free starter index, paid for scale.", " ", /* @__PURE__ */ i.createElement("a", { href: "https://app.pinecone.io/", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ i.createElement("li", null, /* @__PURE__ */ i.createElement("strong", null, "Ollama:"), " 100% Free and runs locally on your machine."), /* @__PURE__ */ i.createElement("li", null, /* @__PURE__ */ i.createElement("strong", null, "OpenRouter:"), " Pay-per-token depending on the model.", " ", /* @__PURE__ */ i.createElement("a", { href: "https://openrouter.ai/keys", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ i.createElement("li", null, /* @__PURE__ */ i.createElement("strong", null, "HuggingFace:"), " Free inference API with rate limits.", " ", /* @__PURE__ */ i.createElement("a", { href: "https://huggingface.co/settings/tokens", target: "_blank", rel: "noreferrer" }, "Get API Key"))))), /* @__PURE__ */ i.createElement("form", { method: "post", action: "/providers", className: "stack-form", style: { marginTop: 16 } }, /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Switching providers clears the previous key for that field. Changing the embedding model requires re-indexing in Upload."), /* @__PURE__ */ i.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ i.createElement("label", null, "Chat Provider", /* @__PURE__ */ i.createElement(
    "select",
    {
      name: "chat_provider",
      value: v,
      onChange: (H) => {
        U(H.target.value), V(jc.chat[H.target.value]?.[0] || "");
      },
      required: !0
    },
    !v && /* @__PURE__ */ i.createElement("option", { value: "" }, "Choose a supported provider"),
    O.map((H) => /* @__PURE__ */ i.createElement("option", { value: H, key: H }, H))
  )), /* @__PURE__ */ i.createElement("label", null, "Chat Model", /* @__PURE__ */ i.createElement(
    "select",
    {
      name: "chat_model",
      id: "chat_model",
      value: N,
      onChange: (H) => V(H.target.value),
      required: !0
    },
    At.map((H) => /* @__PURE__ */ i.createElement("option", { key: H, value: H }, H))
  ))), /* @__PURE__ */ i.createElement("label", null, "Chat API Key", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "password",
      id: "chat_api_key",
      key: v,
      autoComplete: "new-password",
      name: "chat_api_key",
      placeholder: b.has_chat_api_key && v === b.chat_provider ? "•••••••••••••••• (leave blank to keep unchanged)" : "Enter Chat API Key (e.g. from console.groq.com/keys)"
    }
  )), b.has_chat_api_key && v === b.chat_provider && /* @__PURE__ */ i.createElement(s0, { name: "clear_chat_key", label: "Clear saved API key" }), /* @__PURE__ */ i.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ i.createElement("label", null, "Embedding Provider", /* @__PURE__ */ i.createElement(
    "select",
    {
      name: "embedding_provider",
      value: k,
      onChange: (H) => {
        ft(H.target.value), q(jc.embedding[H.target.value]?.[0] || "");
      },
      required: !0
    },
    !k && /* @__PURE__ */ i.createElement("option", { value: "" }, "Choose a supported provider"),
    D.map((H) => /* @__PURE__ */ i.createElement("option", { value: H, key: H }, H))
  )), /* @__PURE__ */ i.createElement("label", null, "Embedding Model", /* @__PURE__ */ i.createElement(
    "select",
    {
      name: "embedding_model",
      id: "embedding_model",
      value: I,
      onChange: (H) => q(H.target.value),
      required: !0
    },
    G.map((H) => /* @__PURE__ */ i.createElement("option", { key: H, value: H }, H))
  ))), /* @__PURE__ */ i.createElement("label", null, "Embedding API Key", /* @__PURE__ */ i.createElement(
    "input",
    {
      type: "password",
      id: "embedding_api_key",
      key: k,
      autoComplete: "new-password",
      name: "embedding_api_key",
      placeholder: b.has_embedding_api_key && k === b.embedding_provider ? "•••••••••••••••• (leave blank to keep unchanged)" : "Enter Embedding API Key (e.g. from aistudio.google.com)"
    }
  )), b.has_embedding_api_key && k === b.embedding_provider && /* @__PURE__ */ i.createElement(s0, { name: "clear_embedding_key", label: "Clear saved API key" }), /* @__PURE__ */ i.createElement(
    "div",
    {
      className: "form-footer-row",
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12
      }
    },
    /* @__PURE__ */ i.createElement("span", { className: "muted inline-note" }, "💡 Chunking uses LangChain `RecursiveCharacterTextSplitter`, not the selected model provider."),
    /* @__PURE__ */ i.createElement("div", { className: "provider-actions" }, /* @__PURE__ */ i.createElement(
      "button",
      {
        type: "button",
        id: "test-provider-btn",
        className: "btn-secondary",
        style: { padding: "10px 16px" },
        onClick: P,
        disabled: S
      },
      S ? /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement(ru, null), "Testing…") : "Test Chat Connection"
    ), /* @__PURE__ */ i.createElement("button", { type: "submit" }, "Save Provider Settings"))
  ), F && /* @__PURE__ */ i.createElement(
    "div",
    {
      id: "test-result-box",
      role: "status",
      style: {
        marginTop: 14,
        padding: "12px 16px",
        borderRadius: "var(--r-sm)",
        border: "2px solid",
        fontSize: "0.9rem",
        backgroundColor: Ao[F.kind].background,
        borderColor: Ao[F.kind].border,
        color: Ao[F.kind].color
      }
    },
    F.text
  ))));
}
function m0(b = [], O) {
  return O && !b.includes(O) ? [O, ...b] : b;
}
const Ao = {
  pending: { background: "#EFF6FF", border: "#3B82F6", color: "#1E3A8A" },
  success: { background: "#ECFDF5", border: "#10B981", color: "#065F46" },
  error: { background: "#FEF2F2", border: "#EF4444", color: "#991B1B" }
};
function Dh(b, O, D) {
  return new Promise((v, U) => {
    const N = new XMLHttpRequest();
    D(N), N.open("POST", "/api/documents/upload"), N.responseType = "json", N.upload.onprogress = (k) => {
      k.lengthComputable && O(Math.round(100 * k.loaded / k.total));
    }, N.onload = () => {
      N.status >= 200 && N.status < 300 && N.response?.job ? v(N.response) : U(new Error(N.response?.error || "Could not upload this document."));
    }, N.onerror = () => U(new Error("Connection lost. You can submit the same file again.")), N.onabort = () => U(new Error("Upload cancelled."));
    const V = new FormData();
    V.append("document", b), N.send(V);
  });
}
async function Ch(b, O) {
  const D = await fetch("/api/documents/jobs/" + b, { signal: O });
  if (D.status === 404) return null;
  if (!D.ok)
    throw new Error(
      D.status === 401 ? "Session expired. Sign in to see updates." : "Status updates interrupted. Reconnecting…"
    );
  return (await D.json()).job;
}
async function Mh(b, O) {
  const D = await fetch("/api/documents/jobs/" + b + (O ? "/reindex" : "/retry"), {
    method: "POST"
  }), v = await D.json();
  if (!D.ok) throw new Error(v.error || "Retry failed.");
  return v.job;
}
const Uh = {
  QUEUED: "Queued",
  EXTRACTING: "Extracting text",
  CHUNKING: "Chunking",
  EMBEDDING: "Generating embeddings",
  INDEXING: "Indexing",
  READY: "Ready",
  FAILED: "Failed"
}, Gc = (b) => b.status === "READY" || b.status === "FAILED";
function Rh(b) {
  return b.job ? b.job.delayed ? "Delayed" : b.job.needs_reindex && Gc(b.job) ? "Model changed" : Uh[b.job.status] : b.chunk_count ? b.needs_reindex ? "Re-upload for new model" : "Ready" : "Incomplete";
}
function Hh({
  documents: b = [],
  jobs: O = [],
  asyncEnabled: D = !1,
  maxSizeMb: v = 5
}) {
  const [U, N] = St.useState(
    () => Object.fromEntries(O.map((z) => [z.job_id, z]))
  ), [V, k] = St.useState(null), [ft, I] = St.useState(""), [q, S] = St.useState([]), [B, F] = St.useState(""), [dt, At] = St.useState(null), G = St.useRef(null), P = Object.values(U).filter((z) => !Gc(z) || z.cleanup_pending).map((z) => z.job_id).sort().join(",");
  St.useEffect(() => () => G.current?.abort(), []), St.useEffect(() => {
    if (!P) return;
    let z;
    const Y = new AbortController(), lt = async () => {
      let Yt = 2e3;
      try {
        for (const pt of P.split(",")) {
          const Mt = await Ch(pt, Y.signal);
          if (Y.signal.aborted) return;
          if (Mt === null) {
            N(
              (Dt) => Object.fromEntries(Object.entries(Dt).filter(([Ql]) => Ql !== pt))
            );
            continue;
          }
          N(
            (Dt) => Dt[pt]?.updated_at > Mt.updated_at ? Dt : { ...Dt, [pt]: Mt }
          ), Mt.status === "READY" && !Mt.needs_reindex && I(Mt.filename + " is ready to use in chat.");
        }
        F("");
      } catch (pt) {
        if (Y.signal.aborted) return;
        F(pt.message), Yt = 6e3;
      }
      Y.signal.aborted || (z = setTimeout(lt, Yt));
    };
    return z = setTimeout(lt, 500), () => {
      Y.abort(), clearTimeout(z);
    };
  }, [P]);
  async function H(z) {
    if (!D) {
      if (z.currentTarget.elements.document.files[0]?.size > v * 1024 * 1024) {
        z.preventDefault(), S(["This file exceeds the size limit."]);
        return;
      }
      k({ name: "Indexing document" });
      return;
    }
    z.preventDefault();
    const Y = z.currentTarget, lt = Array.from(Y.elements.document.files);
    I(""), S([]);
    for (const Yt of lt) {
      if (!Y.isConnected) break;
      if (Yt.size > v * 1024 * 1024) {
        S((pt) => [...pt, Yt.name + " exceeds the file size limit."]);
        continue;
      }
      k({ name: Yt.name, percent: null });
      try {
        const pt = await Dh(
          Yt,
          (Dt) => k({ name: Yt.name, percent: Dt }),
          (Dt) => {
            G.current = Dt;
          }
        ), Mt = pt.job;
        N((Dt) => ({ ...Dt, [Mt.job_id]: Mt })), pt.duplicate && I(Yt.name + " is already in your knowledge base.");
      } catch (pt) {
        S((Mt) => [...Mt, Yt.name + " — " + pt.message]);
      }
    }
    Y.reset(), k(null), G.current = null;
  }
  async function Ct(z) {
    At(z.job_id), S([]);
    try {
      const Y = await Mh(z.job_id, z.needs_reindex);
      N((lt) => ({ ...lt, [z.job_id]: Y })), I(
        Y.status === "READY" ? z.filename + " is ready." : z.filename + " queued for indexing."
      );
    } catch (Y) {
      S([Y.message]);
    } finally {
      At(null);
    }
  }
  const Bt = new Set(O.map((z) => z.document_id)), Vt = new Map(
    b.filter((z) => !Bt.has(z.id)).map((z) => [z.id, z])
  );
  for (const z of Object.values(U))
    Vt.set(z.document_id, {
      id: z.document_id,
      original_filename: z.filename,
      file_type: z.file_type,
      chunk_count: z.chunk_count,
      job: z
    });
  return /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("section", { className: "page-header section-row" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("h1", null, "Knowledge Base"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Upload PDF, TXT, or DOCX files for your bot."), /* @__PURE__ */ i.createElement("p", { className: "limit-warning inline-limit" }, "Account limit: ", /* @__PURE__ */ i.createElement("strong", null, "2 documents · ", v, " MB per file."))), /* @__PURE__ */ i.createElement(
    "form",
    {
      action: "/upload/clear",
      method: "post",
      onSubmit: (z) => {
        window.confirm("Clear the entire knowledge base?") || z.preventDefault();
      }
    },
    /* @__PURE__ */ i.createElement("button", { className: "danger-button" }, "Clear Knowledge Base")
  )), /* @__PURE__ */ i.createElement("div", { className: "grid two-col upload-grid", style: { alignItems: "start" } }, /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("h2", { className: "heading-spaced" }, "Upload Document", D ? "s" : ""), /* @__PURE__ */ i.createElement(
    "form",
    {
      method: "post",
      action: "/upload",
      encType: "multipart/form-data",
      className: "stack-form",
      onSubmit: H
    },
    /* @__PURE__ */ i.createElement("label", null, "Document", D ? "s" : "", /* @__PURE__ */ i.createElement(
      "input",
      {
        type: "file",
        name: "document",
        accept: ".pdf,.txt,.docx",
        multiple: D,
        required: !0
      }
    )),
    /* @__PURE__ */ i.createElement("button", { disabled: !!V }, V && /* @__PURE__ */ i.createElement(ru, null), V ? D ? "Uploading…" : "Indexing…" : "Upload and Index →")
  ), D && V && /* @__PURE__ */ i.createElement("p", { role: "status" }, "Uploading ", V.name, " ", V.percent != null && V.percent + "%"), /* @__PURE__ */ i.createElement("div", { "aria-live": "polite" }, ft && /* @__PURE__ */ i.createElement("p", null, ft), B && /* @__PURE__ */ i.createElement("p", null, B)), q.map((z, Y) => /* @__PURE__ */ i.createElement("p", { role: "alert", key: Y }, z))), /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("h2", { className: "heading-spaced" }, "Uploaded Files"), Vt.size ? /* @__PURE__ */ i.createElement("div", { className: "table-scroll", role: "region", "aria-label": "Uploaded files", tabIndex: 0 }, /* @__PURE__ */ i.createElement("table", { "aria-label": "Document indexing status" }, /* @__PURE__ */ i.createElement("thead", null, /* @__PURE__ */ i.createElement("tr", null, /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Filename"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Status"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Chunks"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Action"))), /* @__PURE__ */ i.createElement("tbody", null, Array.from(Vt.values()).map((z) => /* @__PURE__ */ i.createElement("tr", { key: z.id }, /* @__PURE__ */ i.createElement("td", { style: { overflowWrap: "anywhere" } }, z.original_filename), /* @__PURE__ */ i.createElement("td", null, /* @__PURE__ */ i.createElement("span", null, z.job && !Gc(z.job) && /* @__PURE__ */ i.createElement(ru, null), Rh(z)), z.job?.delayed && /* @__PURE__ */ i.createElement("p", { role: "status" }, "Processing is delayed. We’ll keep checking. You can return later without uploading again."), z.job?.cleanup_pending && /* @__PURE__ */ i.createElement("p", { role: "status" }, "Index cleanup pending. The worker will retry."), !z.job && !z.chunk_count && /* @__PURE__ */ i.createElement("p", null, "Retry Delete to clean up this file."), z.job?.error_message && /* @__PURE__ */ i.createElement("p", null, z.job.error_message)), /* @__PURE__ */ i.createElement("td", null, z.chunk_count || "—"), /* @__PURE__ */ i.createElement("td", null, z.job && Gc(z.job) && !z.job.cleanup_pending && (z.job.needs_reindex || z.job.status === "FAILED") && z.job.error_code !== "deleting" && /* @__PURE__ */ i.createElement(
    "button",
    {
      type: "button",
      disabled: !!dt,
      onClick: () => Ct(z.job)
    },
    dt === z.job.job_id ? /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement(ru, null), "Queuing…") : z.job.needs_reindex ? "Re-index" : "Retry"
  ), /* @__PURE__ */ i.createElement(
    "form",
    {
      action: "/upload/documents/" + z.id + "/delete",
      method: "post",
      className: "inline-form",
      onSubmit: (Y) => {
        window.confirm(
          `Delete ${z.original_filename} and its indexed passages?`
        ) || Y.preventDefault();
      }
    },
    /* @__PURE__ */ i.createElement("button", { className: "danger-button small-danger-button" }, "Delete")
  ))))))) : /* @__PURE__ */ i.createElement("p", { className: "muted" }, "No documents uploaded yet."))));
}
async function qh(b, O) {
  const D = b.body.getReader(), v = new TextDecoder();
  let U = "";
  try {
    for (; ; ) {
      const { value: N, done: V } = await D.read();
      if (V) throw new Error("The chat response ended early.");
      U += v.decode(N, { stream: !0 });
      const k = U.split(`
`);
      U = k.pop();
      for (const ft of k) {
        const I = JSON.parse(ft);
        if (I.error) throw new Error(I.error);
        if (I.done) return I.context_count;
        I.delta && O(I.delta);
      }
    }
  } finally {
    await D.cancel().catch(() => {
    }), D.releaseLock();
  }
}
async function Bh(b, { streamEnabled: O, signal: D, onDelta: v }) {
  const U = await fetch("/chat/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...O ? { Accept: "application/x-ndjson" } : {}
    },
    body: JSON.stringify({ message: b }),
    signal: D
  });
  if (U.ok && U.headers.get("content-type")?.startsWith("application/x-ndjson"))
    return { contextCount: await qh(U, v) };
  const N = await U.json();
  if (!U.ok || !N.ok) throw new Error(N.error || "Chat request failed.");
  return { answer: N.answer, contextCount: N.context_count };
}
function Yh({ messages: b = [], streamEnabled: O = !1 }) {
  const [D, v] = St.useState(b), [U, N] = St.useState(""), [V, k] = St.useState(!1), [ft, I] = St.useState(""), q = St.useRef(null), S = St.useRef(null);
  St.useEffect(() => {
    q.current && (q.current.scrollTop = q.current.scrollHeight);
  }, [D]);
  async function B(F) {
    F.preventDefault();
    const dt = U.trim();
    if (!dt || V) return;
    v((H) => [...H, { role: "user", content: dt }]), N(""), k(!0), I("Retrieving context...");
    const At = new AbortController(), G = window.setTimeout(() => At.abort(), O ? 55e3 : 12e3);
    let P = !1;
    try {
      let H = "";
      const Ct = await Bh(dt, {
        streamEnabled: O,
        signal: At.signal,
        onDelta(Bt) {
          H += Bt;
          const Vt = P, z = { role: "assistant", content: H };
          P = !0, v(
            (Y) => Vt ? [...Y.slice(0, -1), z] : [...Y, z]
          ), I("Generating response…");
        }
      });
      Ct.answer !== void 0 && v((Bt) => [...Bt, { role: "assistant", content: Ct.answer }]), I(`${Ct.contextCount} context chunk(s) used.`);
    } catch (H) {
      const Ct = H.name === "AbortError" ? "The request took too long for the serverless time budget. Try a shorter question or use a faster provider." : H.message;
      v((Bt) => [
        ...P ? Bt.slice(0, -1) : Bt,
        { role: "assistant", content: `Error: ${Ct}` }
      ]), I("Chat failed.");
    } finally {
      window.clearTimeout(G), k(!1), S.current?.focus();
    }
  }
  return /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("section", { className: "page-header section-row" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("h1", null, "Chat"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Ask questions against your bot personality and knowledge base."), /* @__PURE__ */ i.createElement("p", { className: "limit-warning inline-limit" }, "Account limit: ", /* @__PURE__ */ i.createElement("strong", null, "5 messages max."))), /* @__PURE__ */ i.createElement(
    "form",
    {
      action: "/chat/clear",
      method: "post",
      onSubmit: (F) => {
        window.confirm("Clear your entire chat history?") || F.preventDefault();
      }
    },
    /* @__PURE__ */ i.createElement("button", { type: "submit", className: "danger-button" }, "Clear Chat History")
  )), /* @__PURE__ */ i.createElement("section", { className: "card chat-card" }, /* @__PURE__ */ i.createElement("div", { id: "chat-log", className: "chat-log", ref: q, "aria-live": "polite" }, D.length ? D.map((F, dt) => /* @__PURE__ */ i.createElement(v0, { message: F, key: F.id ?? `${F.role}-${dt}` })) : /* @__PURE__ */ i.createElement("div", { className: "chat-bubble assistant" }, /* @__PURE__ */ i.createElement("strong", null, "Assistant"), /* @__PURE__ */ i.createElement("p", null, "No messages yet. Upload documents, then ask a question."))), /* @__PURE__ */ i.createElement(
    "form",
    {
      id: "chat-form",
      className: "chat-form",
      action: "/chat/send",
      method: "post",
      onSubmit: B
    },
    /* @__PURE__ */ i.createElement("div", { className: "chat-input-row" }, /* @__PURE__ */ i.createElement(
      "textarea",
      {
        id: "chat-input",
        "aria-label": "Message",
        name: "message",
        ref: S,
        rows: "2",
        maxLength: "280",
        placeholder: "Ask a question. Enter sends, Shift+Enter adds a line.",
        required: !0,
        value: U,
        disabled: V,
        onChange: (F) => N(F.target.value),
        onKeyDown: (F) => {
          F.key === "Enter" && !F.shiftKey && (F.preventDefault(), F.currentTarget.form?.requestSubmit());
        }
      }
    ), /* @__PURE__ */ i.createElement("button", { type: "submit", disabled: V }, V ? /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement(ru, null), "Sending…") : "Send →")),
    /* @__PURE__ */ i.createElement("div", { className: "chat-actions" }, /* @__PURE__ */ i.createElement("span", { id: "chat-status", className: "muted", "aria-live": "polite" }, ft))
  )));
}
function jh({
  users: b = [],
  user_count: O = 0,
  documents: D = [],
  provider_overview: v = [],
  health: U = {}
}) {
  return /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("section", { className: "page-header" }, /* @__PURE__ */ i.createElement("div", null, /* @__PURE__ */ i.createElement("h1", null, "Admin Dashboard"), /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Review users, uploads, provider selections, and basic app health."))), /* @__PURE__ */ i.createElement("section", { className: "grid three-col" }, /* @__PURE__ */ i.createElement("article", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "User Count"), /* @__PURE__ */ i.createElement("p", { className: "metric" }, O)), /* @__PURE__ */ i.createElement("article", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "Database"), /* @__PURE__ */ i.createElement("p", null, U.sqlite?.message)), /* @__PURE__ */ i.createElement("article", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "Vector index and uploads"), /* @__PURE__ */ i.createElement("p", null, U.pinecone?.message), /* @__PURE__ */ i.createElement("p", null, U.uploads?.message)), U.worker && /* @__PURE__ */ i.createElement("article", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "Document worker"), /* @__PURE__ */ i.createElement("p", null, U.worker.message), U.worker.status !== "disabled" && /* @__PURE__ */ i.createElement("p", { className: "muted" }, "Last check-in", " ", U.worker.heartbeat_age_seconds == null ? "unavailable" : U.worker.heartbeat_age_seconds + "s ago", " ", "· Oldest wait ", U.worker.oldest_queue_seconds, "s · Recovered", " ", U.worker.recovered, " · Expired leases ", U.worker.expired_leases))), /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "Users"), /* @__PURE__ */ i.createElement("div", { className: "table-scroll", tabIndex: 0, role: "region", "aria-label": "Users" }, /* @__PURE__ */ i.createElement("table", { "aria-label": "Users" }, /* @__PURE__ */ i.createElement("thead", null, /* @__PURE__ */ i.createElement("tr", null, /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Email"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Role"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Created"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Action"))), /* @__PURE__ */ i.createElement("tbody", null, b.map((N) => /* @__PURE__ */ i.createElement("tr", { key: N.id }, /* @__PURE__ */ i.createElement("td", null, N.email), /* @__PURE__ */ i.createElement("td", null, N.role), /* @__PURE__ */ i.createElement("td", null, N.created_at), /* @__PURE__ */ i.createElement("td", null, N.role !== "admin" ? /* @__PURE__ */ i.createElement(
    "form",
    {
      method: "post",
      onSubmit: (V) => {
        window.confirm(
          `Delete the account for ${N.email}, its chats, settings and documents? This cannot be undone.`
        ) || V.preventDefault();
      },
      action: `/admin/users/${N.id}/delete`
    },
    /* @__PURE__ */ i.createElement("button", { type: "submit", className: "danger-button" }, "Delete account")
  ) : /* @__PURE__ */ i.createElement("span", { className: "muted" }, "Protected")))))))), /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "Provider Overview"), /* @__PURE__ */ i.createElement("div", { className: "table-scroll", tabIndex: 0, role: "region", "aria-label": "Provider settings" }, /* @__PURE__ */ i.createElement("table", { "aria-label": "Provider settings" }, /* @__PURE__ */ i.createElement("thead", null, /* @__PURE__ */ i.createElement("tr", null, /* @__PURE__ */ i.createElement("th", { scope: "col" }, "User"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Chat"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Embedding"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Chat Key"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Embedding Key"))), /* @__PURE__ */ i.createElement("tbody", null, v.map((N, V) => /* @__PURE__ */ i.createElement("tr", { key: `${N.email}-${V}` }, /* @__PURE__ */ i.createElement("td", null, N.email), /* @__PURE__ */ i.createElement("td", null, N.chat_provider || "Not set", " / ", N.chat_model || "Not set"), /* @__PURE__ */ i.createElement("td", null, N.embedding_provider || "Not set", " / ", N.embedding_model || "Not set"), /* @__PURE__ */ i.createElement("td", null, N.chat_api_key_masked), /* @__PURE__ */ i.createElement("td", null, N.embedding_api_key_masked))))))), /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("h2", null, "Uploaded File Metadata"), D.length ? /* @__PURE__ */ i.createElement("div", { className: "table-scroll", tabIndex: 0, role: "region", "aria-label": "Uploaded files" }, /* @__PURE__ */ i.createElement("table", { "aria-label": "Uploaded files" }, /* @__PURE__ */ i.createElement("thead", null, /* @__PURE__ */ i.createElement("tr", null, /* @__PURE__ */ i.createElement("th", { scope: "col" }, "User"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Filename"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Type"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Namespace"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Chunks"), /* @__PURE__ */ i.createElement("th", { scope: "col" }, "Action"))), /* @__PURE__ */ i.createElement("tbody", null, D.map((N) => /* @__PURE__ */ i.createElement("tr", { key: N.id }, /* @__PURE__ */ i.createElement("td", null, N.email), /* @__PURE__ */ i.createElement("td", null, N.original_filename), /* @__PURE__ */ i.createElement("td", null, N.file_type), /* @__PURE__ */ i.createElement("td", null, N.pinecone_namespace), /* @__PURE__ */ i.createElement("td", null, N.chunk_count), /* @__PURE__ */ i.createElement("td", null, /* @__PURE__ */ i.createElement(
    "form",
    {
      method: "post",
      onSubmit: (V) => {
        window.confirm(
          `Delete ${N.original_filename} and its indexed passages for ${N.email}? This cannot be undone.`
        ) || V.preventDefault();
      },
      action: `/admin/documents/${N.id}/delete`
    },
    /* @__PURE__ */ i.createElement("button", { type: "submit", className: "danger-button" }, "Delete document")
  ))))))) : /* @__PURE__ */ i.createElement("p", { className: "muted" }, "No uploaded files yet.")));
}
function Gh({ page: b, props: O }) {
  switch (b) {
    case "login":
      return /* @__PURE__ */ i.createElement(_h, null);
    case "signup":
      return /* @__PURE__ */ i.createElement(ph, null);
    case "dashboard":
      return /* @__PURE__ */ i.createElement(Nh, { ...O });
    case "personality":
      return /* @__PURE__ */ i.createElement(zh, { ...O });
    case "providers":
      return /* @__PURE__ */ i.createElement(Ah, { ...O });
    case "upload":
      return /* @__PURE__ */ i.createElement(Hh, { ...O });
    case "chat":
      return /* @__PURE__ */ i.createElement(Yh, { ...O });
    case "admin":
      return /* @__PURE__ */ i.createElement(jh, { ...O });
    default:
      return /* @__PURE__ */ i.createElement("section", { className: "card" }, /* @__PURE__ */ i.createElement("h1", null, "Page not found"), /* @__PURE__ */ i.createElement("a", { href: "/dashboard" }, "Return to dashboard"));
  }
}
function Xh({ bootstrap: b }) {
  const [O, D] = Sh(b), { page: v, props: U = {}, currentUser: N, flashes: V = [] } = O;
  return /* @__PURE__ */ i.createElement(Th, { loading: D, currentUser: N, flashes: V }, /* @__PURE__ */ i.createElement(Gh, { key: v, page: v, props: U }));
}
const xh = JSON.parse(document.getElementById("app-state").textContent);
Eh.createRoot(document.getElementById("root")).render(/* @__PURE__ */ i.createElement(Xh, { bootstrap: xh }));
