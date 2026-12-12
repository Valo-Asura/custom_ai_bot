function sh(T) {
  return T && T.__esModule && Object.prototype.hasOwnProperty.call(T, "default") ? T.default : T;
}
var To = { exports: {} }, J = {};
var Id;
function mh() {
  if (Id) return J;
  Id = 1;
  var T = /* @__PURE__ */ Symbol.for("react.transitional.element"), A = /* @__PURE__ */ Symbol.for("react.portal"), C = /* @__PURE__ */ Symbol.for("react.fragment"), y = /* @__PURE__ */ Symbol.for("react.strict_mode"), x = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), L = /* @__PURE__ */ Symbol.for("react.context"), tl = /* @__PURE__ */ Symbol.for("react.forward_ref"), fl = /* @__PURE__ */ Symbol.for("react.suspense"), $ = /* @__PURE__ */ Symbol.for("react.memo"), H = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), q = /* @__PURE__ */ Symbol.for("react.view_transition"), F = Symbol.iterator;
  function dl(s) {
    return s === null || typeof s != "object" ? null : (s = F && s[F] || s["@@iterator"], typeof s == "function" ? s : null);
  }
  var Cl = {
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
  function U(s, N, X) {
    this.props = s, this.context = N, this.refs = P, this.updater = X || Cl;
  }
  U.prototype.isReactComponent = {}, U.prototype.setState = function(s, N) {
    if (typeof s != "object" && typeof s != "function" && s != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, s, N, "setState");
  }, U.prototype.forceUpdate = function(s) {
    this.updater.enqueueForceUpdate(this, s, "forceUpdate");
  };
  function Tl() {
  }
  Tl.prototype = U.prototype;
  function Hl(s, N, X) {
    this.props = s, this.context = N, this.refs = P, this.updater = X || Cl;
  }
  var Zl = Hl.prototype = new Tl();
  Zl.constructor = Hl, G(Zl, U.prototype), Zl.isPureReactComponent = !0;
  var M = Array.isArray;
  function Y() {
  }
  var W = { H: null, A: null, T: null, S: null }, zl = Object.prototype.hasOwnProperty;
  function pl(s, N, X) {
    var Q = X.ref;
    return {
      $$typeof: T,
      type: s,
      key: N,
      ref: Q !== void 0 ? Q : null,
      props: X
    };
  }
  function ql(s, N) {
    return pl(s.type, N, s.props);
  }
  function Ml(s) {
    return typeof s == "object" && s !== null && s.$$typeof === T;
  }
  function ft(s) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + s.replace(/[=:]/g, function(X) {
      return N[X];
    });
  }
  var te = /\/+/g;
  function Ll(s, N) {
    return typeof s == "object" && s !== null && s.key != null ? ft("" + s.key) : N.toString(36);
  }
  function O(s) {
    switch (s.status) {
      case "fulfilled":
        return s.value;
      case "rejected":
        throw s.reason;
      default:
        switch (typeof s.status == "string" ? s.then(Y, Y) : (s.status = "pending", s.then(
          function(N) {
            s.status === "pending" && (s.status = "fulfilled", s.value = N);
          },
          function(N) {
            s.status === "pending" && (s.status = "rejected", s.reason = N);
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
  function V(s, N, X, Q, il) {
    var ol = typeof s;
    (ol === "undefined" || ol === "boolean") && (s = null);
    var sl = !1;
    if (s === null) sl = !0;
    else
      switch (ol) {
        case "bigint":
        case "string":
        case "number":
          sl = !0;
          break;
        case "object":
          switch (s.$$typeof) {
            case T:
            case A:
              sl = !0;
              break;
            case H:
              return sl = s._init, V(
                sl(s._payload),
                N,
                X,
                Q,
                il
              );
          }
      }
    if (sl)
      return il = il(s), sl = Q === "" ? "." + Ll(s, 0) : Q, M(il) ? (X = "", sl != null && (X = sl.replace(te, "$&/") + "/"), V(il, N, X, "", function(ae) {
        return ae;
      })) : il != null && (Ml(il) && (il = ql(
        il,
        X + (il.key == null || s && s.key === il.key ? "" : ("" + il.key).replace(
          te,
          "$&/"
        ) + "/") + sl
      )), N.push(il)), 1;
    sl = 0;
    var B = Q === "" ? "." : Q + ":";
    if (M(s))
      for (var w = 0; w < s.length; w++)
        Q = s[w], ol = B + Ll(Q, w), sl += V(
          Q,
          N,
          X,
          ol,
          il
        );
    else if (w = dl(s), typeof w == "function")
      for (s = w.call(s), w = 0; !(Q = s.next()).done; )
        Q = Q.value, ol = B + Ll(Q, w++), sl += V(
          Q,
          N,
          X,
          ol,
          il
        );
    else if (ol === "object") {
      if (typeof s.then == "function")
        return V(
          O(s),
          N,
          X,
          Q,
          il
        );
      throw N = String(s), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(s).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return sl;
  }
  function K(s, N, X) {
    if (s == null) return s;
    var Q = [], il = 0;
    return V(s, Q, "", "", function(ol) {
      return N.call(X, ol, il++);
    }), Q;
  }
  function _l(s) {
    if (s._status === -1) {
      var N = s._result, X = N();
      X.then(
        function(Q) {
          (s._status === 0 || s._status === -1) && (s._status = 1, s._result = Q, X.status === void 0 && (X.status = "fulfilled", X.value = Q));
        },
        function(Q) {
          (s._status === 0 || s._status === -1) && (s._status = 2, s._result = Q, X.status === void 0 && (X.status = "rejected", X.reason = Q));
        }
      ), s._status === -1 && (s._status = 0, s._result = X);
    }
    if (s._status === 1) return s._result.default;
    throw s._result;
  }
  var vl = typeof reportError == "function" ? reportError : function(s) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof s == "object" && s !== null && typeof s.message == "string" ? String(s.message) : String(s),
        error: s
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", s);
      return;
    }
    console.error(s);
  };
  function Bt(s) {
    var N = W.T, X = {};
    X.types = N !== null ? N.types : null, W.T = X;
    try {
      var Q = s(), il = W.S;
      il !== null && il(X, Q), typeof Q == "object" && Q !== null && typeof Q.then == "function" && Q.then(Y, vl);
    } catch (ol) {
      vl(ol);
    } finally {
      N !== null && X.types !== null && (N.types = X.types), W.T = N;
    }
  }
  function ee(s) {
    var N = W.T;
    if (N !== null) {
      var X = N.types;
      X === null ? N.types = [s] : X.indexOf(s) === -1 && X.push(s);
    } else Bt(ee.bind(null, s));
  }
  var $e = {
    map: K,
    forEach: function(s, N, X) {
      K(
        s,
        function() {
          N.apply(this, arguments);
        },
        X
      );
    },
    count: function(s) {
      var N = 0;
      return K(s, function() {
        N++;
      }), N;
    },
    toArray: function(s) {
      return K(s, function(N) {
        return N;
      }) || [];
    },
    only: function(s) {
      if (!Ml(s))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return s;
    }
  };
  return J.Activity = b, J.Children = $e, J.Component = U, J.Fragment = C, J.Profiler = x, J.PureComponent = Hl, J.StrictMode = y, J.Suspense = fl, J.ViewTransition = q, J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, J.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(s) {
      return W.H.useMemoCache(s);
    }
  }, J.addTransitionType = ee, J.cache = function(s) {
    return function() {
      return s.apply(null, arguments);
    };
  }, J.cacheSignal = function() {
    return null;
  }, J.cloneElement = function(s, N, X) {
    if (s == null)
      throw Error(
        "The argument must be a React element, but you passed " + s + "."
      );
    var Q = G({}, s.props), il = s.key;
    if (N != null)
      for (ol in N.key !== void 0 && (il = "" + N.key), N)
        !zl.call(N, ol) || ol === "key" || ol === "__self" || ol === "__source" || ol === "ref" && N.ref === void 0 || (Q[ol] = N[ol]);
    var ol = arguments.length - 2;
    if (ol === 1) Q.children = X;
    else if (1 < ol) {
      for (var sl = Array(ol), B = 0; B < ol; B++)
        sl[B] = arguments[B + 2];
      Q.children = sl;
    }
    return pl(s.type, il, Q);
  }, J.createContext = function(s) {
    return s = {
      $$typeof: L,
      _currentValue: s,
      _currentValue2: s,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, s.Provider = s, s.Consumer = {
      $$typeof: p,
      _context: s
    }, s;
  }, J.createElement = function(s, N, X) {
    var Q, il = {}, ol = null;
    if (N != null)
      for (Q in N.key !== void 0 && (ol = "" + N.key), N)
        zl.call(N, Q) && Q !== "key" && Q !== "__self" && Q !== "__source" && (il[Q] = N[Q]);
    var sl = arguments.length - 2;
    if (sl === 1) il.children = X;
    else if (1 < sl) {
      for (var B = Array(sl), w = 0; w < sl; w++)
        B[w] = arguments[w + 2];
      il.children = B;
    }
    if (s && s.defaultProps)
      for (Q in sl = s.defaultProps, sl)
        il[Q] === void 0 && (il[Q] = sl[Q]);
    return pl(s, ol, il);
  }, J.createRef = function() {
    return { current: null };
  }, J.forwardRef = function(s) {
    return { $$typeof: tl, render: s };
  }, J.isValidElement = Ml, J.lazy = function(s) {
    return {
      $$typeof: H,
      _payload: { _status: -1, _result: s },
      _init: _l
    };
  }, J.memo = function(s, N) {
    return {
      $$typeof: $,
      type: s,
      compare: N === void 0 ? null : N
    };
  }, J.startTransition = Bt, J.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, J.use = function(s) {
    return W.H.use(s);
  }, J.useActionState = function(s, N, X) {
    return W.H.useActionState(s, N, X);
  }, J.useCallback = function(s, N) {
    return W.H.useCallback(s, N);
  }, J.useContext = function(s) {
    return W.H.useContext(s);
  }, J.useDebugValue = function() {
  }, J.useDeferredValue = function(s, N) {
    return W.H.useDeferredValue(s, N);
  }, J.useEffect = function(s, N) {
    return W.H.useEffect(s, N);
  }, J.useEffectEvent = function(s) {
    return W.H.useEffectEvent(s);
  }, J.useId = function() {
    return W.H.useId();
  }, J.useImperativeHandle = function(s, N, X) {
    return W.H.useImperativeHandle(s, N, X);
  }, J.useInsertionEffect = function(s, N) {
    return W.H.useInsertionEffect(s, N);
  }, J.useLayoutEffect = function(s, N) {
    return W.H.useLayoutEffect(s, N);
  }, J.useMemo = function(s, N) {
    return W.H.useMemo(s, N);
  }, J.useOptimistic = function(s, N) {
    return W.H.useOptimistic(s, N);
  }, J.useReducer = function(s, N, X) {
    return W.H.useReducer(s, N, X);
  }, J.useRef = function(s) {
    return W.H.useRef(s);
  }, J.useState = function(s) {
    return W.H.useState(s);
  }, J.useSyncExternalStore = function(s, N, X) {
    return W.H.useSyncExternalStore(
      s,
      N,
      X
    );
  }, J.useTransition = function() {
    return W.H.useTransition();
  }, J.version = "19.3.0", J;
}
var Pd;
function Ao() {
  return Pd || (Pd = 1, To.exports = mh()), To.exports;
}
var Sl = Ao();
const f = /* @__PURE__ */ sh(Sl);
var _o = { exports: {} }, nn = {}, No = { exports: {} }, zo = {};
var l0;
function dh() {
  return l0 || (l0 = 1, (function(T) {
    function A(O, V) {
      var K = O.length;
      O.push(V);
      l: for (; 0 < K; ) {
        var _l = K - 1 >>> 1, vl = O[_l];
        if (0 < x(vl, V))
          O[_l] = V, O[K] = vl, K = _l;
        else break l;
      }
    }
    function C(O) {
      return O.length === 0 ? null : O[0];
    }
    function y(O) {
      if (O.length === 0) return null;
      var V = O[0], K = O.pop();
      if (K !== V) {
        O[0] = K;
        l: for (var _l = 0, vl = O.length, Bt = vl >>> 1; _l < Bt; ) {
          var ee = 2 * (_l + 1) - 1, $e = O[ee], s = ee + 1, N = O[s];
          if (0 > x($e, K))
            s < vl && 0 > x(N, $e) ? (O[_l] = N, O[s] = K, _l = s) : (O[_l] = $e, O[ee] = K, _l = ee);
          else if (s < vl && 0 > x(N, K))
            O[_l] = N, O[s] = K, _l = s;
          else break l;
        }
      }
      return V;
    }
    function x(O, V) {
      var K = O.sortIndex - V.sortIndex;
      return K !== 0 ? K : O.id - V.id;
    }
    if (T.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      T.unstable_now = function() {
        return p.now();
      };
    } else {
      var L = Date, tl = L.now();
      T.unstable_now = function() {
        return L.now() - tl;
      };
    }
    var fl = [], $ = [], H = 1, b = null, q = 3, F = !1, dl = !1, Cl = !1, G = !1, P = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, Tl = typeof setImmediate < "u" ? setImmediate : null;
    function Hl(O) {
      for (var V = C($); V !== null; ) {
        if (V.callback === null) y($);
        else if (V.startTime <= O)
          y($), V.sortIndex = V.expirationTime, A(fl, V);
        else break;
        V = C($);
      }
    }
    function Zl(O) {
      if (Cl = !1, Hl(O), !dl)
        if (C(fl) !== null)
          dl = !0, M || (M = !0, Ml());
        else {
          var V = C($);
          V !== null && Ll(Zl, V.startTime - O);
        }
    }
    var M = !1, Y = -1, W = 5, zl = -1;
    function pl() {
      return G ? !0 : !(T.unstable_now() - zl < W);
    }
    function ql() {
      if (G = !1, M) {
        var O = T.unstable_now();
        zl = O;
        var V = !0;
        try {
          l: {
            dl = !1, Cl && (Cl = !1, U(Y), Y = -1), F = !0;
            var K = q;
            try {
              t: {
                for (Hl(O), b = C(fl); b !== null && !(b.expirationTime > O && pl()); ) {
                  var _l = b.callback;
                  if (typeof _l == "function") {
                    b.callback = null, q = b.priorityLevel;
                    var vl = _l(
                      b.expirationTime <= O
                    );
                    if (O = T.unstable_now(), typeof vl == "function") {
                      b.callback = vl, Hl(O), V = !0;
                      break t;
                    }
                    b === C(fl) && y(fl), Hl(O);
                  } else y(fl);
                  b = C(fl);
                }
                if (b !== null) V = !0;
                else {
                  var Bt = C($);
                  Bt !== null && Ll(
                    Zl,
                    Bt.startTime - O
                  ), V = !1;
                }
              }
              break l;
            } finally {
              b = null, q = K, F = !1;
            }
            V = void 0;
          }
        } finally {
          V ? Ml() : M = !1;
        }
      }
    }
    var Ml;
    if (typeof Tl == "function")
      Ml = function() {
        Tl(ql);
      };
    else if (typeof MessageChannel < "u") {
      var ft = new MessageChannel(), te = ft.port2;
      ft.port1.onmessage = ql, Ml = function() {
        te.postMessage(null);
      };
    } else
      Ml = function() {
        P(ql, 0);
      };
    function Ll(O, V) {
      Y = P(function() {
        O(T.unstable_now());
      }, V);
    }
    T.unstable_IdlePriority = 5, T.unstable_ImmediatePriority = 1, T.unstable_LowPriority = 4, T.unstable_NormalPriority = 3, T.unstable_Profiling = null, T.unstable_UserBlockingPriority = 2, T.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, T.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : W = 0 < O ? Math.floor(1e3 / O) : 5;
    }, T.unstable_getCurrentPriorityLevel = function() {
      return q;
    }, T.unstable_next = function(O) {
      switch (q) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = q;
      }
      var K = q;
      q = V;
      try {
        return O();
      } finally {
        q = K;
      }
    }, T.unstable_requestPaint = function() {
      G = !0;
    }, T.unstable_runWithPriority = function(O, V) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var K = q;
      q = O;
      try {
        return V();
      } finally {
        q = K;
      }
    }, T.unstable_scheduleCallback = function(O, V, K) {
      var _l = T.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? _l + K : _l) : K = _l, O) {
        case 1:
          var vl = -1;
          break;
        case 2:
          vl = 250;
          break;
        case 5:
          vl = 1073741823;
          break;
        case 4:
          vl = 1e4;
          break;
        default:
          vl = 5e3;
      }
      return vl = K + vl, O = {
        id: H++,
        callback: V,
        priorityLevel: O,
        startTime: K,
        expirationTime: vl,
        sortIndex: -1
      }, K > _l ? (O.sortIndex = K, A($, O), C(fl) === null && O === C($) && (Cl ? (U(Y), Y = -1) : Cl = !0, Ll(Zl, K - _l))) : (O.sortIndex = vl, A(fl, O), dl || F || (dl = !0, M || (M = !0, Ml()))), O;
    }, T.unstable_shouldYield = pl, T.unstable_wrapCallback = function(O) {
      var V = q;
      return function() {
        var K = q;
        q = V;
        try {
          return O.apply(this, arguments);
        } finally {
          q = K;
        }
      };
    };
  })(zo)), zo;
}
var t0;
function vh() {
  return t0 || (t0 = 1, No.exports = dh()), No.exports;
}
var po = { exports: {} }, et = {};
var e0;
function yh() {
  if (e0) return et;
  e0 = 1;
  var T = Ao();
  function A(H) {
    var b = "https://react.dev/errors/" + H;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var q = 2; q < arguments.length; q++)
        b += "&args[]=" + encodeURIComponent(arguments[q]);
    }
    return "Minified React error #" + H + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function C() {
  }
  var y = {
    d: {
      f: C,
      r: function() {
        throw Error(A(522));
      },
      D: C,
      C,
      L: C,
      m: C,
      X: C,
      S: C,
      M: C
    },
    p: 0,
    findDOMNode: null
  }, x = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), L = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function tl(H, b, q) {
    var F = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: x,
      key: F == null ? null : F === L ? L : "" + F,
      children: H,
      containerInfo: b,
      implementation: q
    };
  }
  var fl = T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function $(H, b) {
    if (H === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = y, et.browser = function(H) {
    return { $$typeof: p, _reason: H };
  }, et.createPortal = function(H, b) {
    var q = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(A(299));
    return tl(H, b, null, q);
  }, et.flushSync = function(H) {
    var b = fl.T, q = y.p;
    try {
      if (fl.T = null, y.p = 2, H) return H();
    } finally {
      fl.T = b, y.p = q, y.d.f();
    }
  }, et.preconnect = function(H, b) {
    typeof H == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, y.d.C(H, b));
  }, et.prefetchDNS = function(H) {
    typeof H == "string" && y.d.D(H);
  }, et.preinit = function(H, b) {
    if (typeof H == "string" && b && typeof b.as == "string") {
      var q = b.as, F = $(q, b.crossOrigin), dl = typeof b.integrity == "string" ? b.integrity : void 0, Cl = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      q === "style" ? y.d.S(
        H,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: F,
          integrity: dl,
          fetchPriority: Cl
        }
      ) : q === "script" && y.d.X(H, {
        crossOrigin: F,
        integrity: dl,
        fetchPriority: Cl,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, et.preinitModule = function(H, b) {
    if (typeof H == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var q = $(
            b.as,
            b.crossOrigin
          );
          y.d.M(H, {
            crossOrigin: q,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && y.d.M(H);
  }, et.preload = function(H, b) {
    if (typeof H == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var q = b.as, F = $(q, b.crossOrigin);
      y.d.L(H, q, {
        crossOrigin: F,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, et.preloadModule = function(H, b) {
    if (typeof H == "string")
      if (b) {
        var q = $(b.as, b.crossOrigin);
        y.d.m(H, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: q,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else y.d.m(H);
  }, et.requestFormReset = function(H) {
    y.d.r(H);
  }, et.unstable_batchedUpdates = function(H, b) {
    return H(b);
  }, et.useFormState = function(H, b, q) {
    return fl.H.useFormState(H, b, q);
  }, et.useFormStatus = function() {
    return fl.H.useHostTransitionStatus();
  }, et.version = "19.3.0", et;
}
var a0;
function d0() {
  if (a0) return po.exports;
  a0 = 1;
  function T() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (A) {
        console.error(A);
      }
  }
  return T(), po.exports = yh(), po.exports;
}
var u0;
function hh() {
  if (u0) return nn;
  u0 = 1;
  var T = vh(), A = Ao(), C = d0();
  function y(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function p(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function L(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function tl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function fl(l) {
    if (p(l) !== l)
      throw Error(y(188));
  }
  function $(l) {
    var t = l.alternate;
    if (!t) {
      if (t = p(l), t === null) throw Error(y(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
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
          if (n === e) return fl(u), l;
          if (n === a) return fl(u), t;
          n = n.sibling;
        }
        throw Error(y(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var c = !1, i = u.child; i; ) {
          if (i === e) {
            c = !0, e = u, a = n;
            break;
          }
          if (i === a) {
            c = !0, a = u, e = n;
            break;
          }
          i = i.sibling;
        }
        if (!c) {
          for (i = n.child; i; ) {
            if (i === e) {
              c = !0, e = n, a = u;
              break;
            }
            if (i === a) {
              c = !0, a = n, e = u;
              break;
            }
            i = i.sibling;
          }
          if (!c) throw Error(y(189));
        }
      }
      if (e.alternate !== a) throw Error(y(190));
    }
    if (e.tag !== 3) throw Error(y(188));
    return e.stateNode.current === e ? l : t;
  }
  function H(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = H(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function b(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && b(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function q(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function F(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function dl(l) {
    var t = [null, null], e = q(l);
    return e === null || Cl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Cl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Cl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function G(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(y(559));
    }
  }
  var P = null, U = null;
  function Tl(l, t, e) {
    return l === e ? !0 : l === t ? (P = l, !0) : !1;
  }
  function Hl(l, t, e) {
    return l === e ? (U = l, !1) : l === t ? (U !== null && (P = l), !0) : !1;
  }
  function Zl(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function M(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var Y = Object.assign, W = /* @__PURE__ */ Symbol.for("react.element"), zl = /* @__PURE__ */ Symbol.for("react.transitional.element"), pl = /* @__PURE__ */ Symbol.for("react.portal"), ql = /* @__PURE__ */ Symbol.for("react.fragment"), Ml = /* @__PURE__ */ Symbol.for("react.strict_mode"), ft = /* @__PURE__ */ Symbol.for("react.profiler"), te = /* @__PURE__ */ Symbol.for("react.consumer"), Ll = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), V = /* @__PURE__ */ Symbol.for("react.suspense"), K = /* @__PURE__ */ Symbol.for("react.suspense_list"), _l = /* @__PURE__ */ Symbol.for("react.memo"), vl = /* @__PURE__ */ Symbol.for("react.lazy"), Bt = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), s = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), X = Symbol.iterator;
  function Q(l) {
    return l === null || typeof l != "object" ? null : (l = X && l[X] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var il = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ol(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === il ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case ql:
        return "Fragment";
      case ft:
        return "Profiler";
      case Ml:
        return "StrictMode";
      case V:
        return "Suspense";
      case K:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case s:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case pl:
          return "Portal";
        case Ll:
          return l.displayName || "Context";
        case te:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case _l:
          return t = l.displayName || null, t !== null ? t : ol(l.type) || "Memo";
        case vl:
          t = l._payload, l = l._init;
          try {
            return ol(l(t));
          } catch {
          }
      }
    return null;
  }
  var sl = Array.isArray, B = A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, w = C.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, jc = [], ba = -1;
  function Zt(l) {
    return { current: l };
  }
  function $l(l) {
    0 > ba || (l.current = jc[ba], jc[ba] = null, ba--);
  }
  function Ol(l, t) {
    ba++, jc[ba] = l.current, l.current = t;
  }
  var Vt = Zt(null), su = Zt(null), be = Zt(null), cn = Zt(null);
  function fn(l, t) {
    switch (Ol(be, t), Ol(su, l), Ol(Vt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? id(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = id(t), l = fd(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    $l(Vt), Ol(Vt, l);
  }
  function Sa() {
    $l(Vt), $l(su), $l(be);
  }
  function Xc(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, Ol(cn, l)), t = Vt.current;
    var e = fd(t, l.type);
    t !== e && (Ol(su, l), Ol(Vt, e));
  }
  function on(l) {
    su.current === l && ($l(Vt), $l(su)), cn.current === l && ($l(cn), iu._currentValue = ae);
  }
  var Qc, Do;
  function Se(l) {
    if (Qc === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Qc = t && t[1] || "", Do = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Qc + l + Do;
  }
  var xc = !1;
  function Zc(l, t) {
    if (!l || xc) return "";
    xc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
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
                } catch (z) {
                  var m = z;
                }
                Reflect.construct(l, [], _);
              } else {
                try {
                  _.call();
                } catch (z) {
                  m = z;
                }
                _ = !1;
                try {
                  var g = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), _ = !0, new l();
                } finally {
                  _ && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                m = z;
              }
              (_ = l()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (z) {
            if (z && m && typeof z.stack == "string")
              return [z.stack, m.stack];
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
      var n = a.DetermineComponentFrameRoot(), c = n[0], i = n[1];
      if (c && i) {
        var o = c.split(`
`), v = i.split(`
`);
        for (u = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < v.length && !v[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === o.length || u === v.length)
          for (a = o.length - 1, u = v.length - 1; 1 <= a && 0 <= u && o[a] !== v[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (o[a] !== v[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || o[a] !== v[u]) {
                  var E = `
` + o[a].replace(" at new ", " at ");
                  return l.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", l.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      xc = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Se(e) : "";
  }
  function y0(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Se(l.type);
      case 16:
        return Se("Lazy");
      case 13:
        return l.child !== t && t !== null ? Se("Suspense Fallback") : Se("Suspense");
      case 19:
        return Se("SuspenseList");
      case 0:
      case 15:
        return Zc(l.type, !1);
      case 11:
        return Zc(l.type.render, !1);
      case 1:
        return Zc(l.type, !0);
      case 31:
        return Se("Activity");
      case 30:
        return Se("ViewTransition");
      default:
        return "";
    }
  }
  function Co(l) {
    try {
      var t = "", e = null;
      do
        t += y0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Vc = Object.prototype.hasOwnProperty, Lc = T.unstable_scheduleCallback, Kc = T.unstable_cancelCallback, h0 = T.unstable_shouldYield, g0 = T.unstable_requestPaint, yt = T.unstable_now, E0 = T.unstable_getCurrentPriorityLevel, Mo = T.unstable_ImmediatePriority, Uo = T.unstable_UserBlockingPriority, rn = T.unstable_NormalPriority, b0 = T.unstable_LowPriority, Ro = T.unstable_IdlePriority, S0 = T.log, T0 = T.unstable_setDisableYieldValue, mu = null, ht = null;
  function Te(l) {
    if (typeof S0 == "function" && T0(l), ht && typeof ht.setStrictMode == "function")
      try {
        ht.setStrictMode(mu, l);
      } catch {
      }
  }
  var gt = Math.clz32 ? Math.clz32 : z0, _0 = Math.log, N0 = Math.LN2;
  function z0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (_0(l) / N0 | 0) | 0;
  }
  var sn = 256, mn = 262144, dn = 4194304;
  function We(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function vn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? u = We(a) : (c &= i, c !== 0 ? u = We(c) : e || (e = i & ~l, e !== 0 && (u = We(e))))) : (i = a & ~n, i !== 0 ? u = We(i) : c !== 0 ? u = We(c) : e || (e = a & ~l, e !== 0 && (u = We(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function du(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Ho(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - gt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function p0(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function qo() {
    var l = dn;
    return dn <<= 1, (dn & 62914560) === 0 && (dn = 4194304), l;
  }
  function wc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function vu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function O0(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var i = l.entanglements, o = l.expirationTimes, v = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - gt(e), _ = 1 << E;
      i[E] = 0, o[E] = -1;
      var m = v[E];
      if (m !== null)
        for (v[E] = null, E = 0; E < m.length; E++) {
          var g = m[E];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~_;
    }
    a !== 0 && Bo(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function Bo(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - gt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Yo(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - gt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Go(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : Jc(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function Jc(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Fc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function jo() {
    var l = w.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Kd(l.type));
  }
  function Xo(l, t) {
    var e = w.p;
    try {
      return w.p = l, t();
    } finally {
      w.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), Wl = "__reactFiber$" + ue, ot = "__reactProps$" + ue, Ta = "__reactContainer$" + ue, Qo = "__reactEvents$" + ue, A0 = "__reactListeners$" + ue, D0 = "__reactHandles$" + ue, xo = "__reactResources$" + ue, yu = "__reactMarker$" + ue, yn = "__reactLoad$" + ue;
  function hn(l) {
    delete l[Wl], delete l[ot], delete l[A0], delete l[D0];
  }
  function ke(l) {
    var t;
    if (t = l[Wl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Wl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = pd(l); l !== null; ) {
            if (e = l[Wl]) return e;
            l = pd(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function _a(l) {
    if (l = l[Wl] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function hu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(y(33));
  }
  function Na(l) {
    var t = l[xo];
    return t || (t = l[xo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Kl(l) {
    l[yu] = !0;
  }
  function Zo(l) {
    l[yn] = void 0;
  }
  var Vo = /* @__PURE__ */ new Set(), Lo = {};
  function Ie(l, t) {
    za(l, t), za(l + "Capture", t);
  }
  function za(l, t) {
    for (Lo[l] = t, l = 0; l < t.length; l++)
      Vo.add(t[l]);
  }
  var C0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ko = {}, wo = {};
  function M0(l) {
    return Vc.call(wo, l) ? !0 : Vc.call(Ko, l) ? !1 : C0.test(l) ? wo[l] = !0 : (Ko[l] = !0, !1);
  }
  var rl = !1;
  function Jo() {
    var l = rl;
    return rl = !1, l;
  }
  function gn(l, t, e) {
    if (M0(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function En(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ne(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function Et(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Fo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function U0(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(c) {
          e = "" + c, n.call(this, c);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function $c(l) {
    if (!l._valueTracker) {
      var t = Fo(l) ? "checked" : "value";
      l._valueTracker = U0(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function $o(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Fo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var R0 = /[\n"\\]/g;
  function Ot(l) {
    return l.replace(
      R0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Wc(l, t, e, a, u, n, c, i) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Et(t)) : l.value !== "" + Et(t) && (l.value = "" + Et(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? kc(l, Et(l.value)) : kc(l, Et(t)) : e != null ? kc(l, Et(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + Et(i) : l.removeAttribute("name");
  }
  function Wo(l, t, e, a, u, n, c, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        $c(l);
        return;
      }
      e = e != null ? "" + Et(e) : "", t = t != null ? "" + Et(t) : e, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), $c(l);
  }
  function kc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function pa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + Et(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ko(l, t, e) {
    if (t != null && (t = "" + Et(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + Et(e) : "";
  }
  function Io(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(y(92));
        if (sl(a)) {
          if (1 < a.length) throw Error(y(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = Et(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), $c(l);
  }
  function Oa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var H0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Po(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || H0.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function lr(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(y(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", rl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (Po(l, u, a), rl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Po(l, n, t[n]);
  }
  function Ic(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  function bn(l) {
    return B0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Lt() {
  }
  var Pc = null;
  function li(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Aa = null, Da = null;
  function tr(l) {
    var t = _a(l);
    if (t && (l = t.stateNode)) {
      var e = l[ot] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Wc(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + Ot(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[ot] || null;
                if (!u) throw Error(y(90));
                Wc(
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
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && $o(a);
          }
          break l;
        case "textarea":
          ko(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && pa(l, !!e.multiple, t, !1);
      }
    }
  }
  var ti = !1;
  function er(l, t, e) {
    if (ti) return l(t, e);
    ti = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (ti = !1, (Aa !== null || Da !== null) && (bc(), Aa && (t = Aa, l = Da, Da = Aa = null, tr(t), l)))
        for (t = 0; t < l.length; t++) tr(l[t]);
    }
  }
  function gu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[ot] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        y(231, t, typeof e)
      );
    return e;
  }
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ei = !1;
  if (ce)
    try {
      var Eu = {};
      Object.defineProperty(Eu, "passive", {
        get: function() {
          ei = !0;
        }
      }), window.addEventListener("test", Eu, Eu), window.removeEventListener("test", Eu, Eu);
    } catch {
      ei = !1;
    }
  var _e = null, ai = null, Sn = null;
  function ar() {
    if (Sn) return Sn;
    var l, t = ai, e = t.length, a, u = "value" in _e ? _e.value : _e.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return Sn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Tn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function _n() {
    return !0;
  }
  function ur() {
    return !1;
  }
  function ut(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (e = l[i], this[i] = e ? e(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? _n : ur, this.isPropagationStopped = ur, this;
    }
    return Y(t.prototype, {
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
    }), t;
  }
  var Ne = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = ut(Ne), bu = Y({}, Ne, { view: 0, detail: 0 }), Y0 = ut(bu), ui, ni, Su, zn = Y({}, bu, {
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
    getModifierState: ii,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Su && (Su && l.type === "mousemove" ? (ui = l.screenX - Su.screenX, ni = l.screenY - Su.screenY) : ni = ui = 0, Su = l), ui);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ni;
    }
  }), nr = ut(zn), G0 = Y({}, zn, { dataTransfer: 0 }), j0 = ut(G0), X0 = Y({}, bu, { relatedTarget: 0 }), ci = ut(X0), Q0 = Y({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), x0 = ut(Q0), Z0 = Y({}, Ne, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), V0 = ut(Z0), L0 = Y({}, Ne, { data: 0 }), cr = ut(L0), K0 = {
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
  function F0(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = J0[l]) ? !!t[l] : !1;
  }
  function ii() {
    return F0;
  }
  var $0 = Y({}, bu, {
    key: function(l) {
      if (l.key) {
        var t = K0[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? w0[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ii,
    charCode: function(l) {
      return l.type === "keypress" ? Tn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Tn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), W0 = ut($0), k0 = Y({}, zn, {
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
  }), ir = ut(k0), I0 = Y({}, Ne, { submitter: 0 }), P0 = ut(I0), lv = Y({}, bu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ii
  }), tv = ut(lv), ev = Y({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), av = ut(ev), uv = Y({}, zn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), nv = ut(uv), cv = Y({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), iv = ut(cv), fv = [9, 13, 27, 32], fi = ce && "CompositionEvent" in window, Tu = null;
  ce && "documentMode" in document && (Tu = document.documentMode);
  var ov = ce && "TextEvent" in window && !Tu, fr = ce && (!fi || Tu && 8 < Tu && 11 >= Tu), or = " ", rr = !1;
  function sr(l, t) {
    switch (l) {
      case "keyup":
        return fv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function mr(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Ca = !1;
  function rv(l, t) {
    switch (l) {
      case "compositionend":
        return mr(t);
      case "keypress":
        return t.which !== 32 ? null : (rr = !0, or);
      case "textInput":
        return l = t.data, l === or && rr ? null : l;
      default:
        return null;
    }
  }
  function sv(l, t) {
    if (Ca)
      return l === "compositionend" || !fi && sr(l, t) ? (l = ar(), Sn = ai = _e = null, Ca = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return fr && t.locale !== "ko" ? null : t.data;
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
  function dr(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!mv[l.type] : t === "textarea";
  }
  function vr(l, t, e, a) {
    Aa ? Da ? Da.push(a) : Da = [a] : Aa = a, t = pc(t, "onChange"), 0 < t.length && (e = new Nn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var _u = null, Nu = null;
  function dv(l) {
    td(l, 0);
  }
  function pn(l) {
    var t = hu(l);
    if ($o(t)) return l;
  }
  function yr(l, t) {
    if (l === "change") return t;
  }
  var hr = !1;
  if (ce) {
    var oi;
    if (ce) {
      var ri = "oninput" in document;
      if (!ri) {
        var gr = document.createElement("div");
        gr.setAttribute("oninput", "return;"), ri = typeof gr.oninput == "function";
      }
      oi = ri;
    } else oi = !1;
    hr = oi && (!document.documentMode || 9 < document.documentMode);
  }
  function Er() {
    _u && (_u.detachEvent("onpropertychange", br), Nu = _u = null);
  }
  function br(l) {
    if (l.propertyName === "value" && pn(Nu)) {
      var t = [];
      vr(
        t,
        Nu,
        l,
        li(l)
      ), er(dv, t);
    }
  }
  function vv(l, t, e) {
    l === "focusin" ? (Er(), _u = t, Nu = e, _u.attachEvent("onpropertychange", br)) : l === "focusout" && Er();
  }
  function yv(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return pn(Nu);
  }
  function hv(l, t) {
    if (l === "click") return pn(t);
  }
  function gv(l, t) {
    if (l === "input" || l === "change")
      return pn(t);
  }
  function Ev(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : Ev;
  function zu(l, t) {
    if (bt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Vc.call(t, u) || !bt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function si(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function Sr(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Tr(l, t) {
    var e = Sr(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Sr(e);
    }
  }
  function _r(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _r(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Nr(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = si(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = si(l.document);
    }
    return t;
  }
  function mi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var bv = ce && "documentMode" in document && 11 >= document.documentMode, Ma = null, di = null, pu = null, vi = !1;
  function zr(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    vi || Ma == null || Ma !== si(a) || (a = Ma, "selectionStart" in a && mi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), pu && zu(pu, a) || (pu = a, a = pc(di, "onSelect"), 0 < a.length && (t = new Nn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ma)));
  }
  function Pe(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Ua = {
    animationend: Pe("Animation", "AnimationEnd"),
    animationiteration: Pe("Animation", "AnimationIteration"),
    animationstart: Pe("Animation", "AnimationStart"),
    transitionrun: Pe("Transition", "TransitionRun"),
    transitionstart: Pe("Transition", "TransitionStart"),
    transitioncancel: Pe("Transition", "TransitionCancel"),
    transitionend: Pe("Transition", "TransitionEnd")
  }, yi = {}, pr = {};
  ce && (pr = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);
  function la(l) {
    if (yi[l]) return yi[l];
    if (!Ua[l]) return l;
    var t = Ua[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in pr)
        return yi[l] = t[e];
    return l;
  }
  var Or = la("animationend"), Ar = la("animationiteration"), Dr = la("animationstart"), Sv = la("transitionrun"), Tv = la("transitionstart"), _v = la("transitioncancel"), Cr = la("transitionend"), Mr = /* @__PURE__ */ new Map(), hi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hi.push("scrollEnd");
  function Yt(l, t) {
    Mr.set(l, t), Ie(t, [l]);
  }
  var Nv = 0;
  function ie(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Qt.identifierPrefix;
    var e = Nv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Ur(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = ka;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function fe(l, t) {
    return l = Ur(l), t = Ur(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var On = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, At = [], Ra = 0, gi = 0;
  function An() {
    for (var l = Ra, t = gi = Ra = 0; t < l; ) {
      var e = At[t];
      At[t++] = null;
      var a = At[t];
      At[t++] = null;
      var u = At[t];
      At[t++] = null;
      var n = At[t];
      if (At[t++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && Rr(e, u, n);
    }
  }
  function Dn(l, t, e, a) {
    At[Ra++] = l, At[Ra++] = t, At[Ra++] = e, At[Ra++] = a, gi |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ei(l, t, e, a) {
    return Dn(l, t, e, a), Cn(l);
  }
  function ta(l, t) {
    return Dn(l, null, null, t), Cn(l);
  }
  function Rr(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - gt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Cn(l) {
    if (50 < Ju)
      throw Ju = 0, Ec = null, Error(y(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ha = {};
  function zv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rt(l, t, e, a) {
    return new zv(l, t, e, a);
  }
  function bi(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function oe(l, t) {
    var e = l.alternate;
    return e === null ? (e = rt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Hr(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Mn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") bi(a) && (c = 1);
    else if (typeof a == "string")
      c = Iy(
        l,
        e,
        Vt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Bt:
          return l = rt(31, e, t, u), l.elementType = Bt, l.lanes = n, l;
        case ql:
          return ea(e.children, u, n, t);
        case Ml:
          c = 8, u |= 24;
          break;
        case ft:
          return l = rt(12, e, t, u | 2), l.elementType = ft, l.lanes = n, l;
        case V:
          return l = rt(13, e, t, u), l.elementType = V, l.lanes = n, l;
        case K:
          return l = rt(19, e, t, u), l.elementType = K, l.lanes = n, l;
        case ee:
        case s:
          return l = u | 32, l = rt(30, e, t, l), l.elementType = s, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ll:
                c = 10;
                break l;
              case te:
                c = 9;
                break l;
              case O:
                c = 11;
                break l;
              case _l:
                c = 14;
                break l;
              case vl:
                c = 16, a = null;
                break l;
            }
          c = 29, e = Error(
            y(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = rt(c, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ea(l, t, e, a) {
    return l = rt(7, l, a, t), l.lanes = e, l;
  }
  function Si(l, t, e) {
    return l = rt(6, l, null, t), l.lanes = e, l;
  }
  function qr(l) {
    var t = rt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Ti(l, t, e) {
    return t = rt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Br = /* @__PURE__ */ new WeakMap();
  function Dt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Br.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Co(t)
      }, Br.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Co(t)
    };
  }
  var qa = [], Ba = 0, Un = null, Ou = 0, Ct = [], Mt = 0, ze = null, Kt = 1, wt = "";
  function re(l, t) {
    qa[Ba++] = Ou, qa[Ba++] = Un, Un = l, Ou = t;
  }
  function Yr(l, t, e) {
    Ct[Mt++] = Kt, Ct[Mt++] = wt, Ct[Mt++] = ze, ze = l;
    var a = Kt;
    l = wt;
    var u = 32 - gt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - gt(t) + u;
    if (30 < n) {
      var c = u - u % 5;
      n = (a & (1 << c) - 1).toString(32), a >>= c, u -= c, Kt = 1 << 32 - gt(t) + u | e << u | a, wt = n + l;
    } else
      Kt = 1 << n | e << u | a, wt = l;
  }
  function Rn(l) {
    l.return !== null && (re(l, 1), Yr(l, 1, 0));
  }
  function _i(l) {
    for (; l === Un; )
      Un = qa[--Ba], qa[Ba] = null, Ou = qa[--Ba], qa[Ba] = null;
    for (; l === ze; )
      ze = Ct[--Mt], Ct[Mt] = null, wt = Ct[--Mt], Ct[Mt] = null, Kt = Ct[--Mt], Ct[Mt] = null;
  }
  function Gr(l, t) {
    Ct[Mt++] = Kt, Ct[Mt++] = wt, Ct[Mt++] = ze, Kt = t.id, wt = t.overflow, ze = l;
  }
  var wl = null, Al = null, ll = !1, pe = null, Ut = !1, Ni = Error(y(519));
  function Oe(l) {
    var t = Error(
      y(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Au(Dt(t, l)), Ni;
  }
  function jr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Wl] = l, t[ot] = a, e) {
      case "dialog":
        al("cancel", t), al("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        al("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < $u.length; e++)
          al($u[e], t);
        break;
      case "source":
        al("error", t);
        break;
      case "img":
      case "image":
      case "link":
        al("error", t), al("load", t);
        break;
      case "details":
        al("toggle", t);
        break;
      case "input":
        al("invalid", t), Wo(
          t,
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
        al("invalid", t);
        break;
      case "textarea":
        al("invalid", t), Io(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || nd(t.textContent, e) ? (a.popover != null && (al("beforetoggle", t), al("toggle", t)), a.onScroll != null && al("scroll", t), a.onScrollEnd != null && al("scrollend", t), a.onClick != null && (t.onclick = Lt), t = !0) : t = !1, t || Oe(l, !0);
  }
  function Hn(l) {
    for (wl = l.return; wl; )
      switch (wl.tag) {
        case 5:
        case 31:
        case 13:
          Ut = !1;
          return;
        case 27:
        case 3:
          Ut = !0;
          return;
        default:
          wl = wl.return;
      }
  }
  function Ya(l) {
    if (l !== wl) return !1;
    if (!ll) return Hn(l), ll = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || lo(l.type, l.memoizedProps)), e = !e), e && Al && Oe(l), Hn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      Al = zd(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      Al = zd(l);
    } else
      t === 27 ? (t = Al, Ze(l.type) ? (l = oo, oo = null, Al = l) : Al = t) : Al = wl ? Ht(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    Al = wl = null, ll = !1;
  }
  function zi() {
    var l = pe;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), pe = null), l;
  }
  function Au(l) {
    pe === null ? pe = [l] : pe.push(l);
  }
  var pi = Zt(null), ua = null, se = null;
  function Ae(l, t, e) {
    Ol(pi, t._currentValue), t._currentValue = e;
  }
  function me(l) {
    l._currentValue = pi.current, $l(pi);
  }
  function qn(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Oi(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var c = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var i = n;
          n = u;
          for (var o = 0; o < t.length; o++)
            if (i.context === t[o]) {
              n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), qn(
                n.return,
                e,
                l
              ), a || (c = null);
              break l;
            }
          n = i.next;
        }
      } else if (u.tag === 18) {
        if (c = u.return, c === null) throw Error(y(341));
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), qn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), qn(
          u.return,
          e,
          l
        ), c = u.child, c = c !== null ? c.sibling : null) : c = u.child;
      if (c !== null) c.return = u;
      else
        for (c = u; c !== null; ) {
          if (c === l) {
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
  function na(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var c = u.alternate;
        if (c === null) throw Error(y(387));
        if (c = c.memoizedProps, c !== null) {
          var i = u.type;
          bt(u.pendingProps.value, c.value) || (l !== null ? l.push(i) : l = [i]);
        }
      } else if (u === cn.current) {
        if (c = u.alternate, c === null) throw Error(y(387));
        c.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(iu) : l = [iu]);
      }
      u = u.return;
    }
    return l !== null && Oi(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Bn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!bt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ca(l) {
    ua = l, se = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function kl(l) {
    return Xr(ua, l);
  }
  function Yn(l, t) {
    return ua === null && ca(l), Xr(l, t);
  }
  function Xr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, se === null) {
      if (l === null) throw Error(y(308));
      se = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else se = se.next = t;
    return e;
  }
  var pv = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, Ov = T.unstable_scheduleCallback, Av = T.unstable_NormalPriority, jl = {
    $$typeof: Ll,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ai() {
    return {
      controller: new pv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Du(l) {
    l.refCount--, l.refCount === 0 && Ov(Av, function() {
      l.controller.abort();
    });
  }
  function Qr(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Cu = null;
  function Dv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Mu = null, Di = 0, ia = 0, Ga = null;
  function Cv(l, t) {
    if (Mu === null) {
      var e = Mu = [];
      Di = 0, ia = Kf(), Ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Di++, t.then(xr, xr), t;
  }
  function xr() {
    if (--Di === 0 && (Cu = null, Mu !== null)) {
      Ga !== null && (Ga.status = "fulfilled");
      var l = Mu;
      Mu = null, ia = 0, Ga = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function Mv(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Zr = B.S;
  B.S = function(l, t) {
    if (qm = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Cv(l, t), Cu !== null)
      for (var e = tu; e !== null; )
        Qr(e, Cu), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = tu; a !== null; )
        Qr(a, e), a = a.next;
      if (ia !== 0) {
        a = Cu, a === null && (a = Cu = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Zr !== null && Zr(l, t);
  };
  var fa = Zt(null);
  function Ci() {
    var l = fa.current;
    return l !== null ? l : Nl.pooledCache;
  }
  function Gn(l, t) {
    t === null ? Ol(fa, fa.current) : Ol(fa, t.pool);
  }
  function Vr() {
    var l = Ci();
    return l === null ? null : { parent: jl._currentValue, pool: l };
  }
  var ja = Error(y(460)), Mi = Error(y(474)), jn = Error(y(542)), Xn = { then: function() {
  } };
  function Lr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Kr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Lt, Lt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Jr(l), l === void 0 && !("reason" in t) ? Error(y(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Lt, Lt);
        else {
          if (l = Nl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(y(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Jr(l), l;
        }
        throw ra = t, ja;
    }
  }
  function oa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (ra = e, ja) : e;
    }
  }
  var ra = null;
  function wr() {
    if (ra === null) throw Error(y(459));
    var l = ra;
    return ra = null, l;
  }
  function Jr(l) {
    if (l === ja || l === jn)
      throw Error(y(483));
  }
  var Xa = null, Uu = 0;
  function Qn(l) {
    var t = Uu;
    return Uu += 1, Xa === null && (Xa = []), Kr(Xa, l, t);
  }
  function De(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function xn(l, t) {
    throw t.$$typeof === W ? Error(y(525)) : (l = Object.prototype.toString.call(t), Error(
      y(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Fr(l) {
    function t(d, r) {
      if (l) {
        var h = d.deletions;
        h === null ? (d.deletions = [r], d.flags |= 16) : h.push(r);
      }
    }
    function e(d, r) {
      if (!l) return null;
      for (; r !== null; )
        t(d, r), r = r.sibling;
      return null;
    }
    function a(d) {
      for (var r = /* @__PURE__ */ new Map(); d !== null; )
        d.key === null ? r.set(d.index, d) : r.set(d.key, d), d = d.sibling;
      return r;
    }
    function u(d, r) {
      return d = oe(d, r), d.index = 0, d.sibling = null, d;
    }
    function n(d, r, h) {
      return d.index = h, l ? (h = d.alternate, h !== null ? (h = h.index, h < r ? (d.flags |= 2, r) : h) : (d.flags |= 134217730, r)) : (d.flags |= 1048576, r);
    }
    function c(d) {
      return l && d.alternate === null && (d.flags |= 134217730), d;
    }
    function i(d, r, h, S) {
      return r === null || r.tag !== 6 ? (r = Si(h, d.mode, S), r.return = d, r) : (r = u(r, h), r.return = d, r);
    }
    function o(d, r, h, S) {
      var D = h.type;
      return D === ql ? (d = E(
        d,
        r,
        h.props.children,
        S,
        h.key
      ), De(d, h), d) : r !== null && (r.elementType === D || typeof D == "object" && D !== null && D.$$typeof === vl && oa(D) === r.type) ? (r = u(r, h.props), De(r, h), r.return = d, r) : (r = Mn(
        h.type,
        h.key,
        h.props,
        null,
        d.mode,
        S
      ), De(r, h), r.return = d, r);
    }
    function v(d, r, h, S) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== h.containerInfo || r.stateNode.implementation !== h.implementation ? (r = Ti(h, d.mode, S), r.return = d, r) : (r = u(r, h.children || []), r.return = d, r);
    }
    function E(d, r, h, S, D) {
      return r === null || r.tag !== 7 ? (r = ea(
        h,
        d.mode,
        S,
        D
      ), r.return = d, r) : (r = u(r, h), r.return = d, r);
    }
    function _(d, r, h) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Si(
          "" + r,
          d.mode,
          h
        ), r.return = d, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case zl:
            return h = Mn(
              r.type,
              r.key,
              r.props,
              null,
              d.mode,
              h
            ), De(h, r), h.return = d, h;
          case pl:
            return r = Ti(
              r,
              d.mode,
              h
            ), r.return = d, r;
          case vl:
            return r = oa(r), _(d, r, h);
        }
        if (sl(r) || Q(r))
          return r = ea(
            r,
            d.mode,
            h,
            null
          ), r.return = d, r;
        if (typeof r.then == "function")
          return _(d, Qn(r), h);
        if (r.$$typeof === Ll)
          return _(
            d,
            Yn(d, r),
            h
          );
        xn(d, r);
      }
      return null;
    }
    function m(d, r, h, S) {
      var D = r !== null ? r.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return D !== null ? null : i(d, r, "" + h, S);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case zl:
            return h.key === D ? o(d, r, h, S) : null;
          case pl:
            return h.key === D ? v(d, r, h, S) : null;
          case vl:
            return h = oa(h), m(d, r, h, S);
        }
        if (sl(h) || Q(h))
          return D !== null ? null : E(d, r, h, S, null);
        if (typeof h.then == "function")
          return m(
            d,
            r,
            Qn(h),
            S
          );
        if (h.$$typeof === Ll)
          return m(
            d,
            r,
            Yn(d, h),
            S
          );
        xn(d, h);
      }
      return null;
    }
    function g(d, r, h, S, D) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return d = d.get(h) || null, i(r, d, "" + S, D);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case zl:
            return d = d.get(
              S.key === null ? h : S.key
            ) || null, o(r, d, S, D);
          case pl:
            return d = d.get(
              S.key === null ? h : S.key
            ) || null, v(r, d, S, D);
          case vl:
            return S = oa(S), g(
              d,
              r,
              h,
              S,
              D
            );
        }
        if (sl(S) || Q(S))
          return d = d.get(h) || null, E(r, d, S, D, null);
        if (typeof S.then == "function")
          return g(
            d,
            r,
            h,
            Qn(S),
            D
          );
        if (S.$$typeof === Ll)
          return g(
            d,
            r,
            h,
            Yn(r, S),
            D
          );
        xn(r, S);
      }
      return null;
    }
    function z(d, r, h, S) {
      for (var D = null, nl = null, j = r, Z = r = 0, xl = null; j !== null && Z < h.length; Z++) {
        j.index > Z ? (xl = j, j = null) : xl = j.sibling;
        var cl = m(
          d,
          j,
          h[Z],
          S
        );
        if (cl === null) {
          j === null && (j = xl);
          break;
        }
        l && j && cl.alternate === null && t(d, j), r = n(cl, r, Z), nl === null ? D = cl : nl.sibling = cl, nl = cl, j = xl;
      }
      if (Z === h.length)
        return e(d, j), ll && re(d, Z), D;
      if (j === null) {
        for (; Z < h.length; Z++)
          j = _(d, h[Z], S), j !== null && (r = n(
            j,
            r,
            Z
          ), nl === null ? D = j : nl.sibling = j, nl = j);
        return ll && re(d, Z), D;
      }
      for (j = a(j); Z < h.length; Z++)
        xl = g(
          j,
          d,
          Z,
          h[Z],
          S
        ), xl !== null && (l && (cl = xl.alternate, cl !== null && j.delete(cl.key === null ? Z : cl.key)), r = n(
          xl,
          r,
          Z
        ), nl === null ? D = xl : nl.sibling = xl, nl = xl);
      return l && j.forEach(function(Je) {
        return t(d, Je);
      }), ll && re(d, Z), D;
    }
    function R(d, r, h, S) {
      if (h == null) throw Error(y(151));
      for (var D = null, nl = null, j = r, Z = r = 0, xl = null, cl = h.next(); j !== null && !cl.done; Z++, cl = h.next()) {
        j.index > Z ? (xl = j, j = null) : xl = j.sibling;
        var Je = m(d, j, cl.value, S);
        if (Je === null) {
          j === null && (j = xl);
          break;
        }
        l && j && Je.alternate === null && t(d, j), r = n(Je, r, Z), nl === null ? D = Je : nl.sibling = Je, nl = Je, j = xl;
      }
      if (cl.done)
        return e(d, j), ll && re(d, Z), D;
      if (j === null) {
        for (; !cl.done; Z++, cl = h.next())
          cl = _(d, cl.value, S), cl !== null && (r = n(cl, r, Z), nl === null ? D = cl : nl.sibling = cl, nl = cl);
        return ll && re(d, Z), D;
      }
      for (j = a(j); !cl.done; Z++, cl = h.next())
        cl = g(j, d, Z, cl.value, S), cl !== null && (l && (xl = cl.alternate, xl !== null && j.delete(
          xl.key === null ? Z : xl.key
        )), r = n(cl, r, Z), nl === null ? D = cl : nl.sibling = cl, nl = cl);
      return l && j.forEach(function(rh) {
        return t(d, rh);
      }), ll && re(d, Z), D;
    }
    function I(d, r, h, S) {
      if (typeof h == "object" && h !== null && h.type === ql && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case zl:
            l: {
              for (var D = h.key; r !== null; ) {
                if (r.key === D) {
                  if (D = h.type, D === ql) {
                    if (r.tag === 7) {
                      e(
                        d,
                        r.sibling
                      ), S = u(
                        r,
                        h.props.children
                      ), De(S, h), S.return = d, d = S;
                      break l;
                    }
                  } else if (r.elementType === D || typeof D == "object" && D !== null && D.$$typeof === vl && oa(D) === r.type) {
                    e(
                      d,
                      r.sibling
                    ), S = u(r, h.props), De(S, h), S.return = d, d = S;
                    break l;
                  }
                  e(d, r);
                  break;
                } else t(d, r);
                r = r.sibling;
              }
              h.type === ql ? (S = ea(
                h.props.children,
                d.mode,
                S,
                h.key
              ), De(S, h), S.return = d, d = S) : (S = Mn(
                h.type,
                h.key,
                h.props,
                null,
                d.mode,
                S
              ), De(S, h), S.return = d, d = S);
            }
            return c(d);
          case pl:
            l: {
              for (D = h.key; r !== null; ) {
                if (r.key === D)
                  if (r.tag === 4 && r.stateNode.containerInfo === h.containerInfo && r.stateNode.implementation === h.implementation) {
                    e(
                      d,
                      r.sibling
                    ), S = u(r, h.children || []), S.return = d, d = S;
                    break l;
                  } else {
                    e(d, r);
                    break;
                  }
                else t(d, r);
                r = r.sibling;
              }
              S = Ti(h, d.mode, S), S.return = d, d = S;
            }
            return c(d);
          case vl:
            return h = oa(h), I(
              d,
              r,
              h,
              S
            );
        }
        if (sl(h))
          return z(
            d,
            r,
            h,
            S
          );
        if (Q(h)) {
          if (D = Q(h), typeof D != "function") throw Error(y(150));
          return h = D.call(h), R(
            d,
            r,
            h,
            S
          );
        }
        if (typeof h.then == "function")
          return I(
            d,
            r,
            Qn(h),
            S
          );
        if (h.$$typeof === Ll)
          return I(
            d,
            r,
            Yn(d, h),
            S
          );
        xn(d, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, r !== null && r.tag === 6 ? (e(d, r.sibling), S = u(r, h), S.return = d, d = S) : (e(d, r), S = Si(h, d.mode, S), S.return = d, d = S), c(d)) : e(d, r);
    }
    return function(d, r, h, S) {
      try {
        Uu = 0;
        var D = I(
          d,
          r,
          h,
          S
        );
        return Xa = null, D;
      } catch (j) {
        if (j === ja || j === jn) throw j;
        var nl = rt(29, j, null, d.mode);
        return nl.lanes = S, nl.return = d, nl;
      }
    };
  }
  var sa = Fr(!0), $r = Fr(!1), Ce = !1;
  function Ui(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ri(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Me(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function Ue(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ml & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Cn(l), Rr(l, null, e), t;
    }
    return Dn(l, a, t, e), Cn(l);
  }
  function Ru(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Yo(l, e);
    }
  }
  function Hi(l, t) {
    var e = l.updateQueue, a = l.alternate;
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
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var qi = !1;
  function Hu() {
    if (qi) {
      var l = Ga;
      if (l !== null) throw l;
    }
  }
  function qu(l, t, e, a) {
    qi = !1;
    var u = l.updateQueue;
    Ce = !1;
    var n = u.firstBaseUpdate, c = u.lastBaseUpdate, i = u.shared.pending;
    if (i !== null) {
      u.shared.pending = null;
      var o = i, v = o.next;
      o.next = null, c === null ? n = v : c.next = v, c = o;
      var E = l.alternate;
      E !== null && (E = E.updateQueue, i = E.lastBaseUpdate, i !== c && (i === null ? E.firstBaseUpdate = v : i.next = v, E.lastBaseUpdate = o));
    }
    if (n !== null) {
      var _ = u.baseState;
      c = 0, E = v = o = null, i = n;
      do {
        var m = i.lane & -536870913, g = m !== i.lane;
        if (g ? (ul & m) === m : (a & m) === m) {
          m !== 0 && m === ia && (qi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var z = l, R = i;
            m = t;
            var I = e;
            switch (R.tag) {
              case 1:
                if (z = R.payload, typeof z == "function") {
                  _ = z.call(I, _, m);
                  break l;
                }
                _ = z;
                break l;
              case 3:
                z.flags = z.flags & -65537 | 128;
              case 0:
                if (z = R.payload, m = typeof z == "function" ? z.call(I, _, m) : z, m == null) break l;
                _ = Y({}, _, m);
                break l;
              case 2:
                Ce = !0;
            }
          }
          m = i.callback, m !== null && (l.flags |= 64, g && (l.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [m] : g.push(m));
        } else
          g = {
            lane: m,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, E === null ? (v = E = g, o = _) : E = E.next = g, c |= m;
        if (i = i.next, i === null) {
          if (i = u.shared.pending, i === null)
            break;
          g = i, i = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null;
        }
      } while (!0);
      E === null && (o = _), u.baseState = o, u.firstBaseUpdate = v, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), je |= c, l.lanes = c, l.memoizedState = _;
    }
  }
  function Wr(l, t) {
    if (typeof l != "function")
      throw Error(y(191, l));
    l.call(t);
  }
  function kr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        Wr(e[l], t);
  }
  var Re = Zt(null), Zn = Zt(0);
  function Ir(l, t) {
    l = ge, Ol(Zn, l), Ol(Re, t), ge = l | t.baseLanes;
  }
  function Bi() {
    Ol(Zn, ge), Ol(Re, Re.current);
  }
  function Yi() {
    ge = Zn.current, $l(Re), $l(Zn);
  }
  var Il = Zt(null), at = null;
  function He(l) {
    var t = l.alternate;
    Ol(Pl, Pl.current & 1), Ol(Il, l), at === null && (t === null || Re.current !== null || t.memoizedState !== null) && (at = l);
  }
  function Gi(l) {
    Ol(Pl, Pl.current), Ol(Il, l), at === null && (at = l);
  }
  function Pr(l) {
    l.tag === 22 ? (Ol(Pl, Pl.current), Ol(Il, l), at === null && (at = l)) : qe();
  }
  function qe() {
    Ol(Pl, Pl.current), Ol(Il, Il.current);
  }
  function St(l) {
    $l(Il), at === l && (at = null), $l(Pl);
  }
  var Pl = Zt(0);
  function Bu(l, t) {
    Ol(Il, Il.current), Ol(Pl, t);
  }
  function ji(l) {
    $l(Pl), $l(Il), at === l && (at = null);
  }
  function Vn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || io(e) || fo(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var de = 0, k = null, bl = null, Xl = null, Ln = !1, Qa = !1, ma = !1, Kn = 0, Yu = 0, xa = null, Uv = 0;
  function Bl() {
    throw Error(y(321));
  }
  function Xi(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!bt(l[e], t[e])) return !1;
    return !0;
  }
  function Qi(l, t, e, a, u, n) {
    return de = n, k = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, B.H = l === null || l.memoizedState === null ? Ys : Gs, ma = !1, n = e(a, u), ma = !1, Qa && (n = ts(
      t,
      e,
      a,
      u
    )), ls(l), n;
  }
  function ls(l) {
    B.H = In;
    var t = bl !== null && bl.next !== null;
    if (de = 0, Xl = bl = k = null, Ln = !1, Yu = 0, xa = null, t) throw Error(y(300));
    l === null || Ql || (l = l.dependencies, l !== null && Bn(l) && (Ql = !0));
  }
  function ts(l, t, e, a) {
    k = l;
    var u = 0;
    do {
      if (Qa && (xa = null), Yu = 0, Qa = !1, 25 <= u) throw Error(y(301));
      if (u += 1, Xl = bl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      B.H = Xv, n = t(e, a);
    } while (Qa);
    return n;
  }
  function Rv() {
    var l = B.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Gu(t) : t, l = l.useState()[0], (bl !== null ? bl.memoizedState : null) !== l && (k.flags |= 1024), t;
  }
  function xi() {
    var l = Kn !== 0;
    return Kn = 0, l;
  }
  function Zi(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Vi(l) {
    if (Ln) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Ln = !1;
    }
    de = 0, Xl = bl = k = null, Qa = !1, Yu = Kn = 0, xa = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xl === null ? k.memoizedState = Xl = l : Xl = Xl.next = l, Xl;
  }
  function Gl() {
    if (bl === null) {
      var l = k.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = bl.next;
    var t = Xl === null ? k.memoizedState : Xl.next;
    if (t !== null)
      Xl = t, bl = l;
    else {
      if (l === null)
        throw k.alternate === null ? Error(y(467)) : Error(y(310));
      bl = l, l = {
        memoizedState: bl.memoizedState,
        baseState: bl.baseState,
        baseQueue: bl.baseQueue,
        queue: bl.queue,
        next: null
      }, Xl === null ? k.memoizedState = Xl = l : Xl = Xl.next = l;
    }
    return Xl;
  }
  function wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gu(l) {
    var t = Yu;
    return Yu += 1, xa === null && (xa = []), l = Kr(xa, l, t), t = k, (Xl === null ? t.memoizedState : Xl.next) === null && (t = t.alternate, B.H = t === null || t.memoizedState === null ? Ys : Gs), l;
  }
  function Jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Gu(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === Ll) return kl(l);
    }
    throw Error(y(438, String(l)));
  }
  function Li(l) {
    var t = null, e = k.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = k.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = wn(), k.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = $e;
    return t.index++, e;
  }
  function ve(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Fn(l) {
    var t = Gl();
    return Ki(t, bl, l);
  }
  function Ki(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(y(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var c = u.next;
        u.next = n.next, n.next = c;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var i = c = null, o = null, v = t, E = !1;
      do {
        var _ = v.lane & -536870913;
        if (_ !== v.lane ? (ul & _) === _ : (de & _) === _) {
          var m = v.revertLane;
          if (m === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), _ === ia && (E = !0);
          else if ((de & m) === m) {
            v = v.next, m === ia && (E = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, o === null ? (i = o = _, c = n) : o = o.next = _, k.lanes |= m, je |= m;
          _ = v.action, ma && e(n, _), n = v.hasEagerState ? v.eagerState : e(n, _);
        } else
          m = {
            lane: _,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, o === null ? (i = o = m, c = n) : o = o.next = m, k.lanes |= _, je |= _;
        v = v.next;
      } while (v !== null && v !== t);
      if (o === null ? c = n : o.next = i, !bt(n, l.memoizedState) && (Ql = !0, E && (e = Ga, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function wi(l) {
    var t = Gl(), e = t.queue;
    if (e === null) throw Error(y(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var c = u = u.next;
      do
        n = l(n, c.action), c = c.next;
      while (c !== u);
      bt(n, t.memoizedState) || (Ql = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function es(l, t, e) {
    var a = k, u = Gl(), n = ll;
    if (n) {
      if (e === void 0) throw Error(y(407));
      e = e();
    } else e = t();
    var c = !bt(
      (bl || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Ql = !0), u = u.queue, $i(ns.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Xl !== null && (Xl.memoizedState.tag & 1) !== 0, Za(
      l ? 9 : 8,
      { destroy: void 0 },
      us.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, Nl === null) throw Error(y(349));
      n || (de & 127) !== 0 || as(a, t, e);
    }
    return e;
  }
  function as(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = k.updateQueue, t === null ? (t = wn(), k.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function us(l, t, e, a) {
    t.value = e, t.getSnapshot = a, cs(t) && is(l);
  }
  function ns(l, t, e) {
    return e(function() {
      cs(t) && is(l);
    });
  }
  function cs(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !bt(l, e);
    } catch {
      return !0;
    }
  }
  function is(l) {
    var t = ta(l, 2);
    t !== null && vt(t, l, 2);
  }
  function Ji(l) {
    var t = nt();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ma) {
        Te(!0);
        try {
          e();
        } finally {
          Te(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ve,
      lastRenderedState: l
    }, t;
  }
  function fs(l, t, e, a) {
    return l.baseState = e, Ki(
      l,
      bl,
      typeof a == "function" ? a : ve
    );
  }
  function Hv(l, t, e, a, u) {
    if (kn(l)) throw Error(y(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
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
      B.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, os(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function os(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = B.T, c = {};
      c.types = n !== null ? n.types : null, B.T = c;
      try {
        var i = e(u, a), o = B.S;
        o !== null && o(c, i), rs(l, t, i);
      } catch (v) {
        Fi(l, t, v);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), B.T = n;
      }
    } else
      try {
        n = e(u, a), rs(l, t, n);
      } catch (v) {
        Fi(l, t, v);
      }
  }
  function rs(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        ss(l, t, a);
      },
      function(a) {
        return Fi(l, t, a);
      }
    ) : ss(l, t, e);
  }
  function ss(l, t, e) {
    t.status = "fulfilled", t.value = e, ms(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, os(l, e)));
  }
  function Fi(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, ms(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function ms(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function ds(l, t) {
    return t;
  }
  function vs(l, t) {
    if (ll) {
      var e = Nl.formState;
      if (e !== null) {
        l: {
          var a = k;
          if (ll) {
            if (Al) {
              t: {
                for (var u = Al, n = Ut; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ht(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                Al = Ht(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Oe(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = nt(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ds,
      lastRenderedState: t
    }, e.queue = a, e = Hs.bind(
      null,
      k,
      a
    ), a.dispatch = e, a = Ji(!1), n = lf.bind(
      null,
      k,
      !1,
      a.queue
    ), a = nt(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Hv.bind(
      null,
      k,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function ys(l) {
    var t = Gl();
    return hs(t, bl, l);
  }
  function hs(l, t, e) {
    if (t = Ki(
      l,
      t,
      ds
    )[0], l = Fn(ve)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Gu(t);
      } catch (c) {
        throw c === ja ? jn : c;
      }
    else a = t;
    t = Gl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (k.flags |= 2048, Za(
      9,
      { destroy: void 0 },
      qv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function qv(l, t) {
    l.action = t;
  }
  function gs(l) {
    var t = Gl(), e = bl;
    if (e !== null)
      return hs(t, e, l);
    Gl(), t = t.memoizedState, e = Gl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Za(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = k.updateQueue, t === null && (t = wn(), k.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Es() {
    return Gl().memoizedState;
  }
  function $n(l, t, e, a) {
    var u = nt();
    k.flags |= l, u.memoizedState = Za(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function Wn(l, t, e, a) {
    var u = Gl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    bl !== null && a !== null && Xi(a, bl.memoizedState.deps) ? u.memoizedState = Za(t, n, e, a) : (k.flags |= l, u.memoizedState = Za(
      1 | t,
      n,
      e,
      a
    ));
  }
  function bs(l, t) {
    $n(8390656, 8, l, t);
  }
  function $i(l, t) {
    Wn(2048, 8, l, t);
  }
  function Bv(l) {
    k.flags |= 4;
    var t = k.updateQueue;
    if (t === null)
      t = wn(), k.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function Ss(l) {
    var t = Gl().memoizedState;
    return Bv({ ref: t, nextImpl: l }), function() {
      if ((ml & 2) !== 0) throw Error(y(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ts(l, t) {
    return Wn(4, 2, l, t);
  }
  function _s(l, t) {
    return Wn(4, 4, l, t);
  }
  function Ns(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function zs(l, t, e) {
    e = e != null ? e.concat([l]) : null, Wn(4, 4, Ns.bind(null, t, l), e);
  }
  function Wi() {
  }
  function ps(l, t) {
    var e = Gl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Xi(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Os(l, t) {
    var e = Gl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Xi(t, a[1]))
      return a[0];
    if (a = l(), ma) {
      Te(!0);
      try {
        l();
      } finally {
        Te(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function ki(l, t, e) {
    return e === void 0 || (de & 1073741824) !== 0 && (ul & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Ym(), k.lanes |= l, je |= l, e);
  }
  function As(l, t, e, a) {
    return bt(e, t) ? e : Re.current !== null ? (l = ki(l, e, a), bt(l, t) || (Ql = !0), l) : (de & 106) === 0 || (de & 1073741824) !== 0 && (ul & 261930) === 0 ? (Ql = !0, l.memoizedState = e) : (l = Ym(), k.lanes |= l, je |= l, t);
  }
  function Ds(l, t, e, a, u) {
    var n = w.p;
    w.p = n !== 0 && 8 > n ? n : 8;
    var c = B.T, i = {};
    i.types = c !== null ? c.types : null, B.T = i, lf(l, !1, t, e);
    try {
      var o = u(), v = B.S;
      if (v !== null && v(i, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = Mv(
          o,
          a
        );
        ju(
          l,
          t,
          E,
          zt(l)
        );
      } else
        ju(
          l,
          t,
          a,
          zt(l)
        );
    } catch (_) {
      ju(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: _ },
        zt()
      );
    } finally {
      w.p = n, c !== null && i.types !== null && (c.types = i.types), B.T = c;
    }
  }
  function Yv() {
  }
  function Ii(l, t, e, a) {
    if (l.tag !== 5) throw Error(y(476));
    var u = Cs(l).queue;
    Ds(
      l,
      u,
      t,
      ae,
      e === null ? Yv : function() {
        return Ms(l), e(a);
      }
    );
  }
  function Cs(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ae,
      baseState: ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: ae
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ve,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Ms(l) {
    var t = Cs(l);
    t.next === null && (t = l.alternate.memoizedState), ju(
      l,
      t.next.queue,
      {},
      zt()
    );
  }
  function Pi() {
    return kl(iu);
  }
  function Us() {
    return Gl().memoizedState;
  }
  function Rs() {
    return Gl().memoizedState;
  }
  function Gv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = zt();
          l = Me(e);
          var a = Ue(t, l, e);
          a !== null && (vt(a, t, e), Ru(a, t, e)), t = { cache: Ai() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function jv(l, t, e) {
    var a = zt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(l) ? qs(t, e) : (e = Ei(l, t, e, a), e !== null && (vt(e, l, a), Bs(e, t, a)));
  }
  function Hs(l, t, e) {
    var a = zt();
    ju(l, t, e, a);
  }
  function ju(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (kn(l)) qs(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, i = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = i, bt(i, c))
            return Dn(l, t, u, 0), Nl === null && An(), !1;
        } catch {
        }
      if (e = Ei(l, t, u, a), e !== null)
        return vt(e, l, a), Bs(e, t, a), !0;
    }
    return !1;
  }
  function lf(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Kf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kn(l)) {
      if (t) throw Error(y(479));
    } else
      t = Ei(
        l,
        e,
        a,
        2
      ), t !== null && vt(t, l, 2);
  }
  function kn(l) {
    var t = l.alternate;
    return l === k || t !== null && t === k;
  }
  function qs(l, t) {
    Qa = Ln = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Bs(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Yo(l, e);
    }
  }
  var In = {
    readContext: kl,
    use: Jn,
    useCallback: Bl,
    useContext: Bl,
    useEffect: Bl,
    useImperativeHandle: Bl,
    useLayoutEffect: Bl,
    useInsertionEffect: Bl,
    useMemo: Bl,
    useReducer: Bl,
    useRef: Bl,
    useState: Bl,
    useDebugValue: Bl,
    useDeferredValue: Bl,
    useTransition: Bl,
    useSyncExternalStore: Bl,
    useId: Bl,
    useHostTransitionStatus: Bl,
    useFormState: Bl,
    useActionState: Bl,
    useOptimistic: Bl,
    useMemoCache: Bl,
    useCacheRefresh: Bl,
    useEffectEvent: Bl
  }, Ys = {
    readContext: kl,
    use: Jn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: kl,
    useEffect: bs,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, $n(
        4194308,
        4,
        Ns.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return $n(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      $n(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = nt();
      t = t === void 0 ? null : t;
      var a = l();
      if (ma) {
        Te(!0);
        try {
          l();
        } finally {
          Te(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = nt();
      if (e !== void 0) {
        var u = e(t);
        if (ma) {
          Te(!0);
          try {
            e(t);
          } finally {
            Te(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = jv.bind(
        null,
        k,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = nt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = Ji(l);
      var t = l.queue, e = Hs.bind(null, k, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Wi,
    useDeferredValue: function(l, t) {
      var e = nt();
      return ki(e, l, t);
    },
    useTransition: function() {
      var l = Ji(!1);
      return l = Ds.bind(
        null,
        k,
        l.queue,
        !0,
        !1
      ), nt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = k, u = nt();
      if (ll) {
        if (e === void 0)
          throw Error(y(407));
        e = e();
      } else {
        if (e = t(), Nl === null)
          throw Error(y(349));
        (ul & 127) !== 0 || as(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, bs(ns.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Za(
        9,
        { destroy: void 0 },
        us.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = nt(), t = Nl.identifierPrefix;
      if (ll) {
        var e = wt, a = Kt;
        e = (a & ~(1 << 32 - gt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Kn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Uv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Pi,
    useFormState: vs,
    useActionState: vs,
    useOptimistic: function(l) {
      var t = nt();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = lf.bind(
        null,
        k,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Li,
    useCacheRefresh: function() {
      return nt().memoizedState = Gv.bind(
        null,
        k
      );
    },
    useEffectEvent: function(l) {
      var t = nt(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((ml & 2) !== 0)
          throw Error(y(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Gs = {
    readContext: kl,
    use: Jn,
    useCallback: ps,
    useContext: kl,
    useEffect: $i,
    useImperativeHandle: zs,
    useInsertionEffect: Ts,
    useLayoutEffect: _s,
    useMemo: Os,
    useReducer: Fn,
    useRef: Es,
    useState: function() {
      return Fn(ve);
    },
    useDebugValue: Wi,
    useDeferredValue: function(l, t) {
      var e = Gl();
      return As(
        e,
        bl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Fn(ve)[0], t = Gl().memoizedState;
      return [
        typeof l == "boolean" ? l : Gu(l),
        t
      ];
    },
    useSyncExternalStore: es,
    useId: Us,
    useHostTransitionStatus: Pi,
    useFormState: ys,
    useActionState: ys,
    useOptimistic: function(l, t) {
      var e = Gl();
      return fs(e, bl, l, t);
    },
    useMemoCache: Li,
    useCacheRefresh: Rs,
    useEffectEvent: Ss
  }, Xv = {
    readContext: kl,
    use: Jn,
    useCallback: ps,
    useContext: kl,
    useEffect: $i,
    useImperativeHandle: zs,
    useInsertionEffect: Ts,
    useLayoutEffect: _s,
    useMemo: Os,
    useReducer: wi,
    useRef: Es,
    useState: function() {
      return wi(ve);
    },
    useDebugValue: Wi,
    useDeferredValue: function(l, t) {
      var e = Gl();
      return bl === null ? ki(e, l, t) : As(
        e,
        bl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = wi(ve)[0], t = Gl().memoizedState;
      return [
        typeof l == "boolean" ? l : Gu(l),
        t
      ];
    },
    useSyncExternalStore: es,
    useId: Us,
    useHostTransitionStatus: Pi,
    useFormState: gs,
    useActionState: gs,
    useOptimistic: function(l, t) {
      var e = Gl();
      return bl !== null ? fs(e, bl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Li,
    useCacheRefresh: Rs,
    useEffectEvent: Ss
  };
  function tf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : Y({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var ef = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = zt(), u = Me(a);
      u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (vt(t, l, a), Ru(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = zt(), u = Me(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (vt(t, l, a), Ru(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = zt(), a = Me(e);
      a.tag = 2, t != null && (a.callback = t), t = Ue(l, a, e), t !== null && (vt(t, l, e), Ru(t, l, e));
    }
  };
  function js(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !zu(e, a) || !zu(u, n) : !0;
  }
  function Xs(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && ef.enqueueReplaceState(t, t.state, null);
  }
  function da(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = Y({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Qs(l) {
    On(l);
  }
  function xs(l) {
    console.error(l);
  }
  function Zs(l) {
    On(l);
  }
  function Pn(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Vs(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function af(l, t, e) {
    return e = Me(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Pn(l, t);
    }, e;
  }
  function Ls(l) {
    return l = Me(l), l.tag = 3, l;
  }
  function Ks(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Vs(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      Vs(t, e, a), typeof u != "function" && (Xe === null ? Xe = /* @__PURE__ */ new Set([this]) : Xe.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function Qv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && na(
        t,
        e,
        u,
        !0
      ), e = Il.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return at === null ? Sc() : e.alternate === null && Yl === 0 && (Yl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Zf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Xn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Zf(l, a, u)), !1;
        }
        throw Error(y(435, e.tag));
      }
      return Zf(l, a, u), Sc(), !1;
    }
    if (ll)
      return t = Il.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Ni && (l = Error(y(422), { cause: a }), Au(Dt(l, e)))) : (a !== Ni && (t = Error(y(423), {
        cause: a
      }), Au(
        Dt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Dt(a, e), u = af(
        l.stateNode,
        a,
        u
      ), Hi(l, u), Yl !== 4 && (Yl = 2)), !1;
    var n = Error(y(520), { cause: a });
    if (n = Dt(n, e), wu === null ? wu = [n] : wu.push(n), Yl !== 4 && (Yl = 2), t === null) return !0;
    a = Dt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = af(e.stateNode, a, l), Hi(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xe === null || !Xe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Ls(u), Ks(
              u,
              l,
              e,
              a
            ), Hi(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var uf = Error(y(461)), Ql = !1;
  function Vl(l, t, e, a) {
    t.child = l === null ? $r(t, null, e, a) : sa(
      t,
      l.child,
      e,
      a
    );
  }
  function ws(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var i in a)
        i !== "ref" && (c[i] = a[i]);
    } else c = a;
    return ca(t), a = Qi(
      l,
      t,
      e,
      c,
      n,
      u
    ), i = xi(), l !== null && !Ql ? (Zi(l, t, u), ye(l, t, u)) : (ll && i && Rn(t), t.flags |= 1, Vl(l, t, a, u), t.child);
  }
  function Js(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !bi(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, Fs(
        l,
        t,
        n,
        a,
        u
      )) : (l = Mn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !df(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : zu, e(c, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Fs(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (zu(n, a) && l.ref === t.ref)
        if (Ql = !1, t.pendingProps = a = n, df(l, u))
          (l.flags & 131072) !== 0 && (Ql = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return nf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function $s(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return Ws(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Gn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Ir(t, n) : Bi(), Pr(t);
      else
        return a = t.lanes = 536870912, Ws(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Gn(t, n.cachePool), Ir(t, n), qe(), t.memoizedState = null) : (l !== null && Gn(t, null), Bi(), qe());
    return Vl(l, t, u, e), t.child;
  }
  function Xu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Ws(l, t, e, a, u) {
    var n = Ci();
    return n = n === null ? null : { parent: jl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Gn(t, null), Bi(), Pr(t), l !== null && na(l, t, a, !0), t.childLanes = u, null;
  }
  function lc(l, t) {
    return t = tc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function ks(l, t, e) {
    return sa(t, l.child, null, e), l = lc(t, t.pendingProps), l.flags |= 2, St(t), t.memoizedState = null, l;
  }
  function xv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (ll) {
        if (a.mode === "hidden")
          return l = lc(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Xu(null, l);
        if (Gi(t), (l = Al) ? (l = Nd(
          l,
          Ut
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ze !== null ? { id: Kt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = qr(l), e.return = t, t.child = e, wl = t, Al = null)) : l = null, l === null) throw Oe(t);
        return t.lanes = 536870912, null;
      }
      return lc(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Gi(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = ks(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(y(558));
      else if (Ql || na(l, t, e, !1), u = (e & l.childLanes) !== 0, Ql || u) {
        if (Re.current === null) {
          if (a = Nl, a !== null && (c = Go(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, ta(l, c), vt(a, l, c), uf;
          Sc();
        }
        t = ks(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Al = Ht(c.nextSibling), wl = t, ll = !0, pe = null, Ut = !1, l !== null && Gr(t, l), t = lc(t, a), t.flags |= 134221824;
      return t;
    }
    return l = oe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Va(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(y(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function nf(l, t, e, a, u) {
    return ca(t), e = Qi(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = xi(), l !== null && !Ql ? (Zi(l, t, u), ye(l, t, u)) : (ll && a && Rn(t), t.flags |= 1, Vl(l, t, e, u), t.child);
  }
  function Is(l, t, e, a, u, n) {
    return ca(t), t.updateQueue = null, e = ts(
      t,
      a,
      e,
      u
    ), ls(l), a = xi(), l !== null && !Ql ? (Zi(l, t, n), ye(l, t, n)) : (ll && a && Rn(t), t.flags |= 1, Vl(l, t, e, n), t.child);
  }
  function Ps(l, t, e, a, u) {
    if (ca(t), t.stateNode === null) {
      var n = Ha, c = e.contextType;
      typeof c == "object" && c !== null && (n = kl(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = ef, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Ui(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? kl(c) : Ha, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (tf(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && ef.enqueueReplaceState(n, n.state, null), qu(t, a, n, u), Hu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, o = da(e, i);
      n.props = o;
      var v = n.context, E = e.contextType;
      c = Ha, typeof E == "object" && E !== null && (c = kl(E));
      var _ = e.getDerivedStateFromProps;
      E = typeof _ == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || v !== c) && Xs(
        t,
        n,
        a,
        c
      ), Ce = !1;
      var m = t.memoizedState;
      n.state = m, qu(t, a, n, u), Hu(), v = t.memoizedState, i || m !== v || Ce ? (typeof _ == "function" && (tf(
        t,
        e,
        _,
        a
      ), v = t.memoizedState), (o = Ce || js(
        t,
        e,
        o,
        a,
        m,
        v,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = v), n.props = a, n.state = v, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Ri(l, t), c = t.memoizedProps, E = da(e, c), n.props = E, _ = t.pendingProps, m = n.context, v = e.contextType, o = Ha, typeof v == "object" && v !== null && (o = kl(v)), i = e.getDerivedStateFromProps, (v = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== _ || m !== o) && Xs(
        t,
        n,
        a,
        o
      ), Ce = !1, m = t.memoizedState, n.state = m, qu(t, a, n, u), Hu();
      var g = t.memoizedState;
      c !== _ || m !== g || Ce || l !== null && l.dependencies !== null && Bn(l.dependencies) ? (typeof i == "function" && (tf(
        t,
        e,
        i,
        a
      ), g = t.memoizedState), (E = Ce || js(
        t,
        e,
        E,
        a,
        m,
        g,
        o
      ) || l !== null && l.dependencies !== null && Bn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && m === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && m === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = sa(
      t,
      l.child,
      null,
      u
    ), t.child = sa(
      t,
      null,
      e,
      u
    )) : Vl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function lm(l, t, e, a) {
    return aa(), t.flags |= 256, Vl(l, t, e, a), t.child;
  }
  var cf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ff(l) {
    return { baseLanes: l, cachePool: Vr() };
  }
  function of(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Nt), l;
  }
  function tm(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Pl.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (ll) {
        if (u ? He(t) : qe(), (l = Al) ? (l = Nd(
          l,
          Ut
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ze !== null ? { id: Kt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = qr(l), e.return = t, t.child = e, wl = t, Al = null)) : l = null, l === null) throw Oe(t);
        return fo(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (qe(), u = t.mode, n = tc(
        { mode: "hidden", children: n },
        u
      ), a = ea(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = ff(e), a.childLanes = of(
        l,
        c,
        e
      ), t.memoizedState = cf, Xu(null, a)) : (He(t), rf(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (o !== null)
        return Zv(
          l,
          t,
          n,
          c,
          a,
          o,
          i,
          e
        );
    }
    return u ? (qe(), u = a.fallback, n = t.mode, i = l.child, o = i.sibling, a = oe(i, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = i.subtreeFlags & 1206910976, o !== null ? u = oe(o, u) : (u = ea(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Xu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = ff(e) : (n = u.cachePool, n !== null ? (i = jl._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = Vr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = of(
      l,
      c,
      e
    ), t.memoizedState = cf, Xu(l.child, a)) : (He(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function rf(l, t) {
    return t = tc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function tc(l, t) {
    return l = rt(22, l, null, t), l.lanes = 0, l;
  }
  function ec(l, t, e) {
    return sa(t, l.child, null, e), l = rf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Zv(l, t, e, a, u, n, c, i) {
    if (e)
      return t.flags & 256 ? (He(t), t.flags &= -257, ec(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (qe(), t.child = l.child, t.flags |= 128, null) : (qe(), n = u.fallback, c = t.mode, u = tc(
        { mode: "visible", children: u.children },
        c
      ), n = ea(
        n,
        c,
        i,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, sa(t, l.child, null, i), u = t.child, u.memoizedState = ff(i), u.childLanes = of(
        l,
        a,
        i
      ), t.memoizedState = cf, Xu(null, u));
    if (He(t), fo(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(y(419)), u.stack = "", u.digest = a, Au({ value: u, source: null, stack: null })), ec(
        l,
        t,
        i
      );
    }
    if (Ql || na(l, t, i, !1), a = (i & l.childLanes) !== 0, Ql || a) {
      if (Re.current !== null)
        return ec(
          l,
          t,
          i
        );
      if (a = Nl, a !== null && (u = Go(
        a,
        i
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, ta(l, u), vt(a, l, u), uf;
      return io(n) || Sc(), ec(
        l,
        t,
        i
      );
    }
    return io(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, Al = Ht(n.nextSibling), wl = t, ll = !0, pe = null, Ut = !1, l !== null && Gr(t, l), t = rf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function em(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), qn(l.return, t, e);
  }
  function am(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Vn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ac(l, t, e, a, u, n) {
    var c = l.memoizedState;
    c === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = e, c.tailMode = u, c.treeForkCount = n);
  }
  function sf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function mf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Pl.current;
    if (t.flags & 128)
      return Bu(t, c), null;
    var i = (c & 2) !== 0;
    if (i ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, Bu(t, c), u === "backwards" && l !== null ? (sf(l), Vl(l, t, a, e), sf(l)) : Vl(l, t, a, e), a = ll ? Ou : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && em(l, e, t);
        else if (l.tag === 19)
          em(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = am(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, sf(t)), ac(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Vn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ac(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ac(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = am(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ac(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function um(l, t, e) {
    var a = t.pendingProps;
    return Ae(t, t.type, a.value), Vl(l, t, a.children, e), t.child;
  }
  function ye(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), je |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (na(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(y(153));
    if (t.child !== null) {
      for (l = t.child, e = oe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = oe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function df(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Bn(l)));
  }
  function Vv(l, t, e) {
    switch (t.tag) {
      case 3:
        fn(t, t.stateNode.containerInfo), Ae(t, jl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        Xc(t);
        break;
      case 4:
        fn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ae(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Gi(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return He(t), t.flags |= 128, null;
          a = na(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? tm(l, t, e) : (He(t), l = ye(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        He(t);
        break;
      case 19:
        if (t.flags & 128)
          return mf(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (na(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return mf(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Bu(t, Pl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, $s(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Ae(t, jl, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function nm(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ql = !0;
      else {
        if (!df(l, e) && (t.flags & 128) === 0)
          return Ql = !1, Vv(
            l,
            t,
            e
          );
        Ql = (l.flags & 131072) !== 0;
      }
    else
      Ql = !1, ll && (t.flags & 1048576) !== 0 && Yr(t, Ou, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = oa(t.elementType), t.type = l, typeof l == "function")
            bi(l) ? (a = da(l, a), t.tag = 1, t = Ps(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = nf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === O) {
                t.tag = 11, t = ws(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === _l) {
                t.tag = 14, t = Js(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Ll) {
                t.tag = 10, t.type = l, t = um(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = ol(l) || l, Error(y(306, t, ""));
          }
        }
        return t;
      case 0:
        return nf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = da(
          a,
          t.pendingProps
        ), Ps(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (fn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(y(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Ri(l, t), qu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, Ae(t, jl, a), a !== n.cache && Oi(
            t,
            [jl],
            e,
            !0
          ), Hu(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = lm(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = Dt(
                Error(y(424)),
                t
              ), Au(u), t = lm(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Al = Ht(l.firstChild), wl = t, ll = !0, pe = null, Ut = !0, e = $r(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (aa(), a === u) {
              t = ye(
                l,
                t,
                e
              );
              break l;
            }
            Vl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (e = Md(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : ll || (t.stateNode = od(
          t.type,
          t.pendingProps,
          be.current,
          t
        )) : t.memoizedState = Md(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Xc(t), l === null && ll && (a = t.stateNode = Od(
          t.type,
          t.pendingProps,
          be.current
        ), wl = t, Ut = !0, u = Al, Ze(t.type) ? (oo = u, Al = Ht(a.firstChild)) : Al = u), Vl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && ll && ((u = a = Al) && (a = Gy(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, wl = t, Al = Ht(a.firstChild), Ut = !1, u = !0) : u = !1), u || Oe(t)), Xc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, lo(u, n) ? a = null : c !== null && lo(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = Qi(
          l,
          t,
          Rv,
          null,
          null,
          e
        ), iu._currentValue = u), Va(l, t), Vl(l, t, a, e), t.child;
      case 6:
        return l === null && ll && ((l = e = Al) && (e = jy(
          e,
          t.pendingProps,
          Ut
        ), e !== null ? (t.stateNode = e, wl = t, Al = null, l = !0) : l = !1), l || Oe(t)), null;
      case 13:
        return tm(l, t, e);
      case 4:
        return fn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = sa(
          t,
          null,
          a,
          e
        ) : Vl(l, t, a, e), t.child;
      case 11:
        return ws(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Va(l, t), Vl(l, t, a, e), t.child;
      case 8:
        return Vl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Vl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return um(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ca(t), u = kl(u), a = a(u), t.flags |= 1, Vl(l, t, a, e), t.child;
      case 14:
        return Js(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return Fs(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return mf(l, t, e);
      case 31:
        return xv(l, t, e);
      case 22:
        return $s(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ca(t), a = kl(jl), l === null ? (u = Ci(), u === null && (u = Nl, n = Ai(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Ui(t), Ae(t, jl, u)) : ((l.lanes & e) !== 0 && (Ri(l, t), qu(t, null, null, e), Hu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Ae(t, jl, a)) : (a = n.cache, Ae(t, jl, a), a !== u.cache && Oi(
          t,
          [jl],
          e,
          !0
        ))), Vl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : ll && Rn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), Vl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(y(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function vf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? qd(t, a) : qd(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qm()) l.flags |= 8192;
        else
          throw ra = Xn, Mi;
    } else l.flags &= -16777217;
  }
  function cm(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Bd(t))
      if (Qm()) l.flags |= 8192;
      else
        throw ra = Xn, Mi;
  }
  function uc(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? qo() : 536870912, l.lanes |= t, Fa |= t);
  }
  function Qu(l, t) {
    if (!ll)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function Dl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Lv(l, t, e) {
    var a = t.pendingProps;
    switch (_i(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Dl(t), null;
      case 1:
        return Dl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), me(jl), Sa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ya(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, zi())), Dl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (Dl(t), cm(t, n)) : (Dl(t), vf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), Dl(t), cm(t, n)) : (Dl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), Dl(t), vf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (on(t), e = be.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return Dl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Vt.current, Ya(t) ? jr(t) : (l = Od(u, a, e), t.stateNode = l, he(t));
        }
        return Dl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (on(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return Dl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Vt.current, Ya(t))
            jr(t);
          else {
            var c = ku(
              be.current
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
            n[Wl] = t, n[ot] = a;
            l: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                n.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === t) break l;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t)
                  break l;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            t.stateNode = n;
            l: switch (tt(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && he(t);
          }
        }
        return Dl(t), t.subtreeFlags &= -33554433, vf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(y(166));
          if (l = be.current, Ya(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = wl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Wl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || nd(l.nodeValue, e)), l || Oe(t, !0);
          } else
            l = ku(l).createTextNode(
              a
            ), l[Wl] = t, t.stateNode = l;
        }
        return Dl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ya(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(y(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(557));
              l[Wl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Dl(t), l = !1;
          } else
            e = zi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (St(t), t) : (St(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(y(558));
        }
        return Dl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ya(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(y(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(y(317));
              u[Wl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Dl(t), u = !1;
          } else
            u = zi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (St(t), t) : (St(t), null);
        }
        return St(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), uc(t, t.updateQueue), Dl(t), null);
      case 4:
        return Sa(), l === null && $f(t.stateNode.containerInfo), t.flags |= 67108864, Dl(t), null;
      case 10:
        return me(t.type), Dl(t), null;
      case 19:
        if (ji(t), a = t.memoizedState, a === null) return Dl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Qu(a, !1);
          else {
            if (Yl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Vn(l), n !== null) {
                  for (t.flags |= 128, Qu(a, !1), l = n.updateQueue, t.updateQueue = l, uc(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Hr(e, l), e = e.sibling;
                  return Bu(
                    t,
                    Pl.current & 1 | 2
                  ), ll && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && yt() > hc && (t.flags |= 128, u = !0, Qu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Vn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, uc(t, l), Qu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !ll)
                return Dl(t), null;
            } else
              2 * yt() - a.renderingStartTime > hc && e !== 536870912 && (t.flags |= 128, u = !0, Qu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = yt(), l.sibling = null, n = Pl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || ll ? Bu(t, n) : (e = n, Ol(Il, t), Ol(Pl, e), at === null && (at = t)), ll && re(t, a.treeForkCount), l;
        }
        return Dl(t), null;
      case 22:
      case 23:
        return St(t), Yi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Dl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Dl(t), e = t.updateQueue, e !== null && uc(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && $l(fa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), me(jl), Dl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Dl(t), null;
    }
    throw Error(y(156, t.tag));
  }
  function Kv(l, t) {
    switch (_i(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return me(jl), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return on(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (St(t), t.alternate === null)
            throw Error(y(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (St(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(y(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return ji(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return me(t.type), null;
      case 22:
      case 23:
        return St(t), Yi(), l !== null && $l(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return me(jl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function im(l, t) {
    switch (_i(t), t.tag) {
      case 3:
        me(jl), Sa();
        break;
      case 26:
      case 27:
      case 5:
        on(t);
        break;
      case 4:
        Sa();
        break;
      case 31:
        t.memoizedState !== null && St(t);
        break;
      case 13:
        St(t);
        break;
      case 19:
        ji(t);
        break;
      case 10:
        me(t.type);
        break;
      case 22:
      case 23:
        St(t), Yi(), l !== null && $l(fa);
        break;
      case 24:
        me(jl);
    }
  }
  function xu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, c = e.inst;
            a = n(), c.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (i) {
      gl(t, t.return, i);
    }
  }
  function Be(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var c = a.inst, i = c.destroy;
            if (i !== void 0) {
              c.destroy = void 0, u = t;
              var o = e, v = i;
              try {
                v();
              } catch (E) {
                gl(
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
      gl(t, t.return, E);
    }
  }
  function fm(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        kr(t, e);
      } catch (a) {
        gl(l, l.return, a);
      }
    }
  }
  function om(l, t, e) {
    e.props = da(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      gl(l, t, a);
    }
  }
  function Jt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = ie(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = hd(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new pt(l);
              b(
                l.child,
                !1,
                By,
                c,
                void 0,
                void 0
              ), l.stateNode = c;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (i) {
      gl(l, t, i);
    }
  }
  function lt(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          gl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          gl(l, t, u);
        }
      else e.current = null;
  }
  function nc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        _d(
          l.stateNode,
          t[e]
        );
  }
  function rm(l) {
    for (var t = l.return; t !== null && (hf(t) && _d(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function Zu(l) {
    for (var t = l.return; t !== null && (hf(t) && Yy(l.stateNode, t.stateNode), !yf(t)); )
      t = t.return;
  }
  function yf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function hf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function gf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      gl(l, l.return, u);
    }
  }
  function Ef(l, t, e) {
    try {
      var a = l.stateNode;
      gy(a, l.type, e, t), a[ot] = t;
    } catch (u) {
      gl(l, l.return, u);
    }
  }
  function sm(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Ze(l.type) || l.tag === 4;
  }
  function bf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || sm(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Ze(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Sf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Lt)), nc(l, a), rl = !0;
    else if (u !== 4 && (u === 27 && (nc(l, a), a = null, Ze(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (Sf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        Sf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function cc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), nc(l, a), rl = !0;
    else if (u !== 4 && (u === 27 && (nc(l, a), a = null, Ze(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (cc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        cc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function mm(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      tt(t, a, e), t[Wl] = l, t[ot] = e;
    } catch (n) {
      gl(l, l.return, n);
    }
  }
  var ic = !1, Tt = null;
  function dm(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ic = !0);
  }
  var Ft = null;
  function vm() {
    var l = Ft;
    return Ft = null, l;
  }
  var st = 0;
  function La(l, t, e, a, u) {
    return st = 0, ym(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function ym(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var i = ao(c);
          a.push(i), i.view && (n = !0);
        } else
          n || ao(c).view && (n = !0);
        ic = !0, vd(
          c,
          st === 0 ? t : t + "_" + st,
          e
        ), st++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || ym(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function $t(l, t) {
    for (; l !== null; )
      l.tag === 5 ? yd(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || $t(
        l.child,
        t
      )), l = l.sibling;
  }
  function fc(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (fc(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(y(544));
          var e = t.name;
          t = fe(t.default, t.share), t !== "none" && (La(
            l,
            e,
            t,
            null,
            !1
          ) || $t(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function Tf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ie(a, e), n = fe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? La(l, u, n, null, !1) ? (fc(l), e.paired || t || Ia(l, a.onEnter)) : $t(l.child, !1) : fc(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Tf(l, t), l = l.sibling;
    else fc(l);
  }
  function _f(l) {
    if (Tt !== null && Tt.size !== 0) {
      var t = Tt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = fe(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (La(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, Ia(l, e.onShare)) : $t(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            _f(l);
          }
          l = l.sibling;
        }
    }
  }
  function Nf(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ie(t, l.stateNode), a = Tt !== null ? Tt.get(e) : void 0, u = fe(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (La(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, Tt.delete(e), Ia(l, t.onShare)) : Ia(l, t.onExit) : $t(l.child, !1)), Tt !== null && _f(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Nf(l), l = l.sibling;
    else
      Tt !== null && _f(l);
  }
  function hm(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ie(t, l.stateNode);
        t = fe(t.default, t.update), l.flags &= -5, t !== "none" && La(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && hm(l);
      l = l.sibling;
    }
  }
  function zf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, $t(l.child, !1));
          }
          zf(l);
        }
        l = l.sibling;
      }
  }
  function oc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, $t(l.child, !1), zf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        oc(l), l = l.sibling;
    else zf(l);
  }
  function gm(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? $t(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && gm(l), l = l.sibling;
  }
  function pf(l, t, e, a, u, n, c) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && st < n.length) {
          var v = n[st], E = ao(o);
          (v.view || E.view) && (i = !0);
          var _;
          if (_ = (l.flags & 4) === 0)
            if (E.clip) _ = !0;
            else {
              _ = v.rect;
              var m = E.rect;
              _ = _.y !== m.y || _.x !== m.x || _.height !== m.height || _.width !== m.width;
            }
          _ && (l.flags |= 4), E.abs ? E = !v.abs : (v = v.rect, E = E.rect, E = v.height !== E.height || v.width !== E.width), E && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && vd(
          o,
          st === 0 ? e : e + "_" + st,
          u
        ), i && (l.flags & 4) !== 0 || (Ft === null && (Ft = []), Ft.push(
          o,
          st === 0 ? a : a + "_" + st,
          t.memoizedProps
        )), st++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : pf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        c
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Em(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ie(e, a), n = fe(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        st = 0, u = pf(
          a,
          i,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && Ia(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Em(l);
      l = l.sibling;
    }
  }
  var Jl = !1, yl = !1, Wt = !1, Of = !1, bm = typeof WeakSet == "function" ? WeakSet : Set, Fl = null, kt = !1, Vu = !1, rc = !1, Af = !1;
  function wv(l, t, e) {
    if (l = l.containerInfo, If = fu, l = Nr(l), mi(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, c = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break l;
            }
            var i = 0, o = -1, v = -1, E = 0, _ = 0, m = l, g = null;
            t: for (; ; ) {
              for (var z; m !== a || n !== 0 && m.nodeType !== 3 || (o = i + n), m !== c || u !== 0 && m.nodeType !== 3 || (v = i + u), m.nodeType === 3 && (i += m.nodeValue.length), (z = m.firstChild) !== null; )
                g = m, m = z;
              for (; ; ) {
                if (m === l) break t;
                if (g === a && ++E === n && (o = i), g === c && ++_ === u && (v = i), (z = m.nextSibling) !== null) break;
                m = g, g = m.parentNode;
              }
              m = z;
            }
            a = o === -1 || v === -1 ? null : { start: o, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Pf = { focusedElem: l, selectionRange: a }, fu = !1, e = (e & 335544064) === e, Fl = t, t = e ? 9270 : 1024; Fl !== null; ) {
      if (l = Fl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Nf(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && dm(l), sc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Nf(a), sc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && dm(l), sc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Fl = a) : (e && hm(l), sc(e));
      }
    }
    Tt = null;
  }
  function sc(l) {
    for (; Fl !== null; ) {
      var t = Fl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var c = da(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                c,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (i) {
              gl(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              co(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  co(a);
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
          e && a !== null && (e = ie(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = fe(u.default, u.update), u !== "none" && La(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(y(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Fl = a;
        break;
      }
      Fl = t.return;
    }
  }
  function Sm(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        It(l, e), a & 4 && xu(5, e);
        break;
      case 1:
        if (It(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              gl(e, e.return, c);
            }
          else {
            var u = da(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              gl(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && fm(e), a & 512 && Jt(e, e.return);
        break;
      case 3:
        if (It(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            kr(l, t);
          } catch (c) {
            gl(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && mm(e);
      case 26:
      case 5:
        It(l, e), t === null && a & 4 && gf(e), a & 512 && Jt(e, e.return);
        break;
      case 12:
        It(l, e);
        break;
      case 31:
        It(l, e), a & 4 && zm(l, e);
        break;
      case 13:
        It(l, e), a & 4 && pm(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = uy.bind(
          null,
          e
        ), Xy(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Jl, !a) {
          var n = t !== null && t.memoizedState !== null || yl;
          t = Jl, u = yl, Jl = a, (yl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Xt(
            l,
            e,
            a
          )) : It(l, e), Jl = t, yl = u;
        }
        break;
      case 30:
        It(l, e), a & 512 && Jt(e, e.return);
        break;
      case 7:
        a & 512 && Jt(e, e.return);
      default:
        It(l, e);
    }
  }
  function Df(l, t) {
    for (l = l.child; l !== null; )
      Tm(l, t), l = l.sibling;
  }
  function Tm(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, c = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (o) {
          gl(l, l.return, o);
        }
        Cf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, rl = !0;
        } catch (o) {
          gl(l, l.return, o);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? dd(i, !0) : dd(l.stateNode, !1);
        } catch (o) {
          gl(l, l.return, o);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Df(l, t);
        break;
      default:
        Df(l, t);
    }
  }
  function Cf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Tm(e, a);
              break l;
            case 22:
              e.memoizedState === null && Cf(e, a);
              break l;
            default:
              Cf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function _m(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, _m(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && hn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Ul = null, mt = !1;
  function Gt(l, t, e) {
    for (e = e.child; e !== null; )
      Nm(l, t, e), e = e.sibling;
  }
  function Nm(l, t, e) {
    if (ht && typeof ht.onCommitFiberUnmount == "function")
      try {
        ht.onCommitFiberUnmount(mu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        yl || lt(e, t), Gt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !yl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        yl || lt(e, t), Zu(e);
        var a = Ul, u = mt;
        Ze(e.type) && (Ul = e.stateNode, mt = !1), Gt(
          l,
          t,
          e
        ), Ad(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Ul = a, mt = u;
        break;
      case 5:
        yl || lt(e, t), Zu(e);
      case 6:
        if (e.tag === 6 && Zu(e), a = Ul, u = mt, Ul = null, Gt(
          l,
          t,
          e
        ), Ul = a, mt = u, Ul !== null)
          if (mt)
            try {
              (Ul.nodeType === 9 ? Ul.body : Ul.nodeName === "HTML" ? Ul.ownerDocument.body : Ul).removeChild(e.stateNode), rl = !0;
            } catch (n) {
              gl(
                e,
                t,
                n
              );
            }
          else
            try {
              Ul.removeChild(e.stateNode), rl = !0;
            } catch (n) {
              gl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Ul !== null && (mt ? (l = Ul, md(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), ou(l)) : md(Ul, e.stateNode));
        break;
      case 4:
        a = Ul, u = mt, Ul = e.stateNode.containerInfo, mt = !0, Gt(
          l,
          t,
          e
        ), Ul = a, mt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), yl || Be(4, e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 1:
        yl || (lt(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && om(
          e,
          t,
          a
        )), Gt(
          l,
          t,
          e
        );
        break;
      case 21:
        Gt(
          l,
          t,
          e
        );
        break;
      case 22:
        yl = (a = yl) || e.memoizedState !== null, Gt(
          l,
          t,
          e
        ), yl = a;
        break;
      case 30:
        lt(e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 7:
        yl || lt(e, t), Gt(
          l,
          t,
          e
        );
        break;
      default:
        Gt(
          l,
          t,
          e
        );
    }
  }
  function zm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ou(l);
      } catch (e) {
        gl(t, t.return, e);
      }
    }
  }
  function pm(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ou(l);
      } catch (e) {
        gl(t, t.return, e);
      }
  }
  function Jv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new bm()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new bm()), t;
      default:
        throw Error(y(435, l.tag));
    }
  }
  function mc(l, t) {
    var e = Jv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = ny.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function ct(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], c = l, i = t, o = i;
        l: for (; o !== null; ) {
          switch (o.tag) {
            case 27:
              if (Ze(o.type)) {
                Ul = o.stateNode, mt = !1;
                break l;
              }
              break;
            case 5:
              Ul = o.stateNode, mt = !1;
              break l;
            case 3:
            case 4:
              Ul = o.stateNode.containerInfo, mt = !0;
              break l;
          }
          o = o.return;
        }
        if (Ul === null) throw Error(y(160));
        Nm(c, i, n), Ul = null, mt = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Om(t, l, e), t = t.sibling;
  }
  var jt = null;
  function Om(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var c = a[n];
            c.ref.impl = c.nextImpl;
          }
        ct(t, l, e), it(l), u & 4 && (Be(3, l, l.return), xu(3, l), Be(5, l, l.return));
        break;
      case 1:
        ct(t, l, e), it(l), u & 512 && (yl || a === null || lt(a, a.return)), u & 64 && Jl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = jt, ct(t, l, e), it(l), u & 512 && (yl || a === null || lt(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Jl)
                  l.stateNode = od(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[yu] || a[Wl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), tt(a, t, e), a[Wl] = l, Kl(a), t = a;
                        break l;
                      case "link":
                        if (n = Hd(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), tt(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Hd(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (c = 0; c < n.length; c++)
                            if (a = n[c], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(c, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), tt(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(y(468, t));
                    }
                    a[Wl] = l, Kl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Jl || vo(n, l.type, l.stateNode);
            else
              l.stateNode = Rd(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || yl || t.parentNode.removeChild(t)) : u.count--, e === null ? Jl || vo(n, l.type, l.stateNode) : Rd(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && Ef(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ct(t, l, e), it(l), u & 512 && (yl || a === null || lt(a, a.return)), a !== null && u & 4 && Ef(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, ct(t, l, e), Wt = n, it(l), u & 512 && (yl || a === null || lt(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Oa(t, ""), rl = !0;
          } catch (E) {
            gl(l, l.return, E);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, Ef(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Of = !0);
        break;
      case 6:
        if (ct(t, l, e), it(l), u & 4) {
          if (l.stateNode === null)
            throw Error(y(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, rl = !0;
          } catch (E) {
            gl(l, l.return, E);
          }
        }
        break;
      case 3:
        if (rl = !1, Ac = null, n = jt, jt = Iu(t.containerInfo), ct(t, l, e), jt = n, it(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ou(t.containerInfo);
          } catch (E) {
            gl(l, l.return, E);
          }
        Of && (Of = !1, Am(l)), rl = !1;
        break;
      case 4:
        u = Wt, Wt = Jl, a = Jo(), n = jt, jt = Iu(
          l.stateNode.containerInfo
        ), ct(t, l, e), it(l), jt = n, rl && Vu && (rc = !0), rl = a, Wt = u;
        break;
      case 12:
        ct(t, l, e), it(l);
        break;
      case 31:
        ct(t, l, e), it(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mc(l, t)));
        break;
      case 13:
        ct(t, l, e), it(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yc = yt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var i = Jl, o = yl, v = Wt;
        Jl = i || n, Wt = v || n, yl = o || c, ct(t, l, e), yl = o, Wt = v, Jl = i, it(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || Jl || yl || (t = c || yl, e = Jl, a = yl, Jl = n || Jl, yl = t, Ye(l, 2), Jl = e, yl = a), !n && Wt || Df(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, mc(l, e))));
        break;
      case 19:
        ct(t, l, e), it(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mc(l, t)));
        break;
      case 30:
        u & 512 && (yl || a === null || lt(a, a.return)), u = Jo(), n = Vu, c = (e & 335544064) === e, i = l.memoizedProps, Vu = c && fe(
          i.default,
          i.update
        ) !== "none", ct(t, l, e), it(l), c && a !== null && rl && (l.flags |= 4), Vu = n, rl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (yl || a === null || lt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ct(t, l, e), it(l);
    }
  }
  function it(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (sm(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (hf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (yf(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(y(160));
        switch (e.tag) {
          case 27:
            var i = e.stateNode, o = bf(l);
            cc(
              l,
              o,
              i,
              c
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (Oa(v, ""), e.flags &= -33);
            var E = bf(l);
            cc(
              l,
              E,
              v,
              c
            );
            break;
          case 3:
          case 4:
            var _ = e.stateNode.containerInfo, m = bf(l);
            Sf(
              l,
              m,
              _,
              c
            );
            break;
          default:
            throw Error(y(161));
        }
      } catch (g) {
        gl(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Am(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Am(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fu = !0, t.reset(), fu = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dm(t, l), t = t.sibling;
    else Em(t);
  }
  function Dm(l, t) {
    var e = l.alternate;
    if (e === null) Tf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Af = kt = !1, vm(), Ka(t, l), !kt && !rc) {
            if (l = Ft, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                yd(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Af = !0;
          }
          Ft = null;
          break;
        case 5:
          Ka(t, l);
          break;
        case 4:
          a = kt, kt = !1, Ka(t, l), kt && (rc = !0), kt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Tf(l, !1) : Ka(t, l));
          break;
        case 30:
          a = kt, u = vm(), kt = !1, Ka(t, l), kt && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = ie(n, c), c = ie(e.memoizedProps, c);
          var i = fe(n.default, n.update);
          i === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, st = 0, t = pf(
            l,
            e,
            t,
            c,
            i,
            n,
            !0
          ), st !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ia(
            l,
            l.memoizedProps.onUpdate
          ), Ft = u) : u !== null && (u.push.apply(u, Ft), Ft = u), kt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ka(t, l);
      }
  }
  function It(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Sm(l, t.alternate, t), t = t.sibling;
  }
  function Ye(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Be(4, e, e.return), Ye(
            e,
            a
          );
          break;
        case 1:
          lt(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && om(
            e,
            e.return,
            u
          ), Ye(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Ad(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          lt(e, e.return), e.tag !== 5 && e.tag !== 27 || Zu(e), Ye(
            e,
            a
          );
          break;
        case 6:
          Zu(e);
          break;
        case 26:
          lt(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || yl || u.parentNode.removeChild(u), Ye(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Ye(
            e,
            a
          );
          break;
        case 30:
          lt(e, e.return), Ye(
            e,
            a
          );
          break;
        case 7:
          lt(e, e.return);
        default:
          Ye(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function Xt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, c = n.flags, i = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Xt(
            u,
            n,
            e
          ), xu(4, n);
          break;
        case 1:
          if (Xt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (E) {
              gl(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  Wr(v[u], o);
            } catch (E) {
              gl(a, a.return, E);
            }
          }
          i && c & 64 && fm(n), Jt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && mm(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || rm(n), Xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && gf(n), Jt(n, n.return);
          break;
        case 6:
          rm(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || Jl || vo(
            Iu(o.ownerDocument),
            n.type,
            o
          ), Xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && gf(n), Jt(n, n.return);
          break;
        case 12:
          Xt(
            u,
            n,
            e
          );
          break;
        case 31:
          Xt(
            u,
            n,
            e
          ), i && c & 4 && zm(u, n);
          break;
        case 13:
          Xt(
            u,
            n,
            e
          ), i && c & 4 && pm(u, n);
          break;
        case 22:
          n.memoizedState === null && Xt(
            u,
            n,
            e
          ), Jt(n, n.return);
          break;
        case 30:
          Xt(
            u,
            n,
            e
          ), Jt(n, n.return);
          break;
        case 7:
          Jt(n, n.return);
        default:
          Xt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Mf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Du(e));
  }
  function Uf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Du(l));
  }
  function Rt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Cm(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && gm(t);
  }
  function Cm(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && oc(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && xu(9, t);
        break;
      case 1:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Rt(
          l,
          t,
          e,
          a
        ), u && Af && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Du(n)));
        break;
      case 12:
        if (n & 2048) {
          Rt(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var c = t.memoizedProps, i = c.id, o = c.onPostCommit;
            typeof o == "function" && o(
              i,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (v) {
            gl(t, t.return, v);
          }
        } else
          Rt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Rt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, i = t.alternate, t.memoizedState !== null ? (u && i !== null && i.memoizedState === null && oc(i), c._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : Lu(
          l,
          t
        )) : (u && i !== null && i.memoizedState !== null && oc(t), c._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : (c._visibility |= 2, wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Mf(i, t);
        break;
      case 24:
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && Uf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && ($t(n.child, !0), $t(t.child, !0))), Rt(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Rt(
          l,
          t,
          e,
          a
        );
    }
  }
  function wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, c = t, i = e, o = a, v = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            n,
            c,
            i,
            o,
            u
          ), xu(8, c);
          break;
        case 23:
          break;
        case 22:
          var E = c.stateNode;
          c.memoizedState !== null ? E._visibility & 2 ? wa(
            n,
            c,
            i,
            o,
            u
          ) : Lu(
            n,
            c
          ) : (E._visibility |= 2, wa(
            n,
            c,
            i,
            o,
            u
          )), u && v & 2048 && Mf(
            c.alternate,
            c
          );
          break;
        case 24:
          wa(
            n,
            c,
            i,
            o,
            u
          ), u && v & 2048 && Uf(c.alternate, c);
          break;
        default:
          wa(
            n,
            c,
            i,
            o,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Lu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Lu(e, a), u & 2048 && Mf(
              a.alternate,
              a
            );
            break;
          case 24:
            Lu(e, a), u & 2048 && Uf(a.alternate, a);
            break;
          default:
            Lu(e, a);
        }
        t = t.sibling;
      }
  }
  var va = 8192;
  function ya(l, t, e) {
    if (l.subtreeFlags & va)
      for (l = l.child; l !== null; )
        Mm(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Mm(l, t, e) {
    switch (l.tag) {
      case 26:
        ya(
          l,
          t,
          e
        ), l.flags & va && (l.memoizedState !== null ? Py(
          e,
          jt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Gd(e, l)));
        break;
      case 5:
        ya(
          l,
          t,
          e
        ), l.flags & va && (l = l.stateNode, (t & 335544128) === t && Gd(e, l));
        break;
      case 3:
      case 4:
        var a = jt;
        jt = Iu(l.stateNode.containerInfo), ya(
          l,
          t,
          e
        ), jt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = va, va = 16777216, ya(
          l,
          t,
          e
        ), va = a) : ya(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & va) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, Tt === null && (Tt = /* @__PURE__ */ new Map()), Tt.set(a, u);
        }
        ya(
          l,
          t,
          e
        );
        break;
      default:
        ya(
          l,
          t,
          e
        );
    }
  }
  function Um(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Ku(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Fl = a, Hm(
            a,
            l
          );
        }
      Um(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Rm(l), l = l.sibling;
  }
  function Rm(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ku(l), l.flags & 2048 && Be(9, l, l.return);
        break;
      case 3:
        Ku(l);
        break;
      case 12:
        Ku(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, dc(l)) : Ku(l);
        break;
      default:
        Ku(l);
    }
  }
  function dc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Fl = a, Hm(
            a,
            l
          );
        }
      Um(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), dc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, dc(t));
          break;
        default:
          dc(t);
      }
      l = l.sibling;
    }
  }
  function Hm(l, t) {
    for (; Fl !== null; ) {
      var e = Fl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, e, t);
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
      if (a = e.child, a !== null) a.return = e, Fl = a;
      else
        l: for (e = l; Fl !== null; ) {
          a = Fl;
          var u = a.sibling, n = a.return;
          if (_m(a), a === e) {
            Fl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Fl = u;
            break l;
          }
          Fl = n;
        }
    }
  }
  var Fv = {
    getCacheForType: function(l) {
      var t = kl(jl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return kl(jl).controller.signal;
    }
  }, $v = typeof WeakMap == "function" ? WeakMap : Map, ml = 0, Nl = null, el = null, ul = 0, hl = 0, _t = null, Ge = !1, Ja = !1, Rf = !1, ge = 0, Yl = 0, je = 0, ha = 0, vc = 0, Nt = 0, Fa = 0, wu = null, dt = null, Hf = !1, yc = 0, qm = 0, hc = 1 / 0, gc = null, Xe = null, Rl = 0, Qt = null, ga = null, Pt = 0, qf = 0, Bf = null, Bm = null, $a = null, Wa = null, ka = null, Ju = 0, Ec = null;
  function zt() {
    return (ml & 2) !== 0 && ul !== 0 ? ul & -ul : B.T !== null ? Kf() : jo();
  }
  function Ym() {
    if (Nt === 0)
      if ((ul & 536870912) === 0 || ll) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), Nt = l;
      } else Nt = 536870912;
    return l = Il.current, l !== null && (l.flags |= 32), Nt;
  }
  function Ia(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = hd(
        ie(l.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function vt(l, t, e) {
    (l === Nl && (hl === 2 || hl === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Qe(
      l,
      ul,
      Nt,
      !1
    )), vu(l, e), ((ml & 2) === 0 || l !== Nl) && (l === Nl && ((ml & 2) === 0 && (ha |= e), Yl === 4 && Qe(
      l,
      ul,
      Nt,
      !1
    )), le(l));
  }
  function Gm(l, t, e) {
    if ((ml & 6) !== 0) throw Error(y(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || du(l, t), u = a ? Iv(l, t) : Gf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ja && !a && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Wv(e)) {
          u = Gf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var c = 0;
          else
            c = l.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            t = c;
            l: {
              var i = l;
              u = wu;
              var o = i.current.memoizedState.isDehydrated;
              if (o && (Pa(i, c).flags |= 256), c = Gf(
                i,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Rf && !o) {
                  i.errorRecoveryDisabledLanes |= n, ha |= n, u = 4;
                  break l;
                }
                n = dt, dt = u, n !== null && (dt === null ? dt = n : dt.push.apply(
                  dt,
                  n
                ));
              }
              u = c;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Pa(l, 0), Qe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(y(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qe(
                a,
                t,
                Nt,
                !Ge
              );
              break l;
            case 2:
              dt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(y(329));
          }
          if ((t & 62914560) === t && (u = yc + 300 - yt(), 10 < u)) {
            if (Qe(
              a,
              t,
              Nt,
              !Ge
            ), vn(a, 0, !0) !== 0) break l;
            Pt = t, a.timeoutHandle = eo(
              jm.bind(
                null,
                a,
                e,
                dt,
                gc,
                Hf,
                t,
                Nt,
                ha,
                Fa,
                Ge,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          jm(
            a,
            e,
            dt,
            gc,
            Hf,
            t,
            Nt,
            ha,
            Fa,
            Ge,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    le(l);
  }
  function jm(l, t, e, a, u, n, c, i, o, v, E, _, m, g) {
    l.timeoutHandle = -1;
    var z = t.subtreeFlags, R = (n & 335544064) === n;
    if (_ = null, (R || z & 8192 || (z & 16785408) === 16785408) && (_ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Lt
    }, Tt = null, Mm(
      t,
      n,
      _
    ), R && (z = _, R = l.containerInfo, R = (R.nodeType === 9 ? R : R.ownerDocument).__reactViewTransition, R != null && (z.count++, z.waitingForViewTransition = !0, z = tn.bind(z), R.finished.then(z, z))), z = (n & 62914560) === n ? yc - yt() : (n & 4194048) === n ? qm - yt() : 0, z = lh(
      _,
      z
    ), z !== null)) {
      Pt = n, l.cancelPendingCommit = z(
        wm.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          c,
          i,
          o,
          v,
          E,
          _,
          null,
          m,
          g
        )
      ), Qe(l, n, c, !v);
      return;
    }
    wm(
      l,
      t,
      n,
      e,
      a,
      u,
      c,
      i,
      o,
      v,
      E,
      _
    );
  }
  function Wv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!bt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Qe(l, t, e, a) {
    t = Ho(l, t), t &= ~vc, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - gt(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && Bo(l, e, t);
  }
  function bc() {
    return (ml & 6) === 0 ? (Fu(0), !1) : !0;
  }
  function Yf() {
    if (el !== null) {
      if (hl === 0)
        var l = el.return;
      else
        l = el, se = ua = null, Vi(l), Xa = null, Uu = 0, l = el;
      for (; l !== null; )
        im(l.alternate, l), l = l.return;
      el = null;
    }
  }
  function Pa(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, Sy(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Pt = 0, Yf(), Nl = l, el = e = oe(l.current, null), ul = t, hl = 0, _t = null, Ge = !1, Ja = du(l, t), Rf = !1, Fa = Nt = vc = ha = je = Yl = 0, dt = wu = null, Hf = !1, ge = Ho(l, t), An(), e;
  }
  function Xm(l, t) {
    k = null, B.H = In, t === ja || t === jn ? (t = wr(), hl = 3) : t === Mi ? (t = wr(), hl = 4) : hl = t === uf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, el === null && (Yl = 1, Pn(
      l,
      Dt(t, l.current)
    ));
  }
  function Qm() {
    var l = Il.current;
    return l === null ? !0 : (ul & 4194048) === ul ? at === null : (ul & 62914560) === ul || (ul & 536870912) !== 0 ? l === at : !1;
  }
  function xm() {
    var l = B.H;
    return B.H = In, l === null ? In : l;
  }
  function Zm() {
    var l = B.A;
    return B.A = Fv, l;
  }
  function Sc() {
    Yl = 4, Ge || (ul & 4194048) !== ul && Il.current !== null || (Ja = !0), (je & 134217727) === 0 && (ha & 134217727) === 0 || Nl === null || Qe(
      Nl,
      ul,
      Nt,
      !1
    );
  }
  function Gf(l, t, e) {
    var a = ml;
    ml |= 2;
    var u = xm(), n = Zm();
    (Nl !== l || ul !== t) && (gc = null, Pa(l, t)), t = !1;
    var c = Yl;
    l: do
      try {
        if (hl !== 0 && el !== null) {
          var i = el, o = _t;
          switch (hl) {
            case 8:
              Yf(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Il.current === null && (t = !0);
              var v = hl;
              if (hl = 0, _t = null, lu(l, i, o, v), e && Ja) {
                c = 0;
                break l;
              }
              break;
            default:
              v = hl, hl = 0, _t = null, lu(l, i, o, v);
          }
        }
        kv(), c = Yl;
        break;
      } catch (E) {
        Xm(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, se = ua = null, ml = a, B.H = u, B.A = n, el === null && (Nl = null, ul = 0, An()), c;
  }
  function kv() {
    for (; el !== null; ) Vm(el);
  }
  function Iv(l, t) {
    var e = ml;
    ml |= 2;
    var a = xm(), u = Zm();
    Nl !== l || ul !== t ? (gc = null, hc = yt() + 500, Pa(l, t)) : Ja = du(
      l,
      t
    );
    l: do
      try {
        if (hl !== 0 && el !== null) {
          t = el;
          var n = _t;
          t: switch (hl) {
            case 1:
              hl = 0, _t = null, lu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Lr(n)) {
                hl = 0, _t = null, Lm(t);
                break;
              }
              t = function() {
                hl !== 2 && hl !== 9 || Nl !== l || (hl = 7), le(l);
              }, n.then(t, t);
              break l;
            case 3:
              hl = 7;
              break l;
            case 4:
              hl = 5;
              break l;
            case 7:
              Lr(n) ? (hl = 0, _t = null, Lm(t)) : (hl = 0, _t = null, lu(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (el.tag) {
                case 26:
                  c = el.memoizedState;
                case 5:
                case 27:
                  var i = el;
                  if (c ? Bd(c) : i.stateNode.complete) {
                    hl = 0, _t = null;
                    var o = i.sibling;
                    if (o !== null) el = o;
                    else {
                      var v = i.return;
                      v !== null ? (el = v, Tc(v)) : el = null;
                    }
                    break t;
                  }
              }
              hl = 0, _t = null, lu(l, t, n, 5);
              break;
            case 6:
              hl = 0, _t = null, lu(l, t, n, 6);
              break;
            case 8:
              Yf(), Yl = 6;
              break l;
            default:
              throw Error(y(462));
          }
        }
        Pv();
        break;
      } catch (E) {
        Xm(l, E);
      }
    while (!0);
    return se = ua = null, B.H = a, B.A = u, ml = e, el !== null ? 0 : (Nl = null, ul = 0, An(), Yl);
  }
  function Pv() {
    for (; el !== null && !h0(); )
      Vm(el);
  }
  function Vm(l) {
    var t = nm(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? Tc(l) : el = t;
  }
  function Lm(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Is(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ul
        );
        break;
      case 11:
        t = Is(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ul
        );
        break;
      case 5:
        Vi(t);
        var a = t;
        a === wl && (ll ? (Hn(a), a.tag === 5 && a.stateNode != null && (Al = a.stateNode)) : (Hn(a), ll = !0));
      default:
        im(e, t), t = el = Hr(t, ge), t = nm(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? Tc(l) : el = t;
  }
  function lu(l, t, e, a) {
    se = ua = null, Vi(t), Xa = null, Uu = 0;
    var u = t.return;
    try {
      if (Qv(
        l,
        u,
        t,
        e,
        ul
      )) {
        Yl = 1, Pn(
          l,
          Dt(e, l.current)
        ), el = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw el = u, n;
      Yl = 1, Pn(
        l,
        Dt(e, l.current)
      ), el = null;
      return;
    }
    t.flags & 32768 ? (ll || a === 1 ? l = !0 : Ja || (ul & 536870912) !== 0 ? l = !1 : (Ge = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Il.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Km(t, l)) : Tc(t);
  }
  function Tc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Km(
          t,
          Ge
        );
        return;
      }
      l = t.return;
      var e = Lv(
        t.alternate,
        t,
        ge
      );
      if (e !== null) {
        el = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        el = t;
        return;
      }
      el = t = l;
    } while (t !== null);
    Yl === 0 && (Yl = 5);
  }
  function Km(l, t) {
    do {
      var e = Kv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, el = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        el = l;
        return;
      }
      el = l = e;
    } while (l !== null);
    Yl = 6, el = null;
  }
  function wm(l, t, e, a, u, n, c, i, o, v, E, _) {
    l.cancelPendingCommit = null;
    do
      _c();
    while (Rl !== 0);
    if ((ml & 6) !== 0) throw Error(y(327));
    if (t !== null) {
      if (t === l.current) throw Error(y(177));
      l === Nl && (el = Nl = null, ul = 0), ga = t, Qt = l, Pt = e, Bf = u, Bm = a, ly(
        l,
        t,
        e,
        c,
        i,
        o,
        _
      );
    }
  }
  function ly(l, t, e, a, u, n, c) {
    var i = t.lanes | t.childLanes;
    if (qf = i, i |= gi, O0(
      l,
      e,
      i,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? (ka = Dv(l), a = 10262) : (ka = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, cy(rn, function() {
      return xf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ic = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = B.T, B.T = null, u = w.p, w.p = 2, n = ml, ml |= 4;
      try {
        wv(l, t, e);
      } finally {
        ml = n, w.p = u, B.T = a;
      }
    }
    Rl = 1, ic ? $a = Oy(
      c,
      l.containerInfo,
      ka,
      jf,
      Xf,
      ey,
      Qf,
      xf,
      ty
    ) : (jf(), Xf(), Qf());
  }
  function ty(l) {
    if (Rl !== 0) {
      var t = Qt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function ey() {
    Rl === 3 && (Rl = 0, Dm(ga, Qt), Rl = 4);
  }
  function jf() {
    if (Rl === 1) {
      Rl = 0;
      var l = Qt, t = ga, e = Pt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = B.T, B.T = null;
        var u = w.p;
        w.p = 2;
        var n = ml;
        ml |= 4;
        try {
          Vu = rc = !1, Om(t, l, e), e = Pf;
          var c = Nr(l.containerInfo), i = e.focusedElem, o = e.selectionRange;
          if (c !== i && i && i.ownerDocument && _r(
            i.ownerDocument.documentElement,
            i
          )) {
            if (o !== null && mi(i)) {
              var v = o.start, E = o.end;
              if (E === void 0 && (E = v), "selectionStart" in i)
                i.selectionStart = v, i.selectionEnd = Math.min(
                  E,
                  i.value.length
                );
              else {
                var _ = i.ownerDocument || document, m = _ && _.defaultView || window;
                if (m.getSelection) {
                  var g = m.getSelection(), z = i.textContent.length, R = Math.min(o.start, z), I = o.end === void 0 ? R : Math.min(o.end, z);
                  !g.extend && R > I && (c = I, I = R, R = c);
                  var d = Tr(
                    i,
                    R
                  ), r = Tr(
                    i,
                    I
                  );
                  if (d && r && (g.rangeCount !== 1 || g.anchorNode !== d.node || g.anchorOffset !== d.offset || g.focusNode !== r.node || g.focusOffset !== r.offset)) {
                    var h = _.createRange();
                    h.setStart(d.node, d.offset), g.removeAllRanges(), R > I ? (g.addRange(h), g.extend(r.node, r.offset)) : (h.setEnd(r.node, r.offset), g.addRange(h));
                  }
                }
              }
            }
            for (_ = [], g = i; g = g.parentNode; )
              g.nodeType === 1 && _.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < _.length; i++) {
              var S = _[i];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          fu = !!If, Pf = If = null;
        } finally {
          ml = n, w.p = u, B.T = a;
        }
      }
      l.current = t, Rl = 2;
    }
  }
  function Xf() {
    if (Rl === 2) {
      Rl = 0;
      var l = Qt, t = ga, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = B.T, B.T = null;
        var a = w.p;
        w.p = 2;
        var u = ml;
        ml |= 4;
        try {
          Sm(l, t.alternate, t);
        } finally {
          ml = u, w.p = a, B.T = e;
        }
      }
      Rl = 3;
    }
  }
  function Qf() {
    if (Rl === 4 || Rl === 3) {
      Rl = 0;
      var l = $a;
      $a = null, g0();
      var t = Qt, e = ga, a = Pt, u = Bm, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Rl = 5 : (Rl = 0, ga = Qt = null, Jm(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xe = null), Fc(a), e = e.stateNode, ht && typeof ht.onCommitFiberRoot == "function")
        try {
          ht.onCommitFiberRoot(
            mu,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = B.T, n = w.p, w.p = 2, B.T = null;
        try {
          for (var c = t.onRecoverableError, i = 0; i < u.length; i++) {
            var o = u[i];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          B.T = e, w.p = n;
        }
      }
      if (u = Wa, c = ka, ka = null, u !== null && (Wa = null, c === null && (c = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (Pt & 3) !== 0 && _c(), le(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Ec ? Ju++ : (Ju = 0, Ec = t) : (Ju = 0, Ec = null), Fu(0);
    }
  }
  function Jm(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Du(t)));
  }
  function _c() {
    return $a !== null && ($a.skipTransition(), $a = null), jf(), Xf(), Qf(), xf();
  }
  function xf() {
    if (Rl !== 5) return !1;
    var l = Qt, t = qf;
    qf = 0;
    var e = Fc(Pt), a = B.T, u = w.p;
    try {
      w.p = 32 > e ? 32 : e, B.T = null, e = Bf, Bf = null;
      var n = Qt, c = Pt;
      if (Rl = 0, ga = Qt = null, Pt = 0, (ml & 6) !== 0) throw Error(y(331));
      var i = ml;
      if (ml |= 4, Rm(n.current), Cm(
        n,
        n.current,
        c,
        e
      ), ml = i, Fu(0, !1), ht && typeof ht.onPostCommitFiberRoot == "function")
        try {
          ht.onPostCommitFiberRoot(mu, n);
        } catch {
        }
      return !0;
    } finally {
      w.p = u, B.T = a, Jm(l, t);
    }
  }
  function Fm(l, t, e) {
    t = Dt(e, t), t = af(l.stateNode, t, 2), l = Ue(l, t, 2), l !== null && (vu(l, 2), le(l));
  }
  function gl(l, t, e) {
    if (l.tag === 3)
      Fm(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fm(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xe === null || !Xe.has(a))) {
            l = Dt(e, l), e = Ls(2), a = Ue(t, e, 2), a !== null && (Ks(
              e,
              a,
              t,
              l
            ), vu(a, 2), le(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new $v();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Rf = !0, u.add(e), l = ay.bind(null, l, t, e), t.then(l, l));
  }
  function ay(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, Nl === l && (ul & e) === e && ((Yl === 4 || Yl === 3 && (ul & 62914560) === ul && 300 > yt() - yc) && (ml & 2) === 0 ? Pa(l, 0) : vc |= e, Fa === ul && (Fa = 0)), le(l);
  }
  function $m(l, t) {
    t === 0 && (t = qo()), l = ta(l, t), l !== null && (vu(l, t), le(l));
  }
  function uy(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), $m(l, e);
  }
  function ny(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(y(314));
    }
    a !== null && a.delete(t), $m(l, e);
  }
  function cy(l, t) {
    return Lc(l, t);
  }
  var tu = null, eu = null, Vf = !1, Nc = !1, Lf = !1, xe = 0;
  function le(l) {
    l !== eu && l.next === null && (eu === null ? tu = eu = l : eu = eu.next = l), Nc = !0, Vf || (Vf = !0, fy());
  }
  function Fu(l, t) {
    if (!Lf && Nc) {
      Lf = !0;
      do
        for (var e = !1, a = tu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - gt(42 | l) + 1) - 1, n &= u & ~(c & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, Pm(a, n));
          } else
            n = ul, n = vn(
              a,
              a === Nl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || du(a, n) || (e = !0, Pm(a, n));
          a = a.next;
        }
      while (e);
      Lf = !1;
    }
  }
  function iy() {
    Wm();
  }
  function Wm() {
    Nc = Vf = !1;
    var l = 0;
    xe !== 0 && by() && (l = xe);
    for (var t = yt(), e = null, a = tu; a !== null; ) {
      var u = a.next, n = km(a, t);
      n === 0 ? (a.next = null, e === null ? tu = u : e.next = u, u === null && (eu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Nc = !0)), a = u;
    }
    Rl !== 0 && Rl !== 5 || Fu(l), xe !== 0 && (xe = 0);
  }
  function km(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - gt(n), i = 1 << c, o = u[c];
      o === -1 ? ((i & e) === 0 || (i & a) !== 0) && (u[c] = p0(i, t)) : o <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = Nl, e = ul, e = vn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (hl === 2 || hl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Kc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || du(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Kc(a), Fc(e)) {
        case 2:
        case 8:
          e = Uo;
          break;
        case 32:
          e = rn;
          break;
        case 268435456:
          e = Ro;
          break;
        default:
          e = rn;
      }
      return a = Im.bind(null, l), e = Lc(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Kc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Im(l, t) {
    if (Rl !== 0 && Rl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (_c() && l.callbackNode !== e)
      return null;
    var a = ul;
    return a = vn(
      l,
      l === Nl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Gm(l, a, t), km(l, yt()), l.callbackNode != null && l.callbackNode === e ? Im.bind(null, l) : null);
  }
  function Pm(l, t) {
    if (_c()) return null;
    Gm(l, t, !0);
  }
  function fy() {
    Ty(function() {
      (ml & 6) !== 0 ? Lc(
        Mo,
        iy
      ) : Wm();
    });
  }
  function Kf() {
    if (xe === 0) {
      var l = ia;
      l === 0 && (l = sn, sn <<= 1, (sn & 261888) === 0 && (sn = 256)), xe = l;
    }
    return xe;
  }
  function ld(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : bn(l);
  }
  function oy(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = ld(
        (u[ot] || null).action
      ), c = a.submitter;
      c && (t = (t = c[ot] || null) ? ld(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var i = new Nn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: i,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (xe !== 0) {
                  var o = new FormData(u, c);
                  Ii(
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
                typeof n == "function" && (i.preventDefault(), o = new FormData(u, c), Ii(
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
  for (var wf = 0; wf < hi.length; wf++) {
    var Jf = hi[wf], ry = Jf.toLowerCase(), sy = Jf[0].toUpperCase() + Jf.slice(1);
    Yt(
      ry,
      "on" + sy
    );
  }
  Yt(Or, "onAnimationEnd"), Yt(Ar, "onAnimationIteration"), Yt(Dr, "onAnimationStart"), Yt("dblclick", "onDoubleClick"), Yt("focusin", "onFocus"), Yt("focusout", "onBlur"), Yt(Sv, "onTransitionRun"), Yt(Tv, "onTransitionStart"), Yt(_v, "onTransitionCancel"), Yt(Cr, "onTransitionEnd"), za("onMouseEnter", ["mouseout", "mouseover"]), za("onMouseLeave", ["mouseout", "mouseover"]), za("onPointerEnter", ["pointerout", "pointerover"]), za("onPointerLeave", ["pointerout", "pointerover"]), Ie(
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
  function td(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var c = a.length - 1; 0 <= c; c--) {
            var i = a[c], o = i.instance, v = i.currentTarget;
            if (i = i.listener, o !== n && u.isPropagationStopped())
              break l;
            n = i, u.currentTarget = v;
            try {
              n(u);
            } catch (E) {
              On(E);
            }
            u.currentTarget = null, n = o;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (i = a[c], o = i.instance, v = i.currentTarget, i = i.listener, o !== n && u.isPropagationStopped())
              break l;
            n = i, u.currentTarget = v;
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
  function al(l, t) {
    var e = t[Qo];
    e === void 0 && (e = t[Qo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (ed(t, l, 2, !1), e.add(a));
  }
  function Ff(l, t, e) {
    var a = 0;
    t && (a |= 4), ed(
      e,
      l,
      a,
      t
    );
  }
  var zc = "_reactListening" + Math.random().toString(36).slice(2);
  function $f(l) {
    if (!l[zc]) {
      l[zc] = !0, Vo.forEach(function(e) {
        e !== "selectionchange" && (my.has(e) || Ff(e, !1, l), Ff(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[zc] || (t[zc] = !0, Ff("selectionchange", !1, t));
    }
  }
  function ed(l, t, e, a) {
    switch (Kd(t)) {
      case 2:
        var u = uh;
        break;
      case 8:
        u = nh;
        break;
      default:
        u = ho;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ei || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Wf(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var i = a.stateNode.containerInfo;
          if (i === u) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var o = c.tag;
              if ((o === 3 || o === 4) && c.stateNode.containerInfo === u)
                return;
              c = c.return;
            }
          for (; i !== null; ) {
            if (c = ke(i), c === null) return;
            if (o = c.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = n = c;
              continue l;
            }
            i = i.parentNode;
          }
        }
        a = a.return;
      }
    er(function() {
      var v = n, E = li(e), _ = [];
      l: {
        var m = Mr.get(l);
        if (m !== void 0) {
          var g = Nn, z = l;
          switch (l) {
            case "keypress":
              if (Tn(e) === 0) break l;
            case "keydown":
            case "keyup":
              g = W0;
              break;
            case "focusin":
              z = "focus", g = ci;
              break;
            case "focusout":
              z = "blur", g = ci;
              break;
            case "beforeblur":
            case "afterblur":
              g = ci;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              g = nr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = j0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = tv;
              break;
            case Or:
            case Ar:
            case Dr:
              g = x0;
              break;
            case Cr:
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
              g = V0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = ir;
              break;
            case "submit":
              g = P0;
              break;
            case "toggle":
            case "beforetoggle":
              g = iv;
          }
          var R = (t & 4) !== 0, I = !R && (l === "scroll" || l === "scrollend"), d = R ? m !== null ? m + "Capture" : null : m;
          R = [];
          for (var r = v, h; r !== null; ) {
            var S = r;
            if (h = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || h === null || d === null || (S = gu(r, d), S != null && R.push(
              Wu(r, S, h)
            )), I) break;
            r = r.return;
          }
          0 < R.length && (m = new g(
            m,
            z,
            null,
            e,
            E
          ), _.push({ event: m, listeners: R }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", m = l === "mouseout" || l === "pointerout", g && e !== Pc && (z = e.relatedTarget || e.fromElement) && (ke(z) || z[Ta]))
            break l;
          (m || g) && (z = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (g = e.relatedTarget || e.toElement, m = v, g = g ? ke(g) : null, g !== null && (I = p(g), R = g.tag, g !== I || R !== 5 && R !== 27 && R !== 6) && (g = null)) : (m = null, g = v), m !== g && (R = nr, S = "onMouseLeave", d = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (R = ir, S = "onPointerLeave", d = "onPointerEnter", r = "pointer"), I = m == null ? z : hu(m), h = g == null ? z : hu(g), z = new R(
            S,
            r + "leave",
            m,
            e,
            E
          ), z.target = I, z.relatedTarget = h, S = null, ke(E) === v && (R = new R(
            d,
            r + "enter",
            g,
            e,
            E
          ), R.target = h, R.relatedTarget = I, S = R), I = S, R = m && g ? M(
            m,
            g,
            dy
          ) : null, m !== null && ad(
            _,
            z,
            m,
            R,
            !1
          ), g !== null && I !== null && ad(
            _,
            I,
            g,
            R,
            !0
          )));
        }
        l: {
          if (m = v ? hu(v) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file")
            var D = yr;
          else if (dr(m))
            if (hr)
              D = gv;
            else {
              D = yv;
              var nl = vv;
            }
          else
            g = m.nodeName, !g || g.toLowerCase() !== "input" || m.type !== "checkbox" && m.type !== "radio" ? v && Ic(v.elementType) && (D = yr) : D = hv;
          if (D && (D = D(l, v))) {
            vr(
              _,
              D,
              e,
              E
            );
            break l;
          }
          nl && nl(l, m, v);
        }
        switch (nl = v ? hu(v) : window, l) {
          case "focusin":
            (dr(nl) || nl.contentEditable === "true") && (Ma = nl, di = v, pu = null);
            break;
          case "focusout":
            pu = di = Ma = null;
            break;
          case "mousedown":
            vi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vi = !1, zr(_, e, E);
            break;
          case "selectionchange":
            if (bv) break;
          case "keydown":
          case "keyup":
            zr(_, e, E);
        }
        var j;
        if (fi)
          l: {
            switch (l) {
              case "compositionstart":
                var Z = "onCompositionStart";
                break l;
              case "compositionend":
                Z = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Z = "onCompositionUpdate";
                break l;
            }
            Z = void 0;
          }
        else
          Ca ? sr(l, e) && (Z = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (Z = "onCompositionStart");
        Z && (fr && e.locale !== "ko" && (Ca || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && Ca && (j = ar()) : (_e = E, ai = "value" in _e ? _e.value : _e.textContent, Ca = !0)), nl = pc(v, Z), 0 < nl.length && (Z = new cr(
          Z,
          l,
          null,
          e,
          E
        ), _.push({ event: Z, listeners: nl }), j ? Z.data = j : (j = mr(e), j !== null && (Z.data = j)))), (j = ov ? rv(l, e) : sv(l, e)) && (Z = pc(v, "onBeforeInput"), 0 < Z.length && (nl = new cr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), _.push({
          event: nl,
          listeners: Z
        }), nl.data = j)), oy(
          _,
          l,
          v,
          e,
          E
        );
      }
      td(_, t);
    });
  }
  function Wu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function pc(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = gu(l, e), u != null && a.unshift(
        Wu(l, u, n)
      ), u = gu(l, t), u != null && a.push(
        Wu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function dy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function ad(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var i = e, o = i.alternate, v = i.stateNode;
      if (i = i.tag, o !== null && o === a) break;
      i !== 5 && i !== 26 && i !== 27 || v === null || (o = v, u ? (v = gu(e, n), v != null && c.unshift(
        Wu(e, v, o)
      )) : u || (v = gu(e, n), v != null && c.push(
        Wu(e, v, o)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var vy = /\r\n?/g, yy = /\u0000|\uFFFD/g;
  function ud(l) {
    return (typeof l == "string" ? l : "" + l).replace(vy, `
`).replace(yy, "");
  }
  function nd(l, t) {
    return t = ud(t), ud(l) === t;
  }
  function El(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Oa(l, "" + a);
        else return;
        break;
      case "className":
        En(l, "class", a);
        break;
      case "tabIndex":
        En(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        En(l, e, a);
        break;
      case "style":
        lr(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          En(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = bn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && El(l, t, "name", u.name, u, null), El(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), El(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), El(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (El(l, t, "encType", u.encType, u, null), El(l, t, "method", u.method, u, null), El(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = bn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Lt);
        return;
      case "onScroll":
        a != null && al("scroll", l);
        return;
      case "onScrollEnd":
        a != null && al("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(y(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(y(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
          l.removeAttribute("xlink:href");
          break;
        }
        e = bn(a), l.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        al("beforetoggle", l), al("toggle", l), gn(l, "popover", a);
        break;
      case "xlinkActuate":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ne(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ne(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        gn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = q0.get(e) || e, gn(l, e, a);
        else return;
    }
    rl = !0;
  }
  function kf(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        lr(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(y(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(y(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && al("scroll", l);
        return;
      case "onScrollEnd":
        a != null && al("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Lt);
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
        if (!Lo.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[ot] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            rl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : gn(l, e, a);
          }
        return;
    }
    rl = !0;
  }
  function tt(l, t, e) {
    switch (t) {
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
        al("error", l), al("load", l);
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
                  throw Error(y(137, t));
                default:
                  El(l, t, n, c, e, null);
              }
          }
        u && El(l, t, "srcSet", e.srcSet, e, null), a && El(l, t, "src", e.src, e, null);
        return;
      case "input":
        al("invalid", l);
        var i = n = c = u = null, o = null, v = null;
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
                  v = E;
                  break;
                case "value":
                  n = E;
                  break;
                case "defaultValue":
                  i = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(y(137, t));
                  break;
                default:
                  El(l, t, a, E, e, null);
              }
          }
        Wo(
          l,
          n,
          i,
          o,
          v,
          c,
          u,
          !1
        );
        return;
      case "select":
        al("invalid", l), a = c = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (i = e[u], i != null))
            switch (u) {
              case "value":
                n = i;
                break;
              case "defaultValue":
                c = i;
                break;
              case "multiple":
                a = i;
              default:
                El(l, t, u, i, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? pa(l, !!a, t, !1) : e != null && pa(l, !!a, e, !0);
        return;
      case "textarea":
        al("invalid", l), n = u = a = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (i = e[c], i != null))
            switch (c) {
              case "value":
                a = i;
                break;
              case "defaultValue":
                u = i;
                break;
              case "children":
                n = i;
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(y(91));
                break;
              default:
                El(l, t, c, i, e, null);
            }
        Io(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : El(l, t, o, a, e, null));
        return;
      case "dialog":
        al("beforetoggle", l), al("toggle", l), al("cancel", l), al("close", l);
        break;
      case "iframe":
      case "object":
        al("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < $u.length; a++)
          al($u[a], l);
        break;
      case "image":
        al("error", l), al("load", l);
        break;
      case "details":
        al("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        al("error", l), al("load", l);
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
        for (v in e)
          if (e.hasOwnProperty(v) && (a = e[v], a != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(y(137, t));
              default:
                El(l, t, v, a, e, null);
            }
        return;
      default:
        if (Ic(t)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && kf(
              l,
              t,
              E,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (i in e)
      e.hasOwnProperty(i) && (a = e[i], a != null && El(l, t, i, a, e, null));
  }
  var hy = {};
  function gy(l, t, e, a) {
    switch (t) {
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
        var u = null, n = null, c = null, i = null, o = null, v = null, E = null;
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
                a.hasOwnProperty(g) || El(l, t, g, null, a, _);
            }
        }
        for (var m in a) {
          var g = a[m];
          if (_ = e[m], a.hasOwnProperty(m) && (g != null || _ != null))
            switch (m) {
              case "type":
                g !== _ && (rl = !0), n = g;
                break;
              case "name":
                g !== _ && (rl = !0), u = g;
                break;
              case "checked":
                g !== _ && (rl = !0), v = g;
                break;
              case "defaultChecked":
                g !== _ && (rl = !0), E = g;
                break;
              case "value":
                g !== _ && (rl = !0), c = g;
                break;
              case "defaultValue":
                g !== _ && (rl = !0), i = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(y(137, t));
                break;
              default:
                g !== _ && El(
                  l,
                  t,
                  m,
                  g,
                  a,
                  _
                );
            }
        }
        Wc(
          l,
          c,
          i,
          o,
          v,
          E,
          n,
          u
        );
        return;
      case "select":
        g = c = i = m = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = o;
              default:
                a.hasOwnProperty(n) || El(
                  l,
                  t,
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
                n !== o && (rl = !0), m = n;
                break;
              case "defaultValue":
                n !== o && (rl = !0), i = n;
                break;
              case "multiple":
                n !== o && (rl = !0), c = n;
              default:
                n !== o && El(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = i, e = c, a = g, m != null ? pa(l, !!e, m, !1) : !!a != !!e && (t != null ? pa(l, !!e, t, !0) : pa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = m = null;
        for (i in e)
          if (u = e[i], e.hasOwnProperty(i) && u != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                El(l, t, i, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (rl = !0), m = u;
                break;
              case "defaultValue":
                u !== n && (rl = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(y(91));
                break;
              default:
                u !== n && El(l, t, c, u, a, n);
            }
        ko(l, m, g);
        return;
      case "option":
        for (var z in e)
          m = e[z], e.hasOwnProperty(z) && m != null && !a.hasOwnProperty(z) && (z === "selected" ? l.selected = !1 : El(
            l,
            t,
            z,
            null,
            a,
            m
          ));
        for (o in a)
          m = a[o], g = e[o], a.hasOwnProperty(o) && m !== g && (m != null || g != null) && (o === "selected" ? (m !== g && (rl = !0), l.selected = m && typeof m != "function" && typeof m != "symbol") : El(
            l,
            t,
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
          m = e[R], e.hasOwnProperty(R) && m != null && !a.hasOwnProperty(R) && El(l, t, R, null, a, m);
        for (v in a)
          if (m = a[v], g = e[v], a.hasOwnProperty(v) && m !== g && (m != null || g != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(y(137, t));
                break;
              default:
                El(
                  l,
                  t,
                  v,
                  m,
                  a,
                  g
                );
            }
        return;
      default:
        if (Ic(t)) {
          for (var I in e)
            m = e[I], e.hasOwnProperty(I) && m !== void 0 && !a.hasOwnProperty(I) && kf(
              l,
              t,
              I,
              void 0,
              a,
              m
            );
          for (E in a)
            m = a[E], g = e[E], !a.hasOwnProperty(E) || m === g || m === void 0 && g === void 0 || kf(
              l,
              t,
              E,
              m,
              a,
              g
            );
          return;
        }
    }
    for (var d in e)
      m = e[d], e.hasOwnProperty(d) && m != null && !a.hasOwnProperty(d) && El(l, t, d, null, a, m);
    for (_ in a)
      m = a[_], g = e[_], !a.hasOwnProperty(_) || m === g || m == null && g == null || El(l, t, _, m, a, g);
  }
  function cd(l) {
    switch (l) {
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
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, i = u.duration;
        if (n && i && cd(c)) {
          for (c = 0, i = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], v = o.startTime;
            if (v > i) break;
            var E = o.transferSize, _ = o.initiatorType;
            E && cd(_) && (o = o.responseEnd, c += E * (o < i ? 1 : (i - v) / (o - v)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var If = null, Pf = null;
  function ku(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function id(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fd(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function od(l, t, e, a) {
    return e = ku(
      e
    ).createElement(l), e[Wl] = a, e[ot] = t, tt(e, l, t), Kl(e), e;
  }
  function lo(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var to = null;
  function by() {
    var l = window.event;
    return l && l.type === "popstate" ? l === to ? !1 : (to = l, !0) : (to = null, !1);
  }
  var eo = typeof setTimeout == "function" ? setTimeout : void 0, Sy = typeof clearTimeout == "function" ? clearTimeout : void 0, rd = typeof Promise == "function" ? Promise : void 0, sd = typeof requestAnimationFrame == "function" ? requestAnimationFrame : eo, Ty = typeof queueMicrotask == "function" ? queueMicrotask : typeof rd < "u" ? function(l) {
    return rd.resolve(null).then(l).catch(_y);
  } : eo;
  function _y(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Ze(l) {
    return l === "head";
  }
  function md(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), ou(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          ro(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, ro(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, i = n.nodeName;
            n[yu] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && ro(l.ownerDocument.body);
      e = u;
    } while (e);
    ou(t);
  }
  function dd(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function vd(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function yd(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ny(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function ao(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return Ny(t, e, l);
  }
  function zy(l) {
    return l.documentElement.clientHeight;
  }
  function py(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Oy(l, t, e, a, u, n, c, i, o) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = v.startViewTransition({
        update: function() {
          var m = v.defaultView, g = m.navigation && m.navigation.transition, z = v.fonts.status;
          a();
          var R = [];
          if (z === "loaded" && (zy(v), v.fonts.status === "loading" && R.push(v.fonts.ready)), z = R.length, l !== null)
            for (var I = l.suspenseyImages, d = 0, r = 0; r < I.length; r++) {
              var h = I[r];
              if (!h.complete) {
                var S = h.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < m.innerHeight && S.left < m.innerWidth) {
                  if (d += Yd(h), d > Dc) {
                    R.length = z;
                    break;
                  }
                  h = new Promise(
                    py.bind(h)
                  ), R.push(h);
                }
              }
            }
          if (0 < R.length)
            return m = Promise.race([
              Promise.all(R),
              new Promise(function(D) {
                return setTimeout(D, 500);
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
      v.__reactViewTransition = E;
      var _ = [];
      return E.ready.then(
        function() {
          for (var m = v.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < m.length; g++) {
            var z = m[g], R = z.effect, I = R.pseudoElement;
            if (I != null && I.startsWith("::view-transition")) {
              _.push(z), z = R.getKeyframes();
              for (var d = I = void 0, r = !0, h = 0; h < z.length; h++) {
                var S = z[h], D = S.width;
                if (I === void 0) I = D;
                else if (I !== D) {
                  r = !1;
                  break;
                }
                if (D = S.height, d === void 0) d = D;
                else if (d !== D) {
                  r = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              r && I !== void 0 && d !== void 0 && (R.setKeyframes(z), r = getComputedStyle(
                R.target,
                R.pseudoElement
              ), r.width !== I || r.height !== d) && (r = z[0], r.width = I, r.height = d, r = z[z.length - 1], r.width = I, r.height = d, R.setKeyframes(z));
            }
          }
          c();
        },
        function(m) {
          v.__reactViewTransition === E && (v.__reactViewTransition = null);
          try {
            typeof m == "object" && m !== null && m.name === "InvalidStateError" && (m.message === "View transition was skipped because document visibility state is hidden." || m.message === "Skipping view transition because document visibility state has become hidden." || m.message === "Skipping view transition because viewport size changed." || m.message === "Transition was aborted because of invalid state") && (m = null), m !== null && o(m);
          } finally {
            a(), u(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var m = 0; m < _.length; m++)
          _[m].cancel();
        v.__reactViewTransition === E && (v.__reactViewTransition = null), i();
      }), E;
    } catch {
      return a(), u(), c(), null;
    }
  }
  function Ea(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Ea.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : Y({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Ea.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Ea.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function hd(l) {
    return {
      name: l,
      group: new Ea("group", l),
      imagePair: new Ea("image-pair", l),
      old: new Ea("old", l),
      new: new Ea("new", l)
    };
  }
  function pt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  pt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Ed(n, l, t, e) === -1) {
        var c = this, i = t;
        e != null && typeof e != "boolean" && e.once === !0 && (i = function(o) {
          c.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, o) : t.handleEvent(o);
        }), a !== null && (u = c.removeEventListener.bind(
          c,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = au(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: i,
          cleanup: u
        }), b(
          this._fragmentFiber.child,
          !1,
          Ay,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ay(l, t, e, a) {
    return G(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  pt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Ed(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = au(u.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Dy,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function Dy(l, t, e, a) {
    return G(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function au(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function gd(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Ed(l, t, e, a) {
    if (l.length === 0) return -1;
    a = gd(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && gd(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  pt.prototype.dispatchEvent = function(l) {
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = G(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, pt.prototype.focus = function(l) {
    b(
      this._fragmentFiber.child,
      !0,
      bd,
      l,
      void 0,
      void 0
    );
  };
  function bd(l, t) {
    return l.tag === 6 ? !1 : (l = G(l), Qy(l, t));
  }
  pt.prototype.focusLast = function(l) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      uo,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !bd(t[e], l); e--) ;
  };
  function uo(l, t) {
    return t.push(l), !1;
  }
  pt.prototype.blur = function() {
    var l = q(
      this._fragmentFiber
    );
    l !== null && (l = G(l), l = ku(l).activeElement, l !== null && b(
      this._fragmentFiber.child,
      !1,
      Cy,
      l,
      void 0,
      void 0
    ));
  };
  function Cy(l, t) {
    return l.tag === 6 ? !1 : (l = G(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  pt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), b(
      this._fragmentFiber.child,
      !1,
      My,
      l,
      void 0,
      void 0
    );
  };
  function My(l, t) {
    return l.tag === 6 || (l = G(l), t.observe(l)), !1;
  }
  pt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), b(
        this._fragmentFiber.child,
        !1,
        Uy,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < xt.length; e++) {
        var a = xt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : xt[t++] = a;
      }
      xt.length = t;
    }
  };
  function Uy(l, t) {
    return l.tag === 6 || (l = G(l), t.unobserve(l)), !1;
  }
  var xt = [], no = !1;
  function Ry(l, t, e) {
    xt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), no || (no = !0, xy(function() {
      no = !1;
      var a = xt;
      xt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  pt.prototype.getClientRects = function() {
    var l = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Hy,
      l,
      void 0,
      void 0
    ), l;
  };
  function Hy(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = G(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  pt.prototype.getRootNode = function(l) {
    var t = q(
      this._fragmentFiber
    );
    return t === null ? this : G(t).getRootNode(l);
  }, pt.prototype.compareDocumentPosition = function(l) {
    var t = q(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      uo,
      e,
      void 0,
      void 0
    );
    var a = G(t);
    if (e.length === 0) {
      if (e = a, F(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = dl(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = G(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = G(e[0]), u = G(e[e.length - 1]);
    var n = F(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), i = u.compareDocumentPosition(l), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qy(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qy(l, t, e, a, u) {
    var n = ke(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = q(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = M(
      e,
      n,
      Zl
    ), t === null ? t = !1 : (b(
      t,
      !0,
      Tl,
      n,
      e
    ), n = P, P = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = M(
      a,
      n,
      Zl
    ), t === null ? t = !1 : (b(
      t,
      !0,
      Hl,
      n,
      a
    ), n = P, U = P = null, t = n !== null)), t) : !1;
  }
  function Sd(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  pt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(y(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      uo,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = dl(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || q(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = G(a), Sd(l, e);
        return;
      }
      if (a = G(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = G(u), Sd(u, e)) : G(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function By(l, t) {
    return l = G(l), Td(l, t), !1;
  }
  function Td(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function _d(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var c = 0, i = 0; i < xt.length; i++) {
        var o = xt[i];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (xt[c++] = o);
      }
      xt.length = c, n.observe(l);
    }), Td(l, t));
  }
  function Yy(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? Ry(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function co(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          co(e), hn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function Gy(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[yu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ht(l.nextSibling), l === null) break;
    }
    return null;
  }
  function jy(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function Nd(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function io(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function fo(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Xy(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Ht(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var oo = null;
  function zd(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ht(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function pd(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function Qy(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function xy(l) {
    sd(function() {
      sd(function(t) {
        return l(t);
      });
    });
  }
  function Od(l, t, e) {
    switch (t = ku(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(y(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(y(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(y(454));
        return l;
      default:
        throw Error(y(451));
    }
  }
  function Ad(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && El(l, t, a, null, hy, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Lt && (l.onclick = null), hn(l);
  }
  function ro(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    hn(l);
  }
  var qt = /* @__PURE__ */ new Map(), Dd = /* @__PURE__ */ new Set();
  function Iu(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = w.d;
  w.d = {
    f: Zy,
    r: Vy,
    D: Ly,
    C: Ky,
    L: wy,
    m: Jy,
    X: $y,
    S: Fy,
    M: Wy
  };
  function Zy() {
    var l = Ee.f(), t = bc();
    return l || t;
  }
  function Vy(l) {
    var t = _a(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ms(t) : Ee.r(l);
  }
  var uu = typeof document > "u" ? null : document;
  function Cd(l, t, e) {
    var a = uu;
    if (a && typeof t == "string" && t) {
      var u = Ot(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), Dd.has(u) || (Dd.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), tt(t, "link", l), Kl(t), a.head.appendChild(t)));
    }
  }
  function Ly(l) {
    Ee.D(l), Cd("dns-prefetch", l, null);
  }
  function Ky(l, t) {
    Ee.C(l, t), Cd("preconnect", l, t);
  }
  function wy(l, t, e) {
    Ee.L(l, t, e);
    var a = uu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + Ot(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + Ot(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + Ot(
        e.imageSizes
      ) + '"]')) : u += '[href="' + Ot(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = nu(l);
          break;
        case "script":
          n = cu(l);
      }
      if (!(qt.has(n) || (l = Y(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), qt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Pu(n)) || t === "script" && a.querySelector(ln(n))))) {
        var c = a.createElement("link");
        tt(c, "link", l), t === "style" && (c[yn] = !0, c.onload = c.onerror = function() {
          Zo(c);
        }), Kl(c), a.head.appendChild(c);
      }
    }
  }
  function Jy(l, t) {
    Ee.m(l, t);
    var e = uu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Ot(a) + '"][href="' + Ot(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = cu(l);
      }
      if (!qt.has(n) && (l = Y({ rel: "modulepreload", href: l }, t), qt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(ln(n)))
              return;
        }
        a = e.createElement("link"), tt(a, "link", l), Kl(a), e.head.appendChild(a);
      }
    }
  }
  function Fy(l, t, e) {
    Ee.S(l, t, e);
    var a = uu;
    if (a && l) {
      var u = Na(a).hoistableStyles, n = nu(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var i = { loading: 0, preload: null };
        if (c = a.querySelector(
          Pu(n)
        ))
          i.loading = 5;
        else {
          l = Y(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = qt.get(n)) && so(l, e);
          var o = c = a.createElement("link");
          Kl(o), tt(o, "link", l), o._p = new Promise(function(v, E) {
            o.onload = v, o.onerror = E;
          }), o.addEventListener("load", function() {
            i.loading |= 1;
          }), o.addEventListener("error", function() {
            i.loading |= 2;
          }), i.loading |= 4, Oc(c, t, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: i
        }, u.set(n, c);
      }
    }
  }
  function $y(l, t) {
    Ee.X(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = cu(l), n = a.get(u);
      n || (n = e.querySelector(ln(u)), n || (l = Y({ src: l, async: !0 }, t), (t = qt.get(u)) && mo(l, t), n = e.createElement("script"), Kl(n), tt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Wy(l, t) {
    Ee.M(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = cu(l), n = a.get(u);
      n || (n = e.querySelector(ln(u)), n || (l = Y({ src: l, async: !0, type: "module" }, t), (t = qt.get(u)) && mo(l, t), n = e.createElement("script"), Kl(n), tt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Md(l, t, e, a) {
    var u = (u = be.current) ? Iu(u) : null;
    if (!u) throw Error(y(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = nu(e.href), t = Na(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = nu(e.href);
          var n = Na(
            u
          ).hoistableStyles, c = n.get(l);
          if (c || (u = u.ownerDocument || u, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, c), (n = u.querySelector(
            Pu(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = qt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, qt.set(l, n)), ky(
            u,
            l,
            n,
            c.state
          ))), t && a === null)
            throw Error(y(528, ""));
          return c;
        }
        if (t && a !== null)
          throw Error(y(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = cu(e), t = Na(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(y(444, l));
    }
  }
  function nu(l) {
    return 'href="' + Ot(l) + '"';
  }
  function Pu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Ud(l) {
    return Y({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function ky(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[yn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[yn] = !0, t.onload = t.onerror = Zo.bind(null, t), tt(t, "link", e), Kl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function cu(l) {
    return '[src="' + Ot(l) + '"]';
  }
  function ln(l) {
    return "script[async]" + l;
  }
  function Rd(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + Ot(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Kl(a), a;
          var u = Y({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Kl(a), tt(a, "style", u), Oc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = nu(e.href);
          var n = l.querySelector(
            Pu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Kl(n), n;
          a = Ud(e), (u = qt.get(u)) && so(a, u), n = (l.ownerDocument || l).createElement("link"), Kl(n);
          var c = n;
          return c._p = new Promise(function(i, o) {
            c.onload = i, c.onerror = o;
          }), tt(n, "link", a), t.state.loading |= 4, Oc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = cu(e.src), (u = l.querySelector(
            ln(n)
          )) ? (t.instance = u, Kl(u), u) : (a = e, (u = qt.get(n)) && (a = Y({}, e), mo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Kl(u), tt(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(y(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Oc(a, e.precedence, l));
    return t.instance;
  }
  function Oc(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, c = 0; c < a.length; c++) {
      var i = a[c];
      if (i.dataset.precedence === t) n = i;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function so(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ac = null;
  function Hd(l, t, e) {
    if (Ac === null) {
      var a = /* @__PURE__ */ new Map(), u = Ac = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ac, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[yu] || n[Wl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var i = a.get(c);
        i ? i.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function vo(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function Iy(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function qd(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Bd(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Yd(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gd(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Yd(t), l.suspenseyImages.push(t)), l = th.bind(l), t.decode().then(l, l));
  }
  function Py(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = nu(a.href), n = t.querySelector(
          Pu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = tn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Kl(n);
          return;
        }
        n = t.ownerDocument || t, a = Ud(a), (u = qt.get(u)) && so(a, u), n = n.createElement("link"), Kl(n);
        var c = n;
        c._p = new Promise(function(i, o) {
          c.onload = i, c.onerror = o;
        }), tt(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = tn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var Dc = 0;
  function lh(l, t) {
    return l.stylesheets && l.count === 0 && Mc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Mc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && Dc === 0 && (Dc = 62500 * Ey());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Mc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > Dc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function jd(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Mc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function tn() {
    this.count--, jd(this);
  }
  function th() {
    this.imgCount--, jd(this);
  }
  var Cc = null;
  function Mc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Cc = /* @__PURE__ */ new Map(), t.forEach(eh, l), Cc = null, tn.call(l));
  }
  function eh(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Cc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Cc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = tn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var iu = {
    $$typeof: Ll,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function ah(l, t, e, a, u, n, c, i, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wc(0), this.hiddenUpdates = wc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xd(l, t, e, a, u, n, c, i, o, v, E, _) {
    return l = new ah(
      l,
      t,
      e,
      c,
      o,
      v,
      E,
      _,
      i
    ), t = 1, n === !0 && (t |= 24), n = rt(3, null, null, t), l.current = n, n.stateNode = l, t = Ai(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Ui(n), l;
  }
  function Qd(l) {
    return l ? (l = Ha, l) : Ha;
  }
  function xd(l, t, e, a, u, n) {
    u = Qd(u), a.context === null ? a.context = u : a.pendingContext = u, a = Me(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Ue(l, a, t), e !== null && (vt(e, l, t), Ru(e, l, t));
  }
  function Zd(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function yo(l, t) {
    Zd(l, t), (l = l.alternate) && Zd(l, t);
  }
  function Vd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && vt(t, l, 67108864), yo(l, 67108864);
    }
  }
  function Ld(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = zt();
      t = Jc(t);
      var e = ta(l, t);
      e !== null && vt(e, l, t), yo(l, t);
    }
  }
  var fu = !0;
  function uh(l, t, e, a) {
    var u = B.T;
    B.T = null;
    var n = w.p;
    try {
      w.p = 2, ho(l, t, e, a);
    } finally {
      w.p = n, B.T = u;
    }
  }
  function nh(l, t, e, a) {
    var u = B.T;
    B.T = null;
    var n = w.p;
    try {
      w.p = 8, ho(l, t, e, a);
    } finally {
      w.p = n, B.T = u;
    }
  }
  function ho(l, t, e, a) {
    if (fu) {
      var u = go(a);
      if (u === null)
        Wf(
          l,
          t,
          a,
          Uc,
          e
        ), wd(l, a);
      else if (ih(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (wd(l, a), t & 4 && -1 < ch.indexOf(l)) {
        for (; u !== null; ) {
          var n = _a(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var c = We(n.pendingLanes);
                  if (c !== 0) {
                    var i = n;
                    for (i.pendingLanes |= 2, i.entangledLanes |= 2; c; ) {
                      var o = 1 << 31 - gt(c);
                      i.entanglements[1] |= o, c &= ~o;
                    }
                    le(n), (ml & 6) === 0 && (hc = yt() + 500, Fu(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = ta(n, 2), i !== null && vt(i, n, 2), bc(), yo(n, 2);
            }
          if (n = go(a), n === null && Wf(
            l,
            t,
            a,
            Uc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Wf(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function go(l) {
    return l = li(l), Eo(l);
  }
  var Uc = null;
  function Eo(l) {
    if (Uc = null, l = ke(l), l !== null) {
      var t = p(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = L(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = tl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Uc = l, null;
  }
  function Kd(l) {
    switch (l) {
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
          case Mo:
            return 2;
          case Uo:
            return 8;
          case rn:
          case b0:
            return 32;
          case Ro:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var bo = !1, Ve = null, Le = null, Ke = null, en = /* @__PURE__ */ new Map(), an = /* @__PURE__ */ new Map(), we = [], ch = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function wd(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ve = null;
        break;
      case "dragenter":
      case "dragleave":
        Le = null;
        break;
      case "mouseover":
      case "mouseout":
        Ke = null;
        break;
      case "pointerover":
      case "pointerout":
        en.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        an.delete(t.pointerId);
    }
  }
  function un(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = _a(t), t !== null && Vd(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function ih(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ve = un(
          Ve,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Le = un(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Ke = un(
          Ke,
          l,
          t,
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
            l,
            t,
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
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Jd(l) {
    var t = ke(l.target);
    if (t !== null) {
      var e = p(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = L(e), t !== null) {
            l.blockedOn = t, Xo(l.priority, function() {
              Ld(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = tl(e), t !== null) {
            l.blockedOn = t, Xo(l.priority, function() {
              Ld(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Rc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = go(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        Pc = a, e.target.dispatchEvent(a), Pc = null;
      } else
        return t = _a(e), t !== null && Vd(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function Fd(l, t, e) {
    Rc(l) && e.delete(t);
  }
  function fh() {
    bo = !1, Ve !== null && Rc(Ve) && (Ve = null), Le !== null && Rc(Le) && (Le = null), Ke !== null && Rc(Ke) && (Ke = null), en.forEach(Fd), an.forEach(Fd);
  }
  function Hc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, bo || (bo = !0, T.unstable_scheduleCallback(
      T.unstable_NormalPriority,
      fh
    )));
  }
  var qc = null;
  function $d(l) {
    qc !== l && (qc = l, T.unstable_scheduleCallback(
      T.unstable_NormalPriority,
      function() {
        qc === l && (qc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (Eo(a || e) === null)
              continue;
            break;
          }
          var n = _a(e);
          n !== null && (l.splice(t, 3), t -= 3, Ii(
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
  function ou(l) {
    function t(o) {
      return Hc(o, l);
    }
    Ve !== null && Hc(Ve, l), Le !== null && Hc(Le, l), Ke !== null && Hc(Ke, l), en.forEach(t), an.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var a = we[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      Jd(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[ot] || null;
        if (typeof n == "function")
          c || $d(e);
        else if (c) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[ot] || null)
              i = c.formAction;
            else if (Eo(u) !== null) continue;
          } else i = c.action;
          typeof i == "function" ? e[a + 1] = i : (e.splice(a, 3), a -= 3), $d(e);
        }
      }
  }
  function Wd() {
    function l(n) {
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
    function t() {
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
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function So(l) {
    this._internalRoot = l;
  }
  Bc.prototype.render = So.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(y(409));
    var e = t.current, a = zt();
    xd(e, a, l, t, null, null);
  }, Bc.prototype.unmount = So.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      xd(l.current, 2, null, l, null, null), bc(), t[Ta] = null;
    }
  };
  function Bc(l) {
    this._internalRoot = l;
  }
  Bc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = jo();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && Jd(l);
    }
  };
  var kd = A.version;
  if (kd !== "19.3.0")
    throw Error(
      y(
        527,
        kd,
        "19.3.0"
      )
    );
  w.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(y(188)) : (l = Object.keys(l).join(","), Error(y(268, l)));
    return l = $(t), l = l !== null ? H(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var oh = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: B,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yc.isDisabled && Yc.supportsFiber)
      try {
        mu = Yc.inject(
          oh
        ), ht = Yc;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!x(l)) throw Error(y(299));
    var e = !1, a = "", u = Qs, n = xs, c = Zs;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = Xd(
      l,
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
      Wd
    ), l[Ta] = t.current, $f(l), new So(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!x(l)) throw Error(y(299));
    var a = !1, u = "", n = Qs, c = xs, i = Zs, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = Xd(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      o,
      n,
      c,
      i,
      Wd
    ), t.context = Qd(null), e = t.current, a = zt(), a = Jc(a), u = Me(a), u.callback = null, Ue(e, u, a), e = a, t.current.lanes = e, vu(t, e), le(t), l[Ta] = t.current, $f(l), new Bc(t);
  }, nn.version = "19.3.0", nn;
}
var n0;
function gh() {
  if (n0) return _o.exports;
  n0 = 1;
  function T() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T);
      } catch (A) {
        console.error(A);
      }
  }
  return T(), _o.exports = hh(), _o.exports;
}
var Eh = gh(), bh = d0();
const c0 = /* @__PURE__ */ new Set(["/dashboard", "/personality", "/providers", "/upload", "/chat", "/admin"]);
function i0(T) {
  const A = T.target.closest?.("a[href]");
  return !A || A.origin !== location.origin || A.target || A.hash || A.hasAttribute("download") ? null : A;
}
async function f0(T, A) {
  const C = await fetch(T, { signal: A, headers: { "X-Page-Data": "1" }, cache: "no-store", redirect: "error" });
  if (!C.ok || C.redirected) throw new Error("Use browser navigation");
  return C.json();
}
function Sh(T) {
  const [A, C] = Sl.useState(T), [y, x] = Sl.useState(!1);
  return Sl.useEffect(() => {
    let p, L;
    function tl() {
      L?.controller.abort(), L = void 0;
    }
    function fl(G) {
      const P = i0(G);
      if (!P || !["/providers", "/personality"].includes(P.pathname) || P.href === location.href || p || !T.currentUser || L?.url === P.href && L.expires > Date.now()) return;
      tl();
      const U = new AbortController();
      L = { url: P.href, controller: U, expires: Date.now() + 4e3, data: f0(P.href, U.signal).catch(() => null) };
    }
    function $() {
      p?.abort(), tl(), x(!0);
    }
    async function H(G, P) {
      p?.abort();
      const U = L?.url === G && L.expires > Date.now() ? L : null;
      U || tl();
      const Tl = U?.controller || new AbortController();
      p = Tl, x(!0), L = void 0;
      try {
        const Hl = U ? await U.data : null;
        if (Tl.signal.aborted) return;
        const Zl = Hl || await f0(G, Tl.signal);
        if (Tl.signal.aborted) return;
        P && history.pushState(null, "", G), document.title = Zl.title, bh.flushSync(() => {
          C(Zl), x(!1);
        }), window.scrollTo(0, 0), document.querySelector("main")?.focus({ preventScroll: !0 });
      } catch {
        Tl.signal.aborted || location.assign(G);
      } finally {
        p === Tl && (p = void 0);
      }
    }
    function b(G) {
      if (G.defaultPrevented || G.button !== 0 || G.ctrlKey || G.shiftKey || G.altKey || G.metaKey) return;
      const P = i0(G);
      if (P) {
        if (!T.currentUser || !c0.has(P.pathname)) return $();
        G.preventDefault(), P.href !== location.href ? H(P.href, !0) : dl();
      }
    }
    function q(G) {
      !G.defaultPrevented && !G.target.target && $();
    }
    function F() {
      c0.has(location.pathname) ? H(location.href, !1) : location.reload();
    }
    function dl() {
      p?.abort(), p = void 0, tl(), x(!1);
    }
    const Cl = { click: b, submit: q, pointerover: fl, focusin: fl, popstate: F, pageshow: dl, pagehide: dl };
    document.addEventListener("visibilitychange", tl);
    for (const [G, P] of Object.entries(Cl)) window.addEventListener(G, P);
    return () => {
      p?.abort(), tl(), document.removeEventListener("visibilitychange", tl);
      for (const [G, P] of Object.entries(Cl)) window.removeEventListener(G, P);
    };
  }, [T]), [A, y];
}
function ru() {
  return /* @__PURE__ */ f.createElement("span", { "aria-hidden": "true", className: "loading-wheel" });
}
function Fe({ href: T, children: A }) {
  const C = window.location.pathname === T;
  return /* @__PURE__ */ f.createElement("a", { href: T, className: C ? "active" : void 0, "aria-current": C ? "page" : void 0 }, A);
}
function Th({ loading: T, currentUser: A, flashes: C = [], children: y }) {
  const x = A ? "/dashboard" : "/login";
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("header", { className: "site-header" }, /* @__PURE__ */ f.createElement("div", { className: "container" }, /* @__PURE__ */ f.createElement("div", { className: "masthead-meta", "aria-label": "Project edition metadata" }, /* @__PURE__ */ f.createElement("span", null, "Sketchbook build"), /* @__PURE__ */ f.createElement("span", null, "FastAPI · React"), /* @__PURE__ */ f.createElement("span", null, "Personal AI workspace")), /* @__PURE__ */ f.createElement("div", { className: "nav-row" }, /* @__PURE__ */ f.createElement("a", { className: "brand", href: x }, /* @__PURE__ */ f.createElement("span", { className: "brand-kicker" }, "Personal Knowledge Notes"), /* @__PURE__ */ f.createElement("span", { className: "brand-title" }, "RAG Bot Builder")), /* @__PURE__ */ f.createElement("nav", { className: "nav-links", "aria-label": "Primary navigation" }, A ? /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(Fe, { href: "/dashboard" }, "Dashboard"), /* @__PURE__ */ f.createElement(Fe, { href: "/personality" }, "Personality"), /* @__PURE__ */ f.createElement(Fe, { href: "/providers" }, "Providers"), /* @__PURE__ */ f.createElement(Fe, { href: "/upload" }, "Upload"), /* @__PURE__ */ f.createElement(Fe, { href: "/chat" }, "Chat"), A.role === "admin" && /* @__PURE__ */ f.createElement(Fe, { href: "/admin" }, "Admin"), /* @__PURE__ */ f.createElement("a", { href: "/logout" }, "Logout")) : /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(Fe, { href: "/login" }, "Login"), /* @__PURE__ */ f.createElement(Fe, { href: "/signup" }, "Signup")))))), T && /* @__PURE__ */ f.createElement("div", { role: "status", className: "page-loading" }, /* @__PURE__ */ f.createElement(ru, null), "Loading…"), /* @__PURE__ */ f.createElement("main", { className: "container page-shell", tabIndex: -1, "aria-busy": T, inert: T }, C.length > 0 && /* @__PURE__ */ f.createElement("section", { className: "flash-stack", "aria-live": "polite" }, C.map(([p, L], tl) => /* @__PURE__ */ f.createElement("div", { className: `flash flash-${p}`, key: `${p}-${tl}` }, L))), y));
}
function _h() {
  return /* @__PURE__ */ f.createElement("section", { className: "auth-shell" }, /* @__PURE__ */ f.createElement("div", { className: "card narrow-card" }, /* @__PURE__ */ f.createElement("h1", { className: "auth-title" }, "Welcome back."), /* @__PURE__ */ f.createElement("p", { className: "muted auth-subtitle" }, "Sign in to your personal AI workspace."), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/login", className: "stack-form" }, /* @__PURE__ */ f.createElement("label", null, "Email", /* @__PURE__ */ f.createElement("input", { type: "email", name: "email", required: !0, autoComplete: "email", placeholder: "you@example.com" })), /* @__PURE__ */ f.createElement("label", null, "Password", /* @__PURE__ */ f.createElement("input", { type: "password", name: "password", required: !0, autoComplete: "current-password", placeholder: "••••••••" })), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Login →")), /* @__PURE__ */ f.createElement("p", { className: "inline-note auth-note" }, "Need a test account? ", /* @__PURE__ */ f.createElement("a", { href: "/signup" }, "Create one"), ".")));
}
function Nh() {
  return /* @__PURE__ */ f.createElement("section", { className: "auth-shell" }, /* @__PURE__ */ f.createElement("div", { className: "card narrow-card" }, /* @__PURE__ */ f.createElement("h1", { className: "auth-title" }, "Create account."), /* @__PURE__ */ f.createElement("p", { className: "muted auth-subtitle" }, "Set up your personal AI knowledge base."), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/signup", className: "stack-form" }, /* @__PURE__ */ f.createElement("label", null, "Email", /* @__PURE__ */ f.createElement("input", { type: "email", name: "email", required: !0, autoComplete: "email", placeholder: "you@example.com" })), /* @__PURE__ */ f.createElement("label", null, "Password", /* @__PURE__ */ f.createElement("input", { type: "password", name: "password", required: !0, autoComplete: "new-password", placeholder: "Choose a strong password" })), /* @__PURE__ */ f.createElement("label", null, "Confirm Password", /* @__PURE__ */ f.createElement("input", { type: "password", name: "confirm_password", required: !0, autoComplete: "new-password", placeholder: "Repeat password" })), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Create Account →")), /* @__PURE__ */ f.createElement("p", { className: "inline-note auth-note" }, "Already have an account? ", /* @__PURE__ */ f.createElement("a", { href: "/login" }, "Login"), ".")));
}
function v0({ message: T }) {
  const A = T.role === "user" ? "user" : "assistant", C = A === "user" ? "User" : "Assistant";
  return /* @__PURE__ */ f.createElement("div", { className: `chat-bubble ${A}` }, /* @__PURE__ */ f.createElement("strong", null, C), /* @__PURE__ */ f.createElement("p", null, T.content));
}
function zh({ profile: T, providers: A, documents: C = [], messages: y = [] }) {
  return /* @__PURE__ */ f.createElement("div", { className: "dashboard-fit" }, /* @__PURE__ */ f.createElement("section", { className: "page-header dashboard-header section-row" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Dashboard"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Your RAG workspace — personality, providers, knowledge base, and chat history.")), /* @__PURE__ */ f.createElement("a", { className: "button-link", href: "/chat" }, "Open Chat →")), /* @__PURE__ */ f.createElement("section", { className: "dashboard-metrics" }, /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ f.createElement("h2", null, "Files"), /* @__PURE__ */ f.createElement("p", { className: "metric" }, C.length), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Indexed source documents.")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ f.createElement("h2", null, "Messages"), /* @__PURE__ */ f.createElement("p", { className: "metric" }, y.length), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Recent records for this account.")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ f.createElement("h2", null, "Mode"), /* @__PURE__ */ f.createElement("p", { className: "compact-mode-line" }, /* @__PURE__ */ f.createElement("strong", null, A.chat_provider), " ", /* @__PURE__ */ f.createElement("span", { className: "muted" }, "chat")), /* @__PURE__ */ f.createElement("p", { className: "compact-text" }, /* @__PURE__ */ f.createElement("strong", null, A.embedding_provider), " ", /* @__PURE__ */ f.createElement("span", { className: "muted" }, "embed")))), /* @__PURE__ */ f.createElement("section", { className: "dashboard-details" }, /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ f.createElement("h2", null, "Bot Personality"), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Name:"), " ", T.bot_name), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Tone:"), " ", T.tone || "Not set"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, T.description || "No description set."), /* @__PURE__ */ f.createElement("a", { className: "button-link btn-secondary", href: "/personality" }, "Edit Personality")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ f.createElement("h2", null, "Providers"), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Chat:"), " ", A.chat_provider, " / ", A.chat_model), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Embedding:"), " ", A.embedding_provider, " / ", A.embedding_model), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Chat and embeddings are configured separately."), /* @__PURE__ */ f.createElement("a", { className: "button-link btn-secondary", href: "/providers" }, "Edit Providers")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card knowledge-card" }, /* @__PURE__ */ f.createElement("div", { className: "section-row compact-section-row" }, /* @__PURE__ */ f.createElement("h2", null, "Knowledge Base"), /* @__PURE__ */ f.createElement("a", { href: "/upload" }, "Upload files →")), C.length ? /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "File"), /* @__PURE__ */ f.createElement("th", null, "Type"), /* @__PURE__ */ f.createElement("th", null, "Chunks"))), /* @__PURE__ */ f.createElement("tbody", null, C.map((x) => /* @__PURE__ */ f.createElement("tr", { key: x.id }, /* @__PURE__ */ f.createElement("td", null, x.original_filename), /* @__PURE__ */ f.createElement("td", null, x.file_type), /* @__PURE__ */ f.createElement("td", null, x.chunk_count))))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No files uploaded yet.")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ f.createElement("div", { className: "section-row compact-section-row" }, /* @__PURE__ */ f.createElement("h2", null, "Recent Chat"), /* @__PURE__ */ f.createElement("a", { href: "/chat" }, "Open chat →")), y.length ? /* @__PURE__ */ f.createElement("div", { className: "chat-preview" }, y.map((x) => /* @__PURE__ */ f.createElement(v0, { message: x, key: x.id ?? `${x.role}-${x.content}` }))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No chat history yet."))));
}
function ph({ profile: T }) {
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Bot Personality"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Configure how your personal assistant should behave."))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("form", { method: "post", action: "/personality", className: "stack-form" }, /* @__PURE__ */ f.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ f.createElement("label", null, "Bot Name", /* @__PURE__ */ f.createElement("input", { type: "text", name: "bot_name", defaultValue: T.bot_name, required: !0 })), /* @__PURE__ */ f.createElement("label", null, "Tone", /* @__PURE__ */ f.createElement("input", { type: "text", name: "tone", defaultValue: T.tone, placeholder: "Clear, concise, friendly" }))), /* @__PURE__ */ f.createElement("label", null, "Personality / System Prompt", /* @__PURE__ */ f.createElement("textarea", { name: "personality_prompt", rows: "3", defaultValue: T.personality_prompt, required: !0 })), /* @__PURE__ */ f.createElement("label", null, "Short Description", /* @__PURE__ */ f.createElement("textarea", { name: "description", rows: "2", defaultValue: T.description, placeholder: "What is this bot optimized for?" })), /* @__PURE__ */ f.createElement("div", { className: "form-footer-row" }, /* @__PURE__ */ f.createElement("span", { className: "muted inline-note" }, "💡 Safety & instruction rules are automatically applied to keep your bot schema clean."), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Save Personality")))));
}
const Gc = {
  chat: {
    groq: ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b", "meta-llama/llama-4-scout-17b-16e-instruct"],
    ollama: ["llama3.2", "llama3.1", "mistral", "gemma2", "phi3"],
    gemini: ["gemini-1.5-flash", "gemini-1.5-pro"],
    openrouter: ["meta-llama/llama-3.1-8b-instruct", "anthropic/claude-3.5-sonnet", "google/gemini-pro-1.5"],
    huggingface: ["meta-llama/Meta-Llama-3-8B-Instruct", "mistralai/Mistral-7B-Instruct-v0.2"]
  },
  embedding: {
    gemini: ["gemini-embedding-001", "text-embedding-004", "gemini-embedding-2"],
    huggingface: ["sentence-transformers/all-MiniLM-L6-v2", "BAAI/bge-small-en-v1.5"],
    ollama: ["nomic-embed-text", "mxbai-embed-large", "all-minilm"],
    pinecone: ["multilingual-e5-large"],
    fastembed: ["BAAI/bge-small-en-v1.5"],
    "sentence-transformers": ["all-MiniLM-L6-v2", "all-mpnet-base-v2"]
  }
}, o0 = {
  "llama-3.3-70b-versatile": "openai/gpt-oss-120b",
  "llama-3.1-8b-instant": "openai/gpt-oss-20b",
  "gemma2-9b-it": "openai/gpt-oss-20b",
  "llama3-8b-8192": "openai/gpt-oss-20b",
  "llama3-70b-8192": "openai/gpt-oss-120b"
};
function r0({ name: T, label: A }) {
  return /* @__PURE__ */ f.createElement("div", { style: { marginTop: -6, marginBottom: 12 } }, /* @__PURE__ */ f.createElement("label", { style: { fontSize: "0.85rem", fontWeight: "normal", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: T, value: "1" }), " ", A));
}
function Oh({ providers: T, chat_providers: A, embedding_providers: C }) {
  const [y, x] = Sl.useState(T.chat_provider), [p, L] = Sl.useState(o0[T.chat_model] || T.chat_model), [tl, fl] = Sl.useState(T.embedding_provider), [$, H] = Sl.useState(o0[T.embedding_model] || T.embedding_model), [b, q] = Sl.useState(!1), [F, dl] = Sl.useState(null), Cl = Sl.useMemo(() => s0(Gc.chat[y], p), [y, p]), G = Sl.useMemo(() => s0(Gc.embedding[tl], $), [tl, $]);
  async function P() {
    q(!0), dl({ kind: "pending", text: "Contacting provider API..." });
    try {
      const U = await fetch("/providers/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_provider: y,
          chat_model: p,
          chat_api_key: document.getElementById("chat_api_key")?.value || ""
        })
      }), Tl = await U.json();
      dl({ kind: U.ok && Tl.ok ? "success" : "error", text: `${U.ok && Tl.ok ? "✓" : "✗"} ${Tl.message || "Connection test failed."}` });
    } catch (U) {
      dl({ kind: "error", text: `✗ Request failed: ${U.message}` });
    } finally {
      q(!1);
    }
  }
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Providers"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Choose separate providers for generation and embeddings. API keys stay server-side only."))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("details", { className: "info-box-details" }, /* @__PURE__ */ f.createElement("summary", null, "💡 View API Key & Pricing Links"), /* @__PURE__ */ f.createElement("div", { className: "info-box", style: { marginTop: 10, marginBottom: 0 } }, /* @__PURE__ */ f.createElement("strong", null, "Pricing Tiers & API Keys:"), /* @__PURE__ */ f.createElement("ul", null, /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Groq:"), " Free beta tier available. ", /* @__PURE__ */ f.createElement("a", { href: "https://console.groq.com/keys", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Gemini:"), " Generous free tier available. ", /* @__PURE__ */ f.createElement("a", { href: "https://aistudio.google.com/app/apikey", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Pinecone:"), " Free starter index, paid for scale. ", /* @__PURE__ */ f.createElement("a", { href: "https://app.pinecone.io/", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Ollama:"), " 100% Free and runs locally on your machine."), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "OpenRouter:"), " Pay-per-token depending on the model. ", /* @__PURE__ */ f.createElement("a", { href: "https://openrouter.ai/keys", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "HuggingFace:"), " Free inference API with rate limits. ", /* @__PURE__ */ f.createElement("a", { href: "https://huggingface.co/settings/tokens", target: "_blank", rel: "noreferrer" }, "Get API Key"))))), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/providers", className: "stack-form", style: { marginTop: 16 } }, /* @__PURE__ */ f.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ f.createElement("label", null, "Chat Provider", /* @__PURE__ */ f.createElement("select", { name: "chat_provider", value: y, onChange: (U) => {
    x(U.target.value), L(Gc.chat[U.target.value]?.[0] || "");
  }, required: !0 }, A.map((U) => /* @__PURE__ */ f.createElement("option", { value: U, key: U }, U)))), /* @__PURE__ */ f.createElement("label", null, "Chat Model", /* @__PURE__ */ f.createElement("select", { name: "chat_model", id: "chat_model", value: p, onChange: (U) => L(U.target.value), required: !0 }, Cl.map((U) => /* @__PURE__ */ f.createElement("option", { key: U, value: U }, U))))), /* @__PURE__ */ f.createElement("label", null, "Chat API Key", /* @__PURE__ */ f.createElement("input", { type: "password", id: "chat_api_key", name: "chat_api_key", placeholder: T.has_chat_api_key ? "•••••••••••••••• (leave blank to keep unchanged)" : "Enter Chat API Key (e.g. from console.groq.com/keys)" })), T.has_chat_api_key && /* @__PURE__ */ f.createElement(r0, { name: "clear_chat_key", label: "Clear saved API key" }), /* @__PURE__ */ f.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ f.createElement("label", null, "Embedding Provider", /* @__PURE__ */ f.createElement("select", { name: "embedding_provider", value: tl, onChange: (U) => {
    fl(U.target.value), H(Gc.embedding[U.target.value]?.[0] || "");
  }, required: !0 }, C.map((U) => /* @__PURE__ */ f.createElement("option", { value: U, key: U }, U)))), /* @__PURE__ */ f.createElement("label", null, "Embedding Model", /* @__PURE__ */ f.createElement("select", { name: "embedding_model", id: "embedding_model", value: $, onChange: (U) => H(U.target.value), required: !0 }, G.map((U) => /* @__PURE__ */ f.createElement("option", { key: U, value: U }, U))))), /* @__PURE__ */ f.createElement("label", null, "Embedding API Key", /* @__PURE__ */ f.createElement("input", { type: "password", id: "embedding_api_key", name: "embedding_api_key", placeholder: T.has_embedding_api_key ? "•••••••••••••••• (leave blank to keep unchanged)" : "Enter Embedding API Key (e.g. from aistudio.google.com)" })), T.has_embedding_api_key && /* @__PURE__ */ f.createElement(r0, { name: "clear_embedding_key", label: "Clear saved API key" }), /* @__PURE__ */ f.createElement("div", { className: "form-footer-row", style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 } }, /* @__PURE__ */ f.createElement("span", { className: "muted inline-note" }, "💡 Chunking uses LangChain `RecursiveCharacterTextSplitter`, not the selected model provider."), /* @__PURE__ */ f.createElement("div", { style: { display: "flex", gap: 10, alignItems: "center" } }, /* @__PURE__ */ f.createElement("button", { type: "button", id: "test-provider-btn", className: "btn-secondary", style: { padding: "10px 16px" }, onClick: P, disabled: b }, b ? /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(ru, null), "Testing…") : "Test Chat Connection"), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Save Provider Settings"))), F && /* @__PURE__ */ f.createElement("div", { id: "test-result-box", role: "status", style: { marginTop: 14, padding: "12px 16px", borderRadius: "var(--r-sm)", border: "2px solid", fontSize: "0.9rem", backgroundColor: Oo[F.kind].background, borderColor: Oo[F.kind].border, color: Oo[F.kind].color } }, F.text))));
}
function s0(T = [], A) {
  return A && !T.includes(A) ? [A, ...T] : T;
}
const Oo = {
  pending: { background: "#EFF6FF", border: "#3B82F6", color: "#1E3A8A" },
  success: { background: "#ECFDF5", border: "#10B981", color: "#065F46" },
  error: { background: "#FEF2F2", border: "#EF4444", color: "#991B1B" }
}, Ah = {
  QUEUED: "Queued",
  EXTRACTING: "Extracting text",
  CHUNKING: "Chunking",
  EMBEDDING: "Generating embeddings",
  INDEXING: "Indexing",
  READY: "Ready",
  FAILED: "Failed"
}, m0 = (T) => T.status === "READY" || T.status === "FAILED";
function Dh(T, A, C) {
  return new Promise((y, x) => {
    const p = new XMLHttpRequest();
    C(p), p.open("POST", "/api/documents/upload"), p.responseType = "json", p.upload.onprogress = (tl) => {
      tl.lengthComputable && A(Math.round(100 * tl.loaded / tl.total));
    }, p.onload = () => {
      p.status >= 200 && p.status < 300 && p.response?.job ? y(p.response) : x(new Error(p.response?.error || "Could not upload this document."));
    }, p.onerror = () => x(new Error("Connection lost. You can submit the same file again.")), p.onabort = () => x(new Error("Upload cancelled."));
    const L = new FormData();
    L.append("document", T), p.send(L);
  });
}
function Ch({ documents: T = [], jobs: A = [], asyncEnabled: C = !1, maxSizeMb: y = 5 }) {
  const [x, p] = Sl.useState(() => Object.fromEntries(A.map((M) => [M.job_id, M]))), [L, tl] = Sl.useState(null), [fl, $] = Sl.useState(""), [H, b] = Sl.useState([]), [q, F] = Sl.useState(""), [dl, Cl] = Sl.useState(null), G = Sl.useRef(null), P = Object.values(x).filter((M) => !m0(M)).map((M) => M.job_id).sort().join(",");
  Sl.useEffect(() => () => G.current?.abort(), []), Sl.useEffect(() => {
    if (!P) return;
    let M;
    const Y = new AbortController(), W = async () => {
      let zl = 2e3;
      try {
        for (const pl of P.split(",")) {
          const ql = await fetch("/api/documents/jobs/" + pl, { signal: Y.signal });
          if (ql.status === 404) {
            p((ft) => Object.fromEntries(Object.entries(ft).filter(([te]) => te !== pl)));
            continue;
          }
          if (!ql.ok) throw new Error(ql.status === 401 ? "Session expired. Sign in to see updates." : "Status updates interrupted. Reconnecting…");
          const { job: Ml } = await ql.json();
          if (Y.signal.aborted) return;
          p((ft) => ft[pl]?.updated_at > Ml.updated_at ? ft : { ...ft, [pl]: Ml }), Ml.status === "READY" && $(Ml.filename + " is ready to use in chat.");
        }
        F("");
      } catch (pl) {
        if (Y.signal.aborted) return;
        F(pl.message), zl = 6e3;
      }
      Y.signal.aborted || (M = setTimeout(W, zl));
    };
    return M = setTimeout(W, 500), () => {
      Y.abort(), clearTimeout(M);
    };
  }, [P]);
  async function U(M) {
    if (!C) {
      tl({ name: "Indexing document" });
      return;
    }
    M.preventDefault();
    const Y = M.currentTarget, W = Array.from(Y.elements.document.files);
    $(""), b([]);
    for (const zl of W) {
      if (!Y.isConnected) break;
      if (zl.size > y * 1024 * 1024) {
        b((pl) => [...pl, zl.name + " exceeds the file size limit."]);
        continue;
      }
      tl({ name: zl.name, percent: null });
      try {
        const pl = await Dh(zl, (Ml) => tl({ name: zl.name, percent: Ml }), (Ml) => {
          G.current = Ml;
        }), ql = pl.job;
        p((Ml) => ({ ...Ml, [ql.job_id]: ql })), pl.duplicate && $(zl.name + " is already in your knowledge base.");
      } catch (pl) {
        b((ql) => [...ql, zl.name + " — " + pl.message]);
      }
    }
    Y.reset(), tl(null), G.current = null;
  }
  async function Tl(M) {
    Cl(M.job_id), b([]);
    try {
      const Y = await fetch("/api/documents/jobs/" + M.job_id + "/retry", { method: "POST" }), W = await Y.json();
      if (!Y.ok) throw new Error(W.error || "Retry failed.");
      p((zl) => ({ ...zl, [M.job_id]: W.job })), $(M.filename + " queued for another attempt.");
    } catch (Y) {
      b([Y.message]);
    } finally {
      Cl(null);
    }
  }
  const Hl = new Set(A.map((M) => M.document_id)), Zl = new Map(T.filter((M) => !Hl.has(M.id)).map((M) => [M.id, M]));
  for (const M of Object.values(x)) Zl.set(M.document_id, {
    id: M.document_id,
    original_filename: M.filename,
    file_type: M.file_type,
    chunk_count: M.chunk_count,
    job: M
  });
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header section-row" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Knowledge Base"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Upload PDF, TXT, or DOCX files for your bot."), /* @__PURE__ */ f.createElement("p", { className: "limit-warning inline-limit" }, "Account limit: ", /* @__PURE__ */ f.createElement("strong", null, "2 documents · ", y, " MB per file."))), /* @__PURE__ */ f.createElement("form", { action: "/upload/clear", method: "post", onSubmit: (M) => {
    window.confirm("Clear the entire knowledge base?") || M.preventDefault();
  } }, /* @__PURE__ */ f.createElement("button", { className: "danger-button" }, "Clear Knowledge Base"))), /* @__PURE__ */ f.createElement("div", { className: "grid two-col upload-grid", style: { alignItems: "start" } }, /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", { className: "heading-spaced" }, "Upload Document", C ? "s" : ""), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/upload", encType: "multipart/form-data", className: "stack-form", onSubmit: U }, /* @__PURE__ */ f.createElement("label", null, "Document", C ? "s" : "", /* @__PURE__ */ f.createElement("input", { type: "file", name: "document", accept: ".pdf,.txt,.docx", multiple: C, required: !0 })), /* @__PURE__ */ f.createElement("button", { disabled: !!L }, L && /* @__PURE__ */ f.createElement(ru, null), L ? C ? "Uploading…" : "Indexing…" : "Upload and Index →")), C && L && /* @__PURE__ */ f.createElement("p", { role: "status" }, "Uploading ", L.name, " ", L.percent != null && L.percent + "%"), /* @__PURE__ */ f.createElement("div", { "aria-live": "polite" }, fl && /* @__PURE__ */ f.createElement("p", null, fl), q && /* @__PURE__ */ f.createElement("p", null, q)), H.map((M, Y) => /* @__PURE__ */ f.createElement("p", { role: "alert", key: Y }, M))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", { className: "heading-spaced" }, "Uploaded Files"), Zl.size ? /* @__PURE__ */ f.createElement("div", { style: { overflowX: "auto" } }, /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "Filename"), /* @__PURE__ */ f.createElement("th", null, C ? "Status" : "Type"), /* @__PURE__ */ f.createElement("th", null, "Chunks"), /* @__PURE__ */ f.createElement("th", null, "Action"))), /* @__PURE__ */ f.createElement("tbody", null, Array.from(Zl.values()).map((M) => /* @__PURE__ */ f.createElement("tr", { key: M.id }, /* @__PURE__ */ f.createElement("td", { style: { overflowWrap: "anywhere" } }, M.original_filename), /* @__PURE__ */ f.createElement("td", null, /* @__PURE__ */ f.createElement("span", null, M.job && !m0(M.job) && /* @__PURE__ */ f.createElement(ru, null), C ? Ah[M.job?.status || "READY"] : M.file_type), M.job?.error_message && /* @__PURE__ */ f.createElement("p", null, M.job.error_message)), /* @__PURE__ */ f.createElement("td", null, M.chunk_count || "—"), /* @__PURE__ */ f.createElement("td", null, M.job?.status === "FAILED" && M.job.error_code !== "deleting" && /* @__PURE__ */ f.createElement("button", { type: "button", disabled: !!dl, onClick: () => Tl(M.job) }, dl === M.job.job_id ? /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(ru, null), "Retrying…") : "Retry"), /* @__PURE__ */ f.createElement("form", { action: "/upload/documents/" + M.id + "/delete", method: "post", className: "inline-form", onSubmit: (Y) => {
    window.confirm("Delete this document?") || Y.preventDefault();
  } }, /* @__PURE__ */ f.createElement("button", { className: "danger-button small-danger-button" }, "Delete")))))))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No documents uploaded yet."))));
}
async function Mh(T, A) {
  const C = T.body.getReader(), y = new TextDecoder();
  let x = "";
  try {
    for (; ; ) {
      const { value: p, done: L } = await C.read();
      if (L) throw new Error("The chat response ended early.");
      x += y.decode(p, { stream: !0 });
      const tl = x.split(`
`);
      x = tl.pop();
      for (const fl of tl) {
        const $ = JSON.parse(fl);
        if ($.error) throw new Error($.error);
        if ($.done) return $.context_count;
        $.delta && A($.delta);
      }
    }
  } finally {
    await C.cancel().catch(() => {
    }), C.releaseLock();
  }
}
function Uh({ messages: T = [], streamEnabled: A = !1 }) {
  const [C, y] = Sl.useState(T), [x, p] = Sl.useState(""), [L, tl] = Sl.useState(!1), [fl, $] = Sl.useState(""), H = Sl.useRef(null), b = Sl.useRef(null);
  Sl.useEffect(() => {
    H.current && (H.current.scrollTop = H.current.scrollHeight);
  }, [C]);
  async function q(F) {
    F.preventDefault();
    const dl = x.trim();
    if (!dl || L) return;
    y((U) => [...U, { role: "user", content: dl }]), p(""), tl(!0), $("Retrieving context...");
    const Cl = new AbortController(), G = window.setTimeout(() => Cl.abort(), A ? 55e3 : 12e3);
    let P = !1;
    try {
      const U = await fetch("/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...A ? { Accept: "application/x-ndjson" } : {}
        },
        body: JSON.stringify({ message: dl }),
        signal: Cl.signal
      });
      if (U.ok && U.headers.get("content-type")?.startsWith("application/x-ndjson")) {
        let Hl = "";
        const Zl = await Mh(U, (M) => {
          Hl += M;
          const Y = P, W = { role: "assistant", content: Hl };
          P = !0, y((zl) => Y ? [...zl.slice(0, -1), W] : [...zl, W]), $("Generating response…");
        });
        $(`${Zl} context chunk(s) used.`);
        return;
      }
      const Tl = await U.json();
      if (!U.ok || !Tl.ok) throw new Error(Tl.error || "Chat request failed.");
      y((Hl) => [...Hl, { role: "assistant", content: Tl.answer }]), $(`${Tl.context_count} context chunk(s) used.`);
    } catch (U) {
      const Tl = U.name === "AbortError" ? "The request took too long for the serverless time budget. Try a shorter question or use a faster provider." : U.message;
      y((Hl) => [
        ...P ? Hl.slice(0, -1) : Hl,
        { role: "assistant", content: `Error: ${Tl}` }
      ]), $("Chat failed.");
    } finally {
      window.clearTimeout(G), tl(!1), b.current?.focus();
    }
  }
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header section-row" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Chat"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Ask questions against your bot personality and knowledge base."), /* @__PURE__ */ f.createElement("p", { className: "limit-warning inline-limit" }, "Account limit: ", /* @__PURE__ */ f.createElement("strong", null, "5 messages max."))), /* @__PURE__ */ f.createElement("form", { action: "/chat/clear", method: "post", onSubmit: (F) => {
    window.confirm("Clear your entire chat history?") || F.preventDefault();
  } }, /* @__PURE__ */ f.createElement("button", { type: "submit", className: "danger-button" }, "Clear Chat History"))), /* @__PURE__ */ f.createElement("section", { className: "card chat-card" }, /* @__PURE__ */ f.createElement("div", { id: "chat-log", className: "chat-log", ref: H, "aria-live": "polite" }, C.length ? C.map((F, dl) => /* @__PURE__ */ f.createElement(v0, { message: F, key: F.id ?? `${F.role}-${dl}` })) : /* @__PURE__ */ f.createElement("div", { className: "chat-bubble assistant" }, /* @__PURE__ */ f.createElement("strong", null, "Assistant"), /* @__PURE__ */ f.createElement("p", null, "No messages yet. Upload documents, then ask a question."))), /* @__PURE__ */ f.createElement("form", { id: "chat-form", className: "chat-form", action: "/chat/send", method: "post", onSubmit: q }, /* @__PURE__ */ f.createElement("div", { className: "chat-input-row" }, /* @__PURE__ */ f.createElement("textarea", { id: "chat-input", name: "message", ref: b, rows: "2", maxLength: "280", placeholder: "Ask a question. Enter sends, Shift+Enter adds a line.", required: !0, value: x, disabled: L, onChange: (F) => p(F.target.value), onKeyDown: (F) => {
    F.key === "Enter" && !F.shiftKey && (F.preventDefault(), F.currentTarget.form?.requestSubmit());
  } }), /* @__PURE__ */ f.createElement("button", { type: "submit", disabled: L }, L ? /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(ru, null), "Sending…") : "Send →")), /* @__PURE__ */ f.createElement("div", { className: "chat-actions" }, /* @__PURE__ */ f.createElement("span", { id: "chat-status", className: "muted", "aria-live": "polite" }, fl)))));
}
function Rh({ users: T = [], user_count: A = 0, documents: C = [], provider_overview: y = [], health: x = {} }) {
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Admin Dashboard"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Review users, uploads, provider selections, and basic app health."))), /* @__PURE__ */ f.createElement("section", { className: "grid three-col" }, /* @__PURE__ */ f.createElement("article", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "User Count"), /* @__PURE__ */ f.createElement("p", { className: "metric" }, A)), /* @__PURE__ */ f.createElement("article", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Database"), /* @__PURE__ */ f.createElement("p", null, x.sqlite?.message)), /* @__PURE__ */ f.createElement("article", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Pinecone / Uploads"), /* @__PURE__ */ f.createElement("p", null, x.pinecone?.message), /* @__PURE__ */ f.createElement("p", null, x.uploads?.message))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Users"), /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "Email"), /* @__PURE__ */ f.createElement("th", null, "Role"), /* @__PURE__ */ f.createElement("th", null, "Created"), /* @__PURE__ */ f.createElement("th", null, "Action"))), /* @__PURE__ */ f.createElement("tbody", null, T.map((p) => /* @__PURE__ */ f.createElement("tr", { key: p.id }, /* @__PURE__ */ f.createElement("td", null, p.email), /* @__PURE__ */ f.createElement("td", null, p.role), /* @__PURE__ */ f.createElement("td", null, p.created_at), /* @__PURE__ */ f.createElement("td", null, p.role !== "admin" ? /* @__PURE__ */ f.createElement("form", { method: "post", action: `/admin/users/${p.id}/delete` }, /* @__PURE__ */ f.createElement("button", { type: "submit", className: "danger-button" }, "Delete Test User")) : /* @__PURE__ */ f.createElement("span", { className: "muted" }, "Protected"))))))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Provider Overview"), /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "User"), /* @__PURE__ */ f.createElement("th", null, "Chat"), /* @__PURE__ */ f.createElement("th", null, "Embedding"), /* @__PURE__ */ f.createElement("th", null, "Chat Key"), /* @__PURE__ */ f.createElement("th", null, "Embedding Key"))), /* @__PURE__ */ f.createElement("tbody", null, y.map((p, L) => /* @__PURE__ */ f.createElement("tr", { key: `${p.email}-${L}` }, /* @__PURE__ */ f.createElement("td", null, p.email), /* @__PURE__ */ f.createElement("td", null, p.chat_provider || "Not set", " / ", p.chat_model || "Not set"), /* @__PURE__ */ f.createElement("td", null, p.embedding_provider || "Not set", " / ", p.embedding_model || "Not set"), /* @__PURE__ */ f.createElement("td", null, p.chat_api_key_masked), /* @__PURE__ */ f.createElement("td", null, p.embedding_api_key_masked)))))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Uploaded File Metadata"), C.length ? /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "User"), /* @__PURE__ */ f.createElement("th", null, "Filename"), /* @__PURE__ */ f.createElement("th", null, "Type"), /* @__PURE__ */ f.createElement("th", null, "Namespace"), /* @__PURE__ */ f.createElement("th", null, "Chunks"), /* @__PURE__ */ f.createElement("th", null, "Action"))), /* @__PURE__ */ f.createElement("tbody", null, C.map((p) => /* @__PURE__ */ f.createElement("tr", { key: p.id }, /* @__PURE__ */ f.createElement("td", null, p.email), /* @__PURE__ */ f.createElement("td", null, p.original_filename), /* @__PURE__ */ f.createElement("td", null, p.file_type), /* @__PURE__ */ f.createElement("td", null, p.pinecone_namespace), /* @__PURE__ */ f.createElement("td", null, p.chunk_count), /* @__PURE__ */ f.createElement("td", null, /* @__PURE__ */ f.createElement("form", { method: "post", action: `/admin/documents/${p.id}/delete` }, /* @__PURE__ */ f.createElement("button", { type: "submit", className: "danger-button" }, "Delete Metadata"))))))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No uploaded files yet.")));
}
function Hh({ page: T, props: A }) {
  switch (T) {
    case "login":
      return /* @__PURE__ */ f.createElement(_h, null);
    case "signup":
      return /* @__PURE__ */ f.createElement(Nh, null);
    case "dashboard":
      return /* @__PURE__ */ f.createElement(zh, { ...A });
    case "personality":
      return /* @__PURE__ */ f.createElement(ph, { ...A });
    case "providers":
      return /* @__PURE__ */ f.createElement(Oh, { ...A });
    case "upload":
      return /* @__PURE__ */ f.createElement(Ch, { ...A });
    case "chat":
      return /* @__PURE__ */ f.createElement(Uh, { ...A });
    case "admin":
      return /* @__PURE__ */ f.createElement(Rh, { ...A });
    default:
      return /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h1", null, "Page not found"), /* @__PURE__ */ f.createElement("a", { href: "/dashboard" }, "Return to dashboard"));
  }
}
function qh({ bootstrap: T }) {
  const [A, C] = Sh(T), { page: y, props: x = {}, currentUser: p, flashes: L = [] } = A;
  return /* @__PURE__ */ f.createElement(Th, { loading: C, currentUser: p, flashes: L }, /* @__PURE__ */ f.createElement(Hh, { key: y, page: y, props: x }));
}
const Bh = JSON.parse(document.getElementById("app-state").textContent);
Eh.createRoot(document.getElementById("root")).render(/* @__PURE__ */ f.createElement(qh, { bootstrap: Bh }));
