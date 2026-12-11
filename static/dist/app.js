function nh(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var So = { exports: {} }, K = {};
var kd;
function ch() {
  if (kd) return K;
  kd = 1;
  var _ = /* @__PURE__ */ Symbol.for("react.transitional.element"), U = /* @__PURE__ */ Symbol.for("react.portal"), M = /* @__PURE__ */ Symbol.for("react.fragment"), y = /* @__PURE__ */ Symbol.for("react.strict_mode"), V = /* @__PURE__ */ Symbol.for("react.profiler"), p = /* @__PURE__ */ Symbol.for("react.consumer"), el = /* @__PURE__ */ Symbol.for("react.context"), gl = /* @__PURE__ */ Symbol.for("react.forward_ref"), sl = /* @__PURE__ */ Symbol.for("react.suspense"), W = /* @__PURE__ */ Symbol.for("react.memo"), H = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), B = /* @__PURE__ */ Symbol.for("react.view_transition"), w = Symbol.iterator;
  function Ol(m) {
    return m === null || typeof m != "object" ? null : (m = w && m[w] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var Ml = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, al = Object.assign, Ul = {};
  function q(m, N, j) {
    this.props = m, this.context = N, this.refs = Ul, this.updater = j || Ml;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(m, N) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, N, "setState");
  }, q.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function Yl() {
  }
  Yl.prototype = q.prototype;
  function Gl(m, N, j) {
    this.props = m, this.context = N, this.refs = Ul, this.updater = j || Ml;
  }
  var et = Gl.prototype = new Yl();
  et.constructor = Gl, al(et, q.prototype), et.isPureReactComponent = !0;
  var D = Array.isArray;
  function Y() {
  }
  var J = { H: null, A: null, T: null, S: null }, Sl = Object.prototype.hasOwnProperty;
  function Tl(m, N, j) {
    var X = j.ref;
    return {
      $$typeof: _,
      type: m,
      key: N,
      ref: X !== void 0 ? X : null,
      props: j
    };
  }
  function Rl(m, N) {
    return Tl(m.type, N, m.props);
  }
  function pl(m) {
    return typeof m == "object" && m !== null && m.$$typeof === _;
  }
  function ft(m) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(j) {
      return N[j];
    });
  }
  var te = /\/+/g;
  function Vl(m, N) {
    return typeof m == "object" && m !== null && m.key != null ? ft("" + m.key) : N.toString(36);
  }
  function O(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(Y, Y) : (m.status = "pending", m.then(
          function(N) {
            m.status === "pending" && (m.status = "fulfilled", m.value = N);
          },
          function(N) {
            m.status === "pending" && (m.status = "rejected", m.reason = N);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function Z(m, N, j, X, nl) {
    var cl = typeof m;
    (cl === "undefined" || cl === "boolean") && (m = null);
    var fl = !1;
    if (m === null) fl = !0;
    else
      switch (cl) {
        case "bigint":
        case "string":
        case "number":
          fl = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case _:
            case U:
              fl = !0;
              break;
            case H:
              return fl = m._init, Z(
                fl(m._payload),
                N,
                j,
                X,
                nl
              );
          }
      }
    if (fl)
      return nl = nl(m), fl = X === "" ? "." + Vl(m, 0) : X, D(nl) ? (j = "", fl != null && (j = fl.replace(te, "$&/") + "/"), Z(nl, N, j, "", function(ae) {
        return ae;
      })) : nl != null && (pl(nl) && (nl = Rl(
        nl,
        j + (nl.key == null || m && m.key === nl.key ? "" : ("" + nl.key).replace(
          te,
          "$&/"
        ) + "/") + fl
      )), N.push(nl)), 1;
    fl = 0;
    var R = X === "" ? "." : X + ":";
    if (D(m))
      for (var L = 0; L < m.length; L++)
        X = m[L], cl = R + Vl(X, L), fl += Z(
          X,
          N,
          j,
          cl,
          nl
        );
    else if (L = Ol(m), typeof L == "function")
      for (m = L.call(m), L = 0; !(X = m.next()).done; )
        X = X.value, cl = R + Vl(X, L++), fl += Z(
          X,
          N,
          j,
          cl,
          nl
        );
    else if (cl === "object") {
      if (typeof m.then == "function")
        return Z(
          O(m),
          N,
          j,
          X,
          nl
        );
      throw N = String(m), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return fl;
  }
  function x(m, N, j) {
    if (m == null) return m;
    var X = [], nl = 0;
    return Z(m, X, "", "", function(cl) {
      return N.call(j, cl, nl++);
    }), X;
  }
  function El(m) {
    if (m._status === -1) {
      var N = m._result, j = N();
      j.then(
        function(X) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = X, j.status === void 0 && (j.status = "fulfilled", j.value = X));
        },
        function(X) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = X, j.status === void 0 && (j.status = "rejected", j.reason = X));
        }
      ), m._status === -1 && (m._status = 0, m._result = j);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var rl = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  };
  function Bt(m) {
    var N = J.T, j = {};
    j.types = N !== null ? N.types : null, J.T = j;
    try {
      var X = m(), nl = J.S;
      nl !== null && nl(j, X), typeof X == "object" && X !== null && typeof X.then == "function" && X.then(Y, rl);
    } catch (cl) {
      rl(cl);
    } finally {
      N !== null && j.types !== null && (N.types = j.types), J.T = N;
    }
  }
  function ee(m) {
    var N = J.T;
    if (N !== null) {
      var j = N.types;
      j === null ? N.types = [m] : j.indexOf(m) === -1 && j.push(m);
    } else Bt(ee.bind(null, m));
  }
  var $e = {
    map: x,
    forEach: function(m, N, j) {
      x(
        m,
        function() {
          N.apply(this, arguments);
        },
        j
      );
    },
    count: function(m) {
      var N = 0;
      return x(m, function() {
        N++;
      }), N;
    },
    toArray: function(m) {
      return x(m, function(N) {
        return N;
      }) || [];
    },
    only: function(m) {
      if (!pl(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return K.Activity = b, K.Children = $e, K.Component = q, K.Fragment = M, K.Profiler = V, K.PureComponent = Gl, K.StrictMode = y, K.Suspense = sl, K.ViewTransition = B, K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, K.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return J.H.useMemoCache(m);
    }
  }, K.addTransitionType = ee, K.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, K.cacheSignal = function() {
    return null;
  }, K.cloneElement = function(m, N, j) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var X = al({}, m.props), nl = m.key;
    if (N != null)
      for (cl in N.key !== void 0 && (nl = "" + N.key), N)
        !Sl.call(N, cl) || cl === "key" || cl === "__self" || cl === "__source" || cl === "ref" && N.ref === void 0 || (X[cl] = N[cl]);
    var cl = arguments.length - 2;
    if (cl === 1) X.children = j;
    else if (1 < cl) {
      for (var fl = Array(cl), R = 0; R < cl; R++)
        fl[R] = arguments[R + 2];
      X.children = fl;
    }
    return Tl(m.type, nl, X);
  }, K.createContext = function(m) {
    return m = {
      $$typeof: el,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: p,
      _context: m
    }, m;
  }, K.createElement = function(m, N, j) {
    var X, nl = {}, cl = null;
    if (N != null)
      for (X in N.key !== void 0 && (cl = "" + N.key), N)
        Sl.call(N, X) && X !== "key" && X !== "__self" && X !== "__source" && (nl[X] = N[X]);
    var fl = arguments.length - 2;
    if (fl === 1) nl.children = j;
    else if (1 < fl) {
      for (var R = Array(fl), L = 0; L < fl; L++)
        R[L] = arguments[L + 2];
      nl.children = R;
    }
    if (m && m.defaultProps)
      for (X in fl = m.defaultProps, fl)
        nl[X] === void 0 && (nl[X] = fl[X]);
    return Tl(m, cl, nl);
  }, K.createRef = function() {
    return { current: null };
  }, K.forwardRef = function(m) {
    return { $$typeof: gl, render: m };
  }, K.isValidElement = pl, K.lazy = function(m) {
    return {
      $$typeof: H,
      _payload: { _status: -1, _result: m },
      _init: El
    };
  }, K.memo = function(m, N) {
    return {
      $$typeof: W,
      type: m,
      compare: N === void 0 ? null : N
    };
  }, K.startTransition = Bt, K.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, K.use = function(m) {
    return J.H.use(m);
  }, K.useActionState = function(m, N, j) {
    return J.H.useActionState(m, N, j);
  }, K.useCallback = function(m, N) {
    return J.H.useCallback(m, N);
  }, K.useContext = function(m) {
    return J.H.useContext(m);
  }, K.useDebugValue = function() {
  }, K.useDeferredValue = function(m, N) {
    return J.H.useDeferredValue(m, N);
  }, K.useEffect = function(m, N) {
    return J.H.useEffect(m, N);
  }, K.useEffectEvent = function(m) {
    return J.H.useEffectEvent(m);
  }, K.useId = function() {
    return J.H.useId();
  }, K.useImperativeHandle = function(m, N, j) {
    return J.H.useImperativeHandle(m, N, j);
  }, K.useInsertionEffect = function(m, N) {
    return J.H.useInsertionEffect(m, N);
  }, K.useLayoutEffect = function(m, N) {
    return J.H.useLayoutEffect(m, N);
  }, K.useMemo = function(m, N) {
    return J.H.useMemo(m, N);
  }, K.useOptimistic = function(m, N) {
    return J.H.useOptimistic(m, N);
  }, K.useReducer = function(m, N, j) {
    return J.H.useReducer(m, N, j);
  }, K.useRef = function(m) {
    return J.H.useRef(m);
  }, K.useState = function(m) {
    return J.H.useState(m);
  }, K.useSyncExternalStore = function(m, N, j) {
    return J.H.useSyncExternalStore(
      m,
      N,
      j
    );
  }, K.useTransition = function() {
    return J.H.useTransition();
  }, K.version = "19.3.0", K;
}
var Id;
function Ao() {
  return Id || (Id = 1, So.exports = ch()), So.exports;
}
var Al = Ao();
const f = /* @__PURE__ */ nh(Al);
var To = { exports: {} }, un = {}, _o = { exports: {} }, No = {};
var Pd;
function ih() {
  return Pd || (Pd = 1, (function(_) {
    function U(O, Z) {
      var x = O.length;
      O.push(Z);
      l: for (; 0 < x; ) {
        var El = x - 1 >>> 1, rl = O[El];
        if (0 < V(rl, Z))
          O[El] = Z, O[x] = rl, x = El;
        else break l;
      }
    }
    function M(O) {
      return O.length === 0 ? null : O[0];
    }
    function y(O) {
      if (O.length === 0) return null;
      var Z = O[0], x = O.pop();
      if (x !== Z) {
        O[0] = x;
        l: for (var El = 0, rl = O.length, Bt = rl >>> 1; El < Bt; ) {
          var ee = 2 * (El + 1) - 1, $e = O[ee], m = ee + 1, N = O[m];
          if (0 > V($e, x))
            m < rl && 0 > V(N, $e) ? (O[El] = N, O[m] = x, El = m) : (O[El] = $e, O[ee] = x, El = ee);
          else if (m < rl && 0 > V(N, x))
            O[El] = N, O[m] = x, El = m;
          else break l;
        }
      }
      return Z;
    }
    function V(O, Z) {
      var x = O.sortIndex - Z.sortIndex;
      return x !== 0 ? x : O.id - Z.id;
    }
    if (_.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      _.unstable_now = function() {
        return p.now();
      };
    } else {
      var el = Date, gl = el.now();
      _.unstable_now = function() {
        return el.now() - gl;
      };
    }
    var sl = [], W = [], H = 1, b = null, B = 3, w = !1, Ol = !1, Ml = !1, al = !1, Ul = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, Yl = typeof setImmediate < "u" ? setImmediate : null;
    function Gl(O) {
      for (var Z = M(W); Z !== null; ) {
        if (Z.callback === null) y(W);
        else if (Z.startTime <= O)
          y(W), Z.sortIndex = Z.expirationTime, U(sl, Z);
        else break;
        Z = M(W);
      }
    }
    function et(O) {
      if (Ml = !1, Gl(O), !Ol)
        if (M(sl) !== null)
          Ol = !0, D || (D = !0, pl());
        else {
          var Z = M(W);
          Z !== null && Vl(et, Z.startTime - O);
        }
    }
    var D = !1, Y = -1, J = 5, Sl = -1;
    function Tl() {
      return al ? !0 : !(_.unstable_now() - Sl < J);
    }
    function Rl() {
      if (al = !1, D) {
        var O = _.unstable_now();
        Sl = O;
        var Z = !0;
        try {
          l: {
            Ol = !1, Ml && (Ml = !1, q(Y), Y = -1), w = !0;
            var x = B;
            try {
              t: {
                for (Gl(O), b = M(sl); b !== null && !(b.expirationTime > O && Tl()); ) {
                  var El = b.callback;
                  if (typeof El == "function") {
                    b.callback = null, B = b.priorityLevel;
                    var rl = El(
                      b.expirationTime <= O
                    );
                    if (O = _.unstable_now(), typeof rl == "function") {
                      b.callback = rl, Gl(O), Z = !0;
                      break t;
                    }
                    b === M(sl) && y(sl), Gl(O);
                  } else y(sl);
                  b = M(sl);
                }
                if (b !== null) Z = !0;
                else {
                  var Bt = M(W);
                  Bt !== null && Vl(
                    et,
                    Bt.startTime - O
                  ), Z = !1;
                }
              }
              break l;
            } finally {
              b = null, B = x, w = !1;
            }
            Z = void 0;
          }
        } finally {
          Z ? pl() : D = !1;
        }
      }
    }
    var pl;
    if (typeof Yl == "function")
      pl = function() {
        Yl(Rl);
      };
    else if (typeof MessageChannel < "u") {
      var ft = new MessageChannel(), te = ft.port2;
      ft.port1.onmessage = Rl, pl = function() {
        te.postMessage(null);
      };
    } else
      pl = function() {
        Ul(Rl, 0);
      };
    function Vl(O, Z) {
      Y = Ul(function() {
        O(_.unstable_now());
      }, Z);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, _.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : J = 0 < O ? Math.floor(1e3 / O) : 5;
    }, _.unstable_getCurrentPriorityLevel = function() {
      return B;
    }, _.unstable_next = function(O) {
      switch (B) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = B;
      }
      var x = B;
      B = Z;
      try {
        return O();
      } finally {
        B = x;
      }
    }, _.unstable_requestPaint = function() {
      al = !0;
    }, _.unstable_runWithPriority = function(O, Z) {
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
      var x = B;
      B = O;
      try {
        return Z();
      } finally {
        B = x;
      }
    }, _.unstable_scheduleCallback = function(O, Z, x) {
      var El = _.unstable_now();
      switch (typeof x == "object" && x !== null ? (x = x.delay, x = typeof x == "number" && 0 < x ? El + x : El) : x = El, O) {
        case 1:
          var rl = -1;
          break;
        case 2:
          rl = 250;
          break;
        case 5:
          rl = 1073741823;
          break;
        case 4:
          rl = 1e4;
          break;
        default:
          rl = 5e3;
      }
      return rl = x + rl, O = {
        id: H++,
        callback: Z,
        priorityLevel: O,
        startTime: x,
        expirationTime: rl,
        sortIndex: -1
      }, x > El ? (O.sortIndex = x, U(W, O), M(sl) === null && O === M(W) && (Ml ? (q(Y), Y = -1) : Ml = !0, Vl(et, x - El))) : (O.sortIndex = rl, U(sl, O), Ol || w || (Ol = !0, D || (D = !0, pl()))), O;
    }, _.unstable_shouldYield = Tl, _.unstable_wrapCallback = function(O) {
      var Z = B;
      return function() {
        var x = B;
        B = Z;
        try {
          return O.apply(this, arguments);
        } finally {
          B = x;
        }
      };
    };
  })(No)), No;
}
var l0;
function fh() {
  return l0 || (l0 = 1, _o.exports = ih()), _o.exports;
}
var zo = { exports: {} }, tt = {};
var t0;
function oh() {
  if (t0) return tt;
  t0 = 1;
  var _ = Ao();
  function U(H) {
    var b = "https://react.dev/errors/" + H;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var B = 2; B < arguments.length; B++)
        b += "&args[]=" + encodeURIComponent(arguments[B]);
    }
    return "Minified React error #" + H + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function M() {
  }
  var y = {
    d: {
      f: M,
      r: function() {
        throw Error(U(522));
      },
      D: M,
      C: M,
      L: M,
      m: M,
      X: M,
      S: M,
      M
    },
    p: 0,
    findDOMNode: null
  }, V = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.recoverable"), el = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function gl(H, b, B) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: V,
      key: w == null ? null : w === el ? el : "" + w,
      children: H,
      containerInfo: b,
      implementation: B
    };
  }
  var sl = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function W(H, b) {
    if (H === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = y, tt.browser = function(H) {
    return { $$typeof: p, _reason: H };
  }, tt.createPortal = function(H, b) {
    var B = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(U(299));
    return gl(H, b, null, B);
  }, tt.flushSync = function(H) {
    var b = sl.T, B = y.p;
    try {
      if (sl.T = null, y.p = 2, H) return H();
    } finally {
      sl.T = b, y.p = B, y.d.f();
    }
  }, tt.preconnect = function(H, b) {
    typeof H == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, y.d.C(H, b));
  }, tt.prefetchDNS = function(H) {
    typeof H == "string" && y.d.D(H);
  }, tt.preinit = function(H, b) {
    if (typeof H == "string" && b && typeof b.as == "string") {
      var B = b.as, w = W(B, b.crossOrigin), Ol = typeof b.integrity == "string" ? b.integrity : void 0, Ml = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      B === "style" ? y.d.S(
        H,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: w,
          integrity: Ol,
          fetchPriority: Ml
        }
      ) : B === "script" && y.d.X(H, {
        crossOrigin: w,
        integrity: Ol,
        fetchPriority: Ml,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, tt.preinitModule = function(H, b) {
    if (typeof H == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var B = W(
            b.as,
            b.crossOrigin
          );
          y.d.M(H, {
            crossOrigin: B,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && y.d.M(H);
  }, tt.preload = function(H, b) {
    if (typeof H == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var B = b.as, w = W(B, b.crossOrigin);
      y.d.L(H, B, {
        crossOrigin: w,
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
  }, tt.preloadModule = function(H, b) {
    if (typeof H == "string")
      if (b) {
        var B = W(b.as, b.crossOrigin);
        y.d.m(H, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: B,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else y.d.m(H);
  }, tt.requestFormReset = function(H) {
    y.d.r(H);
  }, tt.unstable_batchedUpdates = function(H, b) {
    return H(b);
  }, tt.useFormState = function(H, b, B) {
    return sl.H.useFormState(H, b, B);
  }, tt.useFormStatus = function() {
    return sl.H.useHostTransitionStatus();
  }, tt.version = "19.3.0", tt;
}
var e0;
function rh() {
  if (e0) return zo.exports;
  e0 = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (U) {
        console.error(U);
      }
  }
  return _(), zo.exports = oh(), zo.exports;
}
var a0;
function mh() {
  if (a0) return un;
  a0 = 1;
  var _ = fh(), U = Ao(), M = rh();
  function y(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function V(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function p(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function el(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function gl(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function sl(l) {
    if (p(l) !== l)
      throw Error(y(188));
  }
  function W(l) {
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
          if (n === e) return sl(u), l;
          if (n === a) return sl(u), t;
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
  function B(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function w(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function Ol(l) {
    var t = [null, null], e = B(l);
    return e === null || Ml(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function Ml(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && Ml(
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
  function al(l) {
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
  var Ul = null, q = null;
  function Yl(l, t, e) {
    return l === e ? !0 : l === t ? (Ul = l, !0) : !1;
  }
  function Gl(l, t, e) {
    return l === e ? (q = l, !1) : l === t ? (q !== null && (Ul = l), !0) : !1;
  }
  function et(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function D(l, t, e) {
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
  var Y = Object.assign, J = /* @__PURE__ */ Symbol.for("react.element"), Sl = /* @__PURE__ */ Symbol.for("react.transitional.element"), Tl = /* @__PURE__ */ Symbol.for("react.portal"), Rl = /* @__PURE__ */ Symbol.for("react.fragment"), pl = /* @__PURE__ */ Symbol.for("react.strict_mode"), ft = /* @__PURE__ */ Symbol.for("react.profiler"), te = /* @__PURE__ */ Symbol.for("react.consumer"), Vl = /* @__PURE__ */ Symbol.for("react.context"), O = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.suspense_list"), El = /* @__PURE__ */ Symbol.for("react.memo"), rl = /* @__PURE__ */ Symbol.for("react.lazy"), Bt = /* @__PURE__ */ Symbol.for("react.activity"), ee = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), $e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), m = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), j = Symbol.iterator;
  function X(l) {
    return l === null || typeof l != "object" ? null : (l = j && l[j] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var nl = /* @__PURE__ */ Symbol.for("react.client.reference");
  function cl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === nl ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Rl:
        return "Fragment";
      case ft:
        return "Profiler";
      case pl:
        return "StrictMode";
      case Z:
        return "Suspense";
      case x:
        return "SuspenseList";
      case Bt:
        return "Activity";
      case m:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Tl:
          return "Portal";
        case Vl:
          return l.displayName || "Context";
        case te:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case El:
          return t = l.displayName || null, t !== null ? t : cl(l.type) || "Memo";
        case rl:
          t = l._payload, l = l._init;
          try {
            return cl(l(t));
          } catch {
          }
      }
    return null;
  }
  var fl = Array.isArray, R = U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = M.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Gc = [], ba = -1;
  function xt(l) {
    return { current: l };
  }
  function Fl(l) {
    0 > ba || (l.current = Gc[ba], Gc[ba] = null, ba--);
  }
  function _l(l, t) {
    ba++, Gc[ba] = l.current, l.current = t;
  }
  var Vt = xt(null), ru = xt(null), be = xt(null), nn = xt(null);
  function cn(l, t) {
    switch (_l(be, t), _l(ru, l), _l(Vt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? cd(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = cd(t), l = id(t, l);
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
    Fl(Vt), _l(Vt, l);
  }
  function Sa() {
    Fl(Vt), Fl(ru), Fl(be);
  }
  function jc(l) {
    var t = l.memoizedState;
    t !== null && (iu._currentValue = t.memoizedState, _l(nn, l)), t = Vt.current;
    var e = id(t, l.type);
    t !== e && (_l(ru, l), _l(Vt, e));
  }
  function fn(l) {
    ru.current === l && (Fl(Vt), Fl(ru)), nn.current === l && (Fl(nn), iu._currentValue = ae);
  }
  var Xc, po;
  function Se(l) {
    if (Xc === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Xc = t && t[1] || "", po = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Xc + l + po;
  }
  var Qc = !1;
  function Zc(l, t) {
    if (!l || Qc) return "";
    Qc = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (z) {
                  var s = z;
                }
                Reflect.construct(l, [], T);
              } else {
                try {
                  T.call();
                } catch (z) {
                  s = z;
                }
                T = !1;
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
                  }), T = !0, new l();
                } finally {
                  T && (g !== void 0 ? Object.defineProperty(l.prototype, "props", g) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                s = z;
              }
              (T = l()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (z) {
            if (z && s && typeof z.stack == "string")
              return [z.stack, s.stack];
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
      Qc = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Se(e) : "";
  }
  function o0(l, t) {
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
  function Do(l) {
    try {
      var t = "", e = null;
      do
        t += o0(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var xc = Object.prototype.hasOwnProperty, Vc = _.unstable_scheduleCallback, Lc = _.unstable_cancelCallback, r0 = _.unstable_shouldYield, m0 = _.unstable_requestPaint, yt = _.unstable_now, s0 = _.unstable_getCurrentPriorityLevel, Co = _.unstable_ImmediatePriority, Mo = _.unstable_UserBlockingPriority, on = _.unstable_NormalPriority, d0 = _.unstable_LowPriority, Uo = _.unstable_IdlePriority, v0 = _.log, y0 = _.unstable_setDisableYieldValue, mu = null, ht = null;
  function Te(l) {
    if (typeof v0 == "function" && y0(l), ht && typeof ht.setStrictMode == "function")
      try {
        ht.setStrictMode(mu, l);
      } catch {
      }
  }
  var gt = Math.clz32 ? Math.clz32 : E0, h0 = Math.log, g0 = Math.LN2;
  function E0(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (h0(l) / g0 | 0) | 0;
  }
  var rn = 256, mn = 262144, sn = 4194304;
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
  function dn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, c = l.pingedLanes;
    l = l.warmLanes;
    var i = a & 134217727;
    return i !== 0 ? (a = i & ~n, a !== 0 ? u = We(a) : (c &= i, c !== 0 ? u = We(c) : e || (e = i & ~l, e !== 0 && (u = We(e))))) : (i = a & ~n, i !== 0 ? u = We(i) : c !== 0 ? u = We(c) : e || (e = a & ~l, e !== 0 && (u = We(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function su(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Ro(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - gt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function b0(l, t) {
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
  function Ho() {
    var l = sn;
    return sn <<= 1, (sn & 62914560) === 0 && (sn = 4194304), l;
  }
  function Kc(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function du(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function S0(l, t, e, a, u, n) {
    var c = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var i = l.entanglements, o = l.expirationTimes, v = l.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var E = 31 - gt(e), T = 1 << E;
      i[E] = 0, o[E] = -1;
      var s = v[E];
      if (s !== null)
        for (v[E] = null, E = 0; E < s.length; E++) {
          var g = s[E];
          g !== null && (g.lane &= -536870913);
        }
      e &= ~T;
    }
    a !== 0 && qo(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(c & ~t));
  }
  function qo(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - gt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Bo(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - gt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Yo(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : wc(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function wc(l) {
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
  function Jc(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Go() {
    var l = L.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Ld(l.type));
  }
  function jo(l, t) {
    var e = L.p;
    try {
      return L.p = l, t();
    } finally {
      L.p = e;
    }
  }
  var ue = Math.random().toString(36).slice(2), $l = "__reactFiber$" + ue, ot = "__reactProps$" + ue, Ta = "__reactContainer$" + ue, Xo = "__reactEvents$" + ue, T0 = "__reactListeners$" + ue, _0 = "__reactHandles$" + ue, Qo = "__reactResources$" + ue, vu = "__reactMarker$" + ue, vn = "__reactLoad$" + ue;
  function yn(l) {
    delete l[$l], delete l[ot], delete l[T0], delete l[_0];
  }
  function ke(l) {
    var t;
    if (t = l[$l]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[$l]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = zd(l); l !== null; ) {
            if (e = l[$l]) return e;
            l = zd(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function _a(l) {
    if (l = l[$l] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function yu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(y(33));
  }
  function Na(l) {
    var t = l[Qo];
    return t || (t = l[Qo] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ll(l) {
    l[vu] = !0;
  }
  function Zo(l) {
    l[vn] = void 0;
  }
  var xo = /* @__PURE__ */ new Set(), Vo = {};
  function Ie(l, t) {
    za(l, t), za(l + "Capture", t);
  }
  function za(l, t) {
    for (Vo[l] = t, l = 0; l < t.length; l++)
      xo.add(t[l]);
  }
  var N0 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Lo = {}, Ko = {};
  function z0(l) {
    return xc.call(Ko, l) ? !0 : xc.call(Lo, l) ? !1 : N0.test(l) ? Ko[l] = !0 : (Lo[l] = !0, !1);
  }
  var il = !1;
  function wo() {
    var l = il;
    return il = !1, l;
  }
  function hn(l, t, e) {
    if (z0(t))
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
  function gn(l, t, e) {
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
  function Jo(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function O0(l, t, e) {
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
  function Fc(l) {
    if (!l._valueTracker) {
      var t = Jo(l) ? "checked" : "value";
      l._valueTracker = O0(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Fo(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Jo(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var A0 = /[\n"\\]/g;
  function At(l) {
    return l.replace(
      A0,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function $c(l, t, e, a, u, n, c, i) {
    l.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.type = c : l.removeAttribute("type"), t != null ? c === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + Et(t)) : l.value !== "" + Et(t) && (l.value = "" + Et(t)) : c !== "submit" && c !== "reset" || l.removeAttribute("value"), t != null ? c === "number" && l.value == t ? Wc(l, Et(l.value)) : Wc(l, Et(t)) : e != null ? Wc(l, Et(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.name = "" + Et(i) : l.removeAttribute("name");
  }
  function $o(l, t, e, a, u, n, c, i) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Fc(l);
        return;
      }
      e = e != null ? "" + Et(e) : "", t = t != null ? "" + Et(t) : e, i || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = i ? l.checked : !!a, l.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (l.name = c), Fc(l);
  }
  function Wc(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function Oa(l, t, e, a) {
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
  function Wo(l, t, e) {
    if (t != null && (t = "" + Et(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + Et(e) : "";
  }
  function ko(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(y(92));
        if (fl(a)) {
          if (1 < a.length) throw Error(y(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = Et(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), Fc(l);
  }
  function Aa(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var p0 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Io(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || p0.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function Po(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(y(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", il = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (Io(l, u, a), il = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Io(l, n, t[n]);
  }
  function kc(l) {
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
  var D0 = /* @__PURE__ */ new Map([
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
  ]), C0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function En(l) {
    return C0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Lt() {
  }
  var Ic = null;
  function Pc(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var pa = null, Da = null;
  function lr(l) {
    var t = _a(l);
    if (t && (l = t.stateNode)) {
      var e = l[ot] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if ($c(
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
              'input[name="' + At(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[ot] || null;
                if (!u) throw Error(y(90));
                $c(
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
              a = e[t], a.form === l.form && Fo(a);
          }
          break l;
        case "textarea":
          Wo(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && Oa(l, !!e.multiple, t, !1);
      }
    }
  }
  var li = !1;
  function tr(l, t, e) {
    if (li) return l(t, e);
    li = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (li = !1, (pa !== null || Da !== null) && (Ec(), pa && (t = pa, l = Da, Da = pa = null, lr(t), l)))
        for (t = 0; t < l.length; t++) lr(l[t]);
    }
  }
  function hu(l, t) {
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
  var ce = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ti = !1;
  if (ce)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          ti = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      ti = !1;
    }
  var _e = null, ei = null, bn = null;
  function er() {
    if (bn) return bn;
    var l, t = ei, e = t.length, a, u = "value" in _e ? _e.value : _e.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var c = e - l;
    for (a = 1; a <= c && t[e - a] === u[n - a]; a++) ;
    return bn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Sn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Tn() {
    return !0;
  }
  function ar() {
    return !1;
  }
  function ut(l) {
    function t(e, a, u, n, c) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = c, this.currentTarget = null;
      for (var i in l)
        l.hasOwnProperty(i) && (e = l[i], this[i] = e ? e(n) : n[i]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Tn : ar, this.isPropagationStopped = ar, this;
    }
    return Y(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Tn);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Tn);
      },
      persist: function() {
      },
      isPersistent: Tn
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
  }, _n = ut(Ne), Eu = Y({}, Ne, { view: 0, detail: 0 }), M0 = ut(Eu), ai, ui, bu, Nn = Y({}, Eu, {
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
    getModifierState: ci,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (ai = l.screenX - bu.screenX, ui = l.screenY - bu.screenY) : ui = ai = 0, bu = l), ai);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : ui;
    }
  }), ur = ut(Nn), U0 = Y({}, Nn, { dataTransfer: 0 }), R0 = ut(U0), H0 = Y({}, Eu, { relatedTarget: 0 }), ni = ut(H0), q0 = Y({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B0 = ut(q0), Y0 = Y({}, Ne, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), G0 = ut(Y0), j0 = Y({}, Ne, { data: 0 }), nr = ut(j0), X0 = {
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
  }, Q0 = {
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
  }, Z0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function x0(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Z0[l]) ? !!t[l] : !1;
  }
  function ci() {
    return x0;
  }
  var V0 = Y({}, Eu, {
    key: function(l) {
      if (l.key) {
        var t = X0[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Sn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Q0[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ci,
    charCode: function(l) {
      return l.type === "keypress" ? Sn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Sn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), L0 = ut(V0), K0 = Y({}, Nn, {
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
  }), cr = ut(K0), w0 = Y({}, Ne, { submitter: 0 }), J0 = ut(w0), F0 = Y({}, Eu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ci
  }), $0 = ut(F0), W0 = Y({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), k0 = ut(W0), I0 = Y({}, Nn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), P0 = ut(I0), lv = Y({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), tv = ut(lv), ev = [9, 13, 27, 32], ii = ce && "CompositionEvent" in window, Su = null;
  ce && "documentMode" in document && (Su = document.documentMode);
  var av = ce && "TextEvent" in window && !Su, ir = ce && (!ii || Su && 8 < Su && 11 >= Su), fr = " ", or = !1;
  function rr(l, t) {
    switch (l) {
      case "keyup":
        return ev.indexOf(t.keyCode) !== -1;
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
  function uv(l, t) {
    switch (l) {
      case "compositionend":
        return mr(t);
      case "keypress":
        return t.which !== 32 ? null : (or = !0, fr);
      case "textInput":
        return l = t.data, l === fr && or ? null : l;
      default:
        return null;
    }
  }
  function nv(l, t) {
    if (Ca)
      return l === "compositionend" || !ii && rr(l, t) ? (l = er(), bn = ei = _e = null, Ca = !1, l) : null;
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
        return ir && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var cv = {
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
  function sr(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!cv[l.type] : t === "textarea";
  }
  function dr(l, t, e, a) {
    pa ? Da ? Da.push(a) : Da = [a] : pa = a, t = zc(t, "onChange"), 0 < t.length && (e = new _n(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Tu = null, _u = null;
  function iv(l) {
    ld(l, 0);
  }
  function zn(l) {
    var t = yu(l);
    if (Fo(t)) return l;
  }
  function vr(l, t) {
    if (l === "change") return t;
  }
  var yr = !1;
  if (ce) {
    var fi;
    if (ce) {
      var oi = "oninput" in document;
      if (!oi) {
        var hr = document.createElement("div");
        hr.setAttribute("oninput", "return;"), oi = typeof hr.oninput == "function";
      }
      fi = oi;
    } else fi = !1;
    yr = fi && (!document.documentMode || 9 < document.documentMode);
  }
  function gr() {
    Tu && (Tu.detachEvent("onpropertychange", Er), _u = Tu = null);
  }
  function Er(l) {
    if (l.propertyName === "value" && zn(_u)) {
      var t = [];
      dr(
        t,
        _u,
        l,
        Pc(l)
      ), tr(iv, t);
    }
  }
  function fv(l, t, e) {
    l === "focusin" ? (gr(), Tu = t, _u = e, Tu.attachEvent("onpropertychange", Er)) : l === "focusout" && gr();
  }
  function ov(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return zn(_u);
  }
  function rv(l, t) {
    if (l === "click") return zn(t);
  }
  function mv(l, t) {
    if (l === "input" || l === "change")
      return zn(t);
  }
  function sv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var bt = typeof Object.is == "function" ? Object.is : sv;
  function Nu(l, t) {
    if (bt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!xc.call(t, u) || !bt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function ri(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function br(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function Sr(l, t) {
    var e = br(l);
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
      e = br(e);
    }
  }
  function Tr(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tr(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function _r(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = ri(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = ri(l.document);
    }
    return t;
  }
  function mi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var dv = ce && "documentMode" in document && 11 >= document.documentMode, Ma = null, si = null, zu = null, di = !1;
  function Nr(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    di || Ma == null || Ma !== ri(a) || (a = Ma, "selectionStart" in a && mi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), zu && Nu(zu, a) || (zu = a, a = zc(si, "onSelect"), 0 < a.length && (t = new _n(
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
  }, vi = {}, zr = {};
  ce && (zr = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);
  function la(l) {
    if (vi[l]) return vi[l];
    if (!Ua[l]) return l;
    var t = Ua[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in zr)
        return vi[l] = t[e];
    return l;
  }
  var Or = la("animationend"), Ar = la("animationiteration"), pr = la("animationstart"), vv = la("transitionrun"), yv = la("transitionstart"), hv = la("transitioncancel"), Dr = la("transitionend"), Cr = /* @__PURE__ */ new Map(), yi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  yi.push("scrollEnd");
  function Yt(l, t) {
    Cr.set(l, t), Ie(t, [l]);
  }
  var gv = 0;
  function ie(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Qt.identifierPrefix;
    var e = gv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Mr(l) {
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
    return l = Mr(l), t = Mr(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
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
  }, pt = [], Ra = 0, hi = 0;
  function An() {
    for (var l = Ra, t = hi = Ra = 0; t < l; ) {
      var e = pt[t];
      pt[t++] = null;
      var a = pt[t];
      pt[t++] = null;
      var u = pt[t];
      pt[t++] = null;
      var n = pt[t];
      if (pt[t++] = null, a !== null && u !== null) {
        var c = a.pending;
        c === null ? u.next = u : (u.next = c.next, c.next = u), a.pending = u;
      }
      n !== 0 && Ur(e, u, n);
    }
  }
  function pn(l, t, e, a) {
    pt[Ra++] = l, pt[Ra++] = t, pt[Ra++] = e, pt[Ra++] = a, hi |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function gi(l, t, e, a) {
    return pn(l, t, e, a), Dn(l);
  }
  function ta(l, t) {
    return pn(l, null, null, t), Dn(l);
  }
  function Ur(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - gt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Dn(l) {
    if (50 < wu)
      throw wu = 0, gc = null, Error(y(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ha = {};
  function Ev(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rt(l, t, e, a) {
    return new Ev(l, t, e, a);
  }
  function Ei(l) {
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
  function Rr(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Cn(l, t, e, a, u, n) {
    var c = 0;
    if (a = l, typeof a == "function") Ei(a) && (c = 1);
    else if (typeof a == "string")
      c = wy(
        l,
        e,
        Vt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Bt:
          return l = rt(31, e, t, u), l.elementType = Bt, l.lanes = n, l;
        case Rl:
          return ea(e.children, u, n, t);
        case pl:
          c = 8, u |= 24;
          break;
        case ft:
          return l = rt(12, e, t, u | 2), l.elementType = ft, l.lanes = n, l;
        case Z:
          return l = rt(13, e, t, u), l.elementType = Z, l.lanes = n, l;
        case x:
          return l = rt(19, e, t, u), l.elementType = x, l.lanes = n, l;
        case ee:
        case m:
          return l = u | 32, l = rt(30, e, t, l), l.elementType = m, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Vl:
                c = 10;
                break l;
              case te:
                c = 9;
                break l;
              case O:
                c = 11;
                break l;
              case El:
                c = 14;
                break l;
              case rl:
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
  function bi(l, t, e) {
    return l = rt(6, l, null, t), l.lanes = e, l;
  }
  function Hr(l) {
    var t = rt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function Si(l, t, e) {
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
  var qr = /* @__PURE__ */ new WeakMap();
  function Dt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = qr.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Do(t)
      }, qr.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Do(t)
    };
  }
  var qa = [], Ba = 0, Mn = null, Ou = 0, Ct = [], Mt = 0, ze = null, Kt = 1, wt = "";
  function re(l, t) {
    qa[Ba++] = Ou, qa[Ba++] = Mn, Mn = l, Ou = t;
  }
  function Br(l, t, e) {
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
  function Un(l) {
    l.return !== null && (re(l, 1), Br(l, 1, 0));
  }
  function Ti(l) {
    for (; l === Mn; )
      Mn = qa[--Ba], qa[Ba] = null, Ou = qa[--Ba], qa[Ba] = null;
    for (; l === ze; )
      ze = Ct[--Mt], Ct[Mt] = null, wt = Ct[--Mt], Ct[Mt] = null, Kt = Ct[--Mt], Ct[Mt] = null;
  }
  function Yr(l, t) {
    Ct[Mt++] = Kt, Ct[Mt++] = wt, Ct[Mt++] = ze, Kt = t.id, wt = t.overflow, ze = l;
  }
  var Kl = null, Nl = null, k = !1, Oe = null, Ut = !1, _i = Error(y(519));
  function Ae(l) {
    var t = Error(
      y(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Au(Dt(t, l)), _i;
  }
  function Gr(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[$l] = l, t[ot] = a, e) {
      case "dialog":
        P("cancel", t), P("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        P("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Fu.length; e++)
          P(Fu[e], t);
        break;
      case "source":
        P("error", t);
        break;
      case "img":
      case "image":
      case "link":
        P("error", t), P("load", t);
        break;
      case "details":
        P("toggle", t);
        break;
      case "input":
        P("invalid", t), $o(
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
        P("invalid", t);
        break;
      case "textarea":
        P("invalid", t), ko(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || ud(t.textContent, e) ? (a.popover != null && (P("beforetoggle", t), P("toggle", t)), a.onScroll != null && P("scroll", t), a.onScrollEnd != null && P("scrollend", t), a.onClick != null && (t.onclick = Lt), t = !0) : t = !1, t || Ae(l, !0);
  }
  function Rn(l) {
    for (Kl = l.return; Kl; )
      switch (Kl.tag) {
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
          Kl = Kl.return;
      }
  }
  function Ya(l) {
    if (l !== Kl) return !1;
    if (!k) return Rn(l), k = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || Pf(l.type, l.memoizedProps)), e = !e), e && Nl && Ae(l), Rn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      Nl = Nd(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(317));
      Nl = Nd(l);
    } else
      t === 27 ? (t = Nl, xe(l.type) ? (l = fo, fo = null, Nl = l) : Nl = t) : Nl = Kl ? Ht(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    Nl = Kl = null, k = !1;
  }
  function Ni() {
    var l = Oe;
    return l !== null && (dt === null ? dt = l : dt.push.apply(
      dt,
      l
    ), Oe = null), l;
  }
  function Au(l) {
    Oe === null ? Oe = [l] : Oe.push(l);
  }
  var zi = xt(null), ua = null, me = null;
  function pe(l, t, e) {
    _l(zi, t._currentValue), t._currentValue = e;
  }
  function se(l) {
    l._currentValue = zi.current, Fl(zi);
  }
  function Hn(l, t, e) {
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
              n.lanes |= e, i = n.alternate, i !== null && (i.lanes |= e), Hn(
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
        c.lanes |= e, n = c.alternate, n !== null && (n.lanes |= e), Hn(c, e, l), c = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, c = u.alternate, c !== null && (c.lanes |= e), Hn(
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
      } else if (u === nn.current) {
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
  function qn(l) {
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
    ua = l, me = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Wl(l) {
    return jr(ua, l);
  }
  function Bn(l, t) {
    return ua === null && ca(l), jr(l, t);
  }
  function jr(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, me === null) {
      if (l === null) throw Error(y(308));
      me = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else me = me.next = t;
    return e;
  }
  var bv = typeof AbortController < "u" ? AbortController : function() {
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
  }, Sv = _.unstable_scheduleCallback, Tv = _.unstable_NormalPriority, jl = {
    $$typeof: Vl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ai() {
    return {
      controller: new bv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function pu(l) {
    l.refCount--, l.refCount === 0 && Sv(Tv, function() {
      l.controller.abort();
    });
  }
  function Xr(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var Du = null;
  function _v(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Cu = null, pi = 0, ia = 0, Ga = null;
  function Nv(l, t) {
    if (Cu === null) {
      var e = Cu = [];
      pi = 0, ia = Lf(), Ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return pi++, t.then(Qr, Qr), t;
  }
  function Qr() {
    if (--pi === 0 && (Du = null, Cu !== null)) {
      Ga !== null && (Ga.status = "fulfilled");
      var l = Cu;
      Cu = null, ia = 0, Ga = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function zv(l, t) {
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
  var Zr = R.S;
  R.S = function(l, t) {
    if (Hs = yt(), typeof t == "object" && t !== null && typeof t.then == "function" && Nv(l, t), Du !== null)
      for (var e = tu; e !== null; )
        Xr(e, Du), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = tu; a !== null; )
        Xr(a, e), a = a.next;
      if (ia !== 0) {
        a = Du, a === null && (a = Du = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Zr !== null && Zr(l, t);
  };
  var fa = xt(null);
  function Di() {
    var l = fa.current;
    return l !== null ? l : bl.pooledCache;
  }
  function Yn(l, t) {
    t === null ? _l(fa, fa.current) : _l(fa, t.pool);
  }
  function xr() {
    var l = Di();
    return l === null ? null : { parent: jl._currentValue, pool: l };
  }
  var ja = Error(y(460)), Ci = Error(y(474)), Gn = Error(y(542)), jn = { then: function() {
  } };
  function Vr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Lr(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Lt, Lt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, wr(l), l === void 0 && !("reason" in t) ? Error(y(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Lt, Lt);
        else {
          if (l = bl, l !== null && 100 < l.shellSuspendCounter)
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
            throw l = t.reason, wr(l), l;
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
  function Kr() {
    if (ra === null) throw Error(y(459));
    var l = ra;
    return ra = null, l;
  }
  function wr(l) {
    if (l === ja || l === Gn)
      throw Error(y(483));
  }
  var Xa = null, Mu = 0;
  function Xn(l) {
    var t = Mu;
    return Mu += 1, Xa === null && (Xa = []), Lr(Xa, l, t);
  }
  function De(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Qn(l, t) {
    throw t.$$typeof === J ? Error(y(525)) : (l = Object.prototype.toString.call(t), Error(
      y(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function Jr(l) {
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
      return r === null || r.tag !== 6 ? (r = bi(h, d.mode, S), r.return = d, r) : (r = u(r, h), r.return = d, r);
    }
    function o(d, r, h, S) {
      var A = h.type;
      return A === Rl ? (d = E(
        d,
        r,
        h.props.children,
        S,
        h.key
      ), De(d, h), d) : r !== null && (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === rl && oa(A) === r.type) ? (r = u(r, h.props), De(r, h), r.return = d, r) : (r = Cn(
        h.type,
        h.key,
        h.props,
        null,
        d.mode,
        S
      ), De(r, h), r.return = d, r);
    }
    function v(d, r, h, S) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== h.containerInfo || r.stateNode.implementation !== h.implementation ? (r = Si(h, d.mode, S), r.return = d, r) : (r = u(r, h.children || []), r.return = d, r);
    }
    function E(d, r, h, S, A) {
      return r === null || r.tag !== 7 ? (r = ea(
        h,
        d.mode,
        S,
        A
      ), r.return = d, r) : (r = u(r, h), r.return = d, r);
    }
    function T(d, r, h) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = bi(
          "" + r,
          d.mode,
          h
        ), r.return = d, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case Sl:
            return h = Cn(
              r.type,
              r.key,
              r.props,
              null,
              d.mode,
              h
            ), De(h, r), h.return = d, h;
          case Tl:
            return r = Si(
              r,
              d.mode,
              h
            ), r.return = d, r;
          case rl:
            return r = oa(r), T(d, r, h);
        }
        if (fl(r) || X(r))
          return r = ea(
            r,
            d.mode,
            h,
            null
          ), r.return = d, r;
        if (typeof r.then == "function")
          return T(d, Xn(r), h);
        if (r.$$typeof === Vl)
          return T(
            d,
            Bn(d, r),
            h
          );
        Qn(d, r);
      }
      return null;
    }
    function s(d, r, h, S) {
      var A = r !== null ? r.key : null;
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return A !== null ? null : i(d, r, "" + h, S);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Sl:
            return h.key === A ? o(d, r, h, S) : null;
          case Tl:
            return h.key === A ? v(d, r, h, S) : null;
          case rl:
            return h = oa(h), s(d, r, h, S);
        }
        if (fl(h) || X(h))
          return A !== null ? null : E(d, r, h, S, null);
        if (typeof h.then == "function")
          return s(
            d,
            r,
            Xn(h),
            S
          );
        if (h.$$typeof === Vl)
          return s(
            d,
            r,
            Bn(d, h),
            S
          );
        Qn(d, h);
      }
      return null;
    }
    function g(d, r, h, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return d = d.get(h) || null, i(r, d, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Sl:
            return d = d.get(
              S.key === null ? h : S.key
            ) || null, o(r, d, S, A);
          case Tl:
            return d = d.get(
              S.key === null ? h : S.key
            ) || null, v(r, d, S, A);
          case rl:
            return S = oa(S), g(
              d,
              r,
              h,
              S,
              A
            );
        }
        if (fl(S) || X(S))
          return d = d.get(h) || null, E(r, d, S, A, null);
        if (typeof S.then == "function")
          return g(
            d,
            r,
            h,
            Xn(S),
            A
          );
        if (S.$$typeof === Vl)
          return g(
            d,
            r,
            h,
            Bn(r, S),
            A
          );
        Qn(r, S);
      }
      return null;
    }
    function z(d, r, h, S) {
      for (var A = null, tl = null, G = r, Q = r = 0, Zl = null; G !== null && Q < h.length; Q++) {
        G.index > Q ? (Zl = G, G = null) : Zl = G.sibling;
        var ul = s(
          d,
          G,
          h[Q],
          S
        );
        if (ul === null) {
          G === null && (G = Zl);
          break;
        }
        l && G && ul.alternate === null && t(d, G), r = n(ul, r, Q), tl === null ? A = ul : tl.sibling = ul, tl = ul, G = Zl;
      }
      if (Q === h.length)
        return e(d, G), k && re(d, Q), A;
      if (G === null) {
        for (; Q < h.length; Q++)
          G = T(d, h[Q], S), G !== null && (r = n(
            G,
            r,
            Q
          ), tl === null ? A = G : tl.sibling = G, tl = G);
        return k && re(d, Q), A;
      }
      for (G = a(G); Q < h.length; Q++)
        Zl = g(
          G,
          d,
          Q,
          h[Q],
          S
        ), Zl !== null && (l && (ul = Zl.alternate, ul !== null && G.delete(ul.key === null ? Q : ul.key)), r = n(
          Zl,
          r,
          Q
        ), tl === null ? A = Zl : tl.sibling = Zl, tl = Zl);
      return l && G.forEach(function(Je) {
        return t(d, Je);
      }), k && re(d, Q), A;
    }
    function C(d, r, h, S) {
      if (h == null) throw Error(y(151));
      for (var A = null, tl = null, G = r, Q = r = 0, Zl = null, ul = h.next(); G !== null && !ul.done; Q++, ul = h.next()) {
        G.index > Q ? (Zl = G, G = null) : Zl = G.sibling;
        var Je = s(d, G, ul.value, S);
        if (Je === null) {
          G === null && (G = Zl);
          break;
        }
        l && G && Je.alternate === null && t(d, G), r = n(Je, r, Q), tl === null ? A = Je : tl.sibling = Je, tl = Je, G = Zl;
      }
      if (ul.done)
        return e(d, G), k && re(d, Q), A;
      if (G === null) {
        for (; !ul.done; Q++, ul = h.next())
          ul = T(d, ul.value, S), ul !== null && (r = n(ul, r, Q), tl === null ? A = ul : tl.sibling = ul, tl = ul);
        return k && re(d, Q), A;
      }
      for (G = a(G); !ul.done; Q++, ul = h.next())
        ul = g(G, d, Q, ul.value, S), ul !== null && (l && (Zl = ul.alternate, Zl !== null && G.delete(
          Zl.key === null ? Q : Zl.key
        )), r = n(ul, r, Q), tl === null ? A = ul : tl.sibling = ul, tl = ul);
      return l && G.forEach(function(uh) {
        return t(d, uh);
      }), k && re(d, Q), A;
    }
    function $(d, r, h, S) {
      if (typeof h == "object" && h !== null && h.type === Rl && h.key === null && h.props.ref === void 0 && (h = h.props.children), typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Sl:
            l: {
              for (var A = h.key; r !== null; ) {
                if (r.key === A) {
                  if (A = h.type, A === Rl) {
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
                  } else if (r.elementType === A || typeof A == "object" && A !== null && A.$$typeof === rl && oa(A) === r.type) {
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
              h.type === Rl ? (S = ea(
                h.props.children,
                d.mode,
                S,
                h.key
              ), De(S, h), S.return = d, d = S) : (S = Cn(
                h.type,
                h.key,
                h.props,
                null,
                d.mode,
                S
              ), De(S, h), S.return = d, d = S);
            }
            return c(d);
          case Tl:
            l: {
              for (A = h.key; r !== null; ) {
                if (r.key === A)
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
              S = Si(h, d.mode, S), S.return = d, d = S;
            }
            return c(d);
          case rl:
            return h = oa(h), $(
              d,
              r,
              h,
              S
            );
        }
        if (fl(h))
          return z(
            d,
            r,
            h,
            S
          );
        if (X(h)) {
          if (A = X(h), typeof A != "function") throw Error(y(150));
          return h = A.call(h), C(
            d,
            r,
            h,
            S
          );
        }
        if (typeof h.then == "function")
          return $(
            d,
            r,
            Xn(h),
            S
          );
        if (h.$$typeof === Vl)
          return $(
            d,
            r,
            Bn(d, h),
            S
          );
        Qn(d, h);
      }
      return typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint" ? (h = "" + h, r !== null && r.tag === 6 ? (e(d, r.sibling), S = u(r, h), S.return = d, d = S) : (e(d, r), S = bi(h, d.mode, S), S.return = d, d = S), c(d)) : e(d, r);
    }
    return function(d, r, h, S) {
      try {
        Mu = 0;
        var A = $(
          d,
          r,
          h,
          S
        );
        return Xa = null, A;
      } catch (G) {
        if (G === ja || G === Gn) throw G;
        var tl = rt(29, G, null, d.mode);
        return tl.lanes = S, tl.return = d, tl;
      }
    };
  }
  var ma = Jr(!0), Fr = Jr(!1), Ce = !1;
  function Mi(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ui(l, t) {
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
    if (a = a.shared, (ol & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Dn(l), Ur(l, null, e), t;
    }
    return pn(l, a, t, e), Dn(l);
  }
  function Uu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bo(l, e);
    }
  }
  function Ri(l, t) {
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
  var Hi = !1;
  function Ru() {
    if (Hi) {
      var l = Ga;
      if (l !== null) throw l;
    }
  }
  function Hu(l, t, e, a) {
    Hi = !1;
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
      var T = u.baseState;
      c = 0, E = v = o = null, i = n;
      do {
        var s = i.lane & -536870913, g = s !== i.lane;
        if (g ? (ll & s) === s : (a & s) === s) {
          s !== 0 && s === ia && (Hi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          });
          l: {
            var z = l, C = i;
            s = t;
            var $ = e;
            switch (C.tag) {
              case 1:
                if (z = C.payload, typeof z == "function") {
                  T = z.call($, T, s);
                  break l;
                }
                T = z;
                break l;
              case 3:
                z.flags = z.flags & -65537 | 128;
              case 0:
                if (z = C.payload, s = typeof z == "function" ? z.call($, T, s) : z, s == null) break l;
                T = Y({}, T, s);
                break l;
              case 2:
                Ce = !0;
            }
          }
          s = i.callback, s !== null && (l.flags |= 64, g && (l.flags |= 8192), g = u.callbacks, g === null ? u.callbacks = [s] : g.push(s));
        } else
          g = {
            lane: s,
            tag: i.tag,
            payload: i.payload,
            callback: i.callback,
            next: null
          }, E === null ? (v = E = g, o = T) : E = E.next = g, c |= s;
        if (i = i.next, i === null) {
          if (i = u.shared.pending, i === null)
            break;
          g = i, i = g.next, g.next = null, u.lastBaseUpdate = g, u.shared.pending = null;
        }
      } while (!0);
      E === null && (o = T), u.baseState = o, u.firstBaseUpdate = v, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), je |= c, l.lanes = c, l.memoizedState = T;
    }
  }
  function $r(l, t) {
    if (typeof l != "function")
      throw Error(y(191, l));
    l.call(t);
  }
  function Wr(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        $r(e[l], t);
  }
  var Re = xt(null), Zn = xt(0);
  function kr(l, t) {
    l = ge, _l(Zn, l), _l(Re, t), ge = l | t.baseLanes;
  }
  function qi() {
    _l(Zn, ge), _l(Re, Re.current);
  }
  function Bi() {
    ge = Zn.current, Fl(Re), Fl(Zn);
  }
  var kl = xt(null), at = null;
  function He(l) {
    var t = l.alternate;
    _l(Il, Il.current & 1), _l(kl, l), at === null && (t === null || Re.current !== null || t.memoizedState !== null) && (at = l);
  }
  function Yi(l) {
    _l(Il, Il.current), _l(kl, l), at === null && (at = l);
  }
  function Ir(l) {
    l.tag === 22 ? (_l(Il, Il.current), _l(kl, l), at === null && (at = l)) : qe();
  }
  function qe() {
    _l(Il, Il.current), _l(kl, kl.current);
  }
  function St(l) {
    Fl(kl), at === l && (at = null), Fl(Il);
  }
  var Il = xt(0);
  function qu(l, t) {
    _l(kl, kl.current), _l(Il, t);
  }
  function Gi(l) {
    Fl(Il), Fl(kl), at === l && (at = null);
  }
  function xn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || co(e) || io(e)))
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
  var de = 0, F = null, hl = null, Xl = null, Vn = !1, Qa = !1, sa = !1, Ln = 0, Bu = 0, Za = null, Ov = 0;
  function Hl() {
    throw Error(y(321));
  }
  function ji(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!bt(l[e], t[e])) return !1;
    return !0;
  }
  function Xi(l, t, e, a, u, n) {
    return de = n, F = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = l === null || l.memoizedState === null ? Bm : Ym, sa = !1, n = e(a, u), sa = !1, Qa && (n = lm(
      t,
      e,
      a,
      u
    )), Pr(l), n;
  }
  function Pr(l) {
    R.H = kn;
    var t = hl !== null && hl.next !== null;
    if (de = 0, Xl = hl = F = null, Vn = !1, Bu = 0, Za = null, t) throw Error(y(300));
    l === null || Ql || (l = l.dependencies, l !== null && qn(l) && (Ql = !0));
  }
  function lm(l, t, e, a) {
    F = l;
    var u = 0;
    do {
      if (Qa && (Za = null), Bu = 0, Qa = !1, 25 <= u) throw Error(y(301));
      if (u += 1, Xl = hl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      R.H = Hv, n = t(e, a);
    } while (Qa);
    return n;
  }
  function Av() {
    var l = R.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Yu(t) : t, l = l.useState()[0], (hl !== null ? hl.memoizedState : null) !== l && (F.flags |= 1024), t;
  }
  function Qi() {
    var l = Ln !== 0;
    return Ln = 0, l;
  }
  function Zi(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function xi(l) {
    if (Vn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Vn = !1;
    }
    de = 0, Xl = hl = F = null, Qa = !1, Bu = Ln = 0, Za = null;
  }
  function nt() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Xl === null ? F.memoizedState = Xl = l : Xl = Xl.next = l, Xl;
  }
  function Bl() {
    if (hl === null) {
      var l = F.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = hl.next;
    var t = Xl === null ? F.memoizedState : Xl.next;
    if (t !== null)
      Xl = t, hl = l;
    else {
      if (l === null)
        throw F.alternate === null ? Error(y(467)) : Error(y(310));
      hl = l, l = {
        memoizedState: hl.memoizedState,
        baseState: hl.baseState,
        baseQueue: hl.baseQueue,
        queue: hl.queue,
        next: null
      }, Xl === null ? F.memoizedState = Xl = l : Xl = Xl.next = l;
    }
    return Xl;
  }
  function Kn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Yu(l) {
    var t = Bu;
    return Bu += 1, Za === null && (Za = []), l = Lr(Za, l, t), t = F, (Xl === null ? t.memoizedState : Xl.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? Bm : Ym), l;
  }
  function wn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Yu(l);
      if (l.$$typeof === N) return;
      if (l.$$typeof === Vl) return Wl(l);
    }
    throw Error(y(438, String(l)));
  }
  function Vi(l) {
    var t = null, e = F.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = F.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = Kn(), F.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = $e;
    return t.index++, e;
  }
  function ve(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function Jn(l) {
    var t = Bl();
    return Li(t, hl, l);
  }
  function Li(l, t, e) {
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
        var T = v.lane & -536870913;
        if (T !== v.lane ? (ll & T) === T : (de & T) === T) {
          var s = v.revertLane;
          if (s === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }), T === ia && (E = !0);
          else if ((de & s) === s) {
            v = v.next, s === ia && (E = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: v.revertLane,
              gesture: null,
              action: v.action,
              hasEagerState: v.hasEagerState,
              eagerState: v.eagerState,
              next: null
            }, o === null ? (i = o = T, c = n) : o = o.next = T, F.lanes |= s, je |= s;
          T = v.action, sa && e(n, T), n = v.hasEagerState ? v.eagerState : e(n, T);
        } else
          s = {
            lane: T,
            revertLane: v.revertLane,
            gesture: v.gesture,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          }, o === null ? (i = o = s, c = n) : o = o.next = s, F.lanes |= T, je |= T;
        v = v.next;
      } while (v !== null && v !== t);
      if (o === null ? c = n : o.next = i, !bt(n, l.memoizedState) && (Ql = !0, E && (e = Ga, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = c, l.baseQueue = o, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Ki(l) {
    var t = Bl(), e = t.queue;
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
  function tm(l, t, e) {
    var a = F, u = Bl(), n = k;
    if (n) {
      if (e === void 0) throw Error(y(407));
      e = e();
    } else e = t();
    var c = !bt(
      (hl || u).memoizedState,
      e
    );
    if (c && (u.memoizedState = e, Ql = !0), u = u.queue, Fi(um.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || c || Xl !== null && (Xl.memoizedState.tag & 1) !== 0, xa(
      l ? 9 : 8,
      { destroy: void 0 },
      am.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, bl === null) throw Error(y(349));
      n || (de & 127) !== 0 || em(a, t, e);
    }
    return e;
  }
  function em(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = F.updateQueue, t === null ? (t = Kn(), F.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function am(l, t, e, a) {
    t.value = e, t.getSnapshot = a, nm(t) && cm(l);
  }
  function um(l, t, e) {
    return e(function() {
      nm(t) && cm(l);
    });
  }
  function nm(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !bt(l, e);
    } catch {
      return !0;
    }
  }
  function cm(l) {
    var t = ta(l, 2);
    t !== null && vt(t, l, 2);
  }
  function wi(l) {
    var t = nt();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), sa) {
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
  function im(l, t, e, a) {
    return l.baseState = e, Li(
      l,
      hl,
      typeof a == "function" ? a : ve
    );
  }
  function pv(l, t, e, a, u) {
    if (Wn(l)) throw Error(y(485));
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
      R.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, fm(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function fm(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = R.T, c = {};
      c.types = n !== null ? n.types : null, R.T = c;
      try {
        var i = e(u, a), o = R.S;
        o !== null && o(c, i), om(l, t, i);
      } catch (v) {
        Ji(l, t, v);
      } finally {
        n !== null && c.types !== null && (n.types = c.types), R.T = n;
      }
    } else
      try {
        n = e(u, a), om(l, t, n);
      } catch (v) {
        Ji(l, t, v);
      }
  }
  function om(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        rm(l, t, a);
      },
      function(a) {
        return Ji(l, t, a);
      }
    ) : rm(l, t, e);
  }
  function rm(l, t, e) {
    t.status = "fulfilled", t.value = e, mm(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, fm(l, e)));
  }
  function Ji(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, mm(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function mm(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function sm(l, t) {
    return t;
  }
  function dm(l, t) {
    if (k) {
      var e = bl.formState;
      if (e !== null) {
        l: {
          var a = F;
          if (k) {
            if (Nl) {
              t: {
                for (var u = Nl, n = Ut; u.nodeType !== 8; ) {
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
                Nl = Ht(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            Ae(a);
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
      lastRenderedReducer: sm,
      lastRenderedState: t
    }, e.queue = a, e = Rm.bind(
      null,
      F,
      a
    ), a.dispatch = e, a = wi(!1), n = Pi.bind(
      null,
      F,
      !1,
      a.queue
    ), a = nt(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = pv.bind(
      null,
      F,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function vm(l) {
    var t = Bl();
    return ym(t, hl, l);
  }
  function ym(l, t, e) {
    if (t = Li(
      l,
      t,
      sm
    )[0], l = Jn(ve)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Yu(t);
      } catch (c) {
        throw c === ja ? Gn : c;
      }
    else a = t;
    t = Bl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (F.flags |= 2048, xa(
      9,
      { destroy: void 0 },
      Dv.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Dv(l, t) {
    l.action = t;
  }
  function hm(l) {
    var t = Bl(), e = hl;
    if (e !== null)
      return ym(t, e, l);
    Bl(), t = t.memoizedState, e = Bl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function xa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = F.updateQueue, t === null && (t = Kn(), F.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function gm() {
    return Bl().memoizedState;
  }
  function Fn(l, t, e, a) {
    var u = nt();
    F.flags |= l, u.memoizedState = xa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function $n(l, t, e, a) {
    var u = Bl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    hl !== null && a !== null && ji(a, hl.memoizedState.deps) ? u.memoizedState = xa(t, n, e, a) : (F.flags |= l, u.memoizedState = xa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function Em(l, t) {
    Fn(8390656, 8, l, t);
  }
  function Fi(l, t) {
    $n(2048, 8, l, t);
  }
  function Cv(l) {
    F.flags |= 4;
    var t = F.updateQueue;
    if (t === null)
      t = Kn(), F.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function bm(l) {
    var t = Bl().memoizedState;
    return Cv({ ref: t, nextImpl: l }), function() {
      if ((ol & 2) !== 0) throw Error(y(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Sm(l, t) {
    return $n(4, 2, l, t);
  }
  function Tm(l, t) {
    return $n(4, 4, l, t);
  }
  function _m(l, t) {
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
  function Nm(l, t, e) {
    e = e != null ? e.concat([l]) : null, $n(4, 4, _m.bind(null, t, l), e);
  }
  function $i() {
  }
  function zm(l, t) {
    var e = Bl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && ji(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Om(l, t) {
    var e = Bl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && ji(t, a[1]))
      return a[0];
    if (a = l(), sa) {
      Te(!0);
      try {
        l();
      } finally {
        Te(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function Wi(l, t, e) {
    return e === void 0 || (de & 1073741824) !== 0 && (ll & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Bs(), F.lanes |= l, je |= l, e);
  }
  function Am(l, t, e, a) {
    return bt(e, t) ? e : Re.current !== null ? (l = Wi(l, e, a), bt(l, t) || (Ql = !0), l) : (de & 106) === 0 || (de & 1073741824) !== 0 && (ll & 261930) === 0 ? (Ql = !0, l.memoizedState = e) : (l = Bs(), F.lanes |= l, je |= l, t);
  }
  function pm(l, t, e, a, u) {
    var n = L.p;
    L.p = n !== 0 && 8 > n ? n : 8;
    var c = R.T, i = {};
    i.types = c !== null ? c.types : null, R.T = i, Pi(l, !1, t, e);
    try {
      var o = u(), v = R.S;
      if (v !== null && v(i, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var E = zv(
          o,
          a
        );
        Gu(
          l,
          t,
          E,
          zt(l)
        );
      } else
        Gu(
          l,
          t,
          a,
          zt(l)
        );
    } catch (T) {
      Gu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: T },
        zt()
      );
    } finally {
      L.p = n, c !== null && i.types !== null && (c.types = i.types), R.T = c;
    }
  }
  function Mv() {
  }
  function ki(l, t, e, a) {
    if (l.tag !== 5) throw Error(y(476));
    var u = Dm(l).queue;
    pm(
      l,
      u,
      t,
      ae,
      e === null ? Mv : function() {
        return Cm(l), e(a);
      }
    );
  }
  function Dm(l) {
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
  function Cm(l) {
    var t = Dm(l);
    t.next === null && (t = l.alternate.memoizedState), Gu(
      l,
      t.next.queue,
      {},
      zt()
    );
  }
  function Ii() {
    return Wl(iu);
  }
  function Mm() {
    return Bl().memoizedState;
  }
  function Um() {
    return Bl().memoizedState;
  }
  function Uv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = zt();
          l = Me(e);
          var a = Ue(t, l, e);
          a !== null && (vt(a, t, e), Uu(a, t, e)), t = { cache: Ai() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rv(l, t, e) {
    var a = zt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wn(l) ? Hm(t, e) : (e = gi(l, t, e, a), e !== null && (vt(e, l, a), qm(e, t, a)));
  }
  function Rm(l, t, e) {
    var a = zt();
    Gu(l, t, e, a);
  }
  function Gu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Wn(l)) Hm(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var c = t.lastRenderedState, i = n(c, e);
          if (u.hasEagerState = !0, u.eagerState = i, bt(i, c))
            return pn(l, t, u, 0), bl === null && An(), !1;
        } catch {
        }
      if (e = gi(l, t, u, a), e !== null)
        return vt(e, l, a), qm(e, t, a), !0;
    }
    return !1;
  }
  function Pi(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Lf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wn(l)) {
      if (t) throw Error(y(479));
    } else
      t = gi(
        l,
        e,
        a,
        2
      ), t !== null && vt(t, l, 2);
  }
  function Wn(l) {
    var t = l.alternate;
    return l === F || t !== null && t === F;
  }
  function Hm(l, t) {
    Qa = Vn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function qm(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Bo(l, e);
    }
  }
  var kn = {
    readContext: Wl,
    use: wn,
    useCallback: Hl,
    useContext: Hl,
    useEffect: Hl,
    useImperativeHandle: Hl,
    useLayoutEffect: Hl,
    useInsertionEffect: Hl,
    useMemo: Hl,
    useReducer: Hl,
    useRef: Hl,
    useState: Hl,
    useDebugValue: Hl,
    useDeferredValue: Hl,
    useTransition: Hl,
    useSyncExternalStore: Hl,
    useId: Hl,
    useHostTransitionStatus: Hl,
    useFormState: Hl,
    useActionState: Hl,
    useOptimistic: Hl,
    useMemoCache: Hl,
    useCacheRefresh: Hl,
    useEffectEvent: Hl
  }, Bm = {
    readContext: Wl,
    use: wn,
    useCallback: function(l, t) {
      return nt().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Wl,
    useEffect: Em,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fn(
        4194308,
        4,
        _m.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return Fn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Fn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = nt();
      t = t === void 0 ? null : t;
      var a = l();
      if (sa) {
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
        if (sa) {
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
      }, a.queue = l, l = l.dispatch = Rv.bind(
        null,
        F,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = nt();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = wi(l);
      var t = l.queue, e = Rm.bind(null, F, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: $i,
    useDeferredValue: function(l, t) {
      var e = nt();
      return Wi(e, l, t);
    },
    useTransition: function() {
      var l = wi(!1);
      return l = pm.bind(
        null,
        F,
        l.queue,
        !0,
        !1
      ), nt().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = F, u = nt();
      if (k) {
        if (e === void 0)
          throw Error(y(407));
        e = e();
      } else {
        if (e = t(), bl === null)
          throw Error(y(349));
        (ll & 127) !== 0 || em(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, Em(um.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, xa(
        9,
        { destroy: void 0 },
        am.bind(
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
      var l = nt(), t = bl.identifierPrefix;
      if (k) {
        var e = wt, a = Kt;
        e = (a & ~(1 << 32 - gt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Ln++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Ov++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Ii,
    useFormState: dm,
    useActionState: dm,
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
      return t.queue = e, t = Pi.bind(
        null,
        F,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Vi,
    useCacheRefresh: function() {
      return nt().memoizedState = Uv.bind(
        null,
        F
      );
    },
    useEffectEvent: function(l) {
      var t = nt(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((ol & 2) !== 0)
          throw Error(y(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Ym = {
    readContext: Wl,
    use: wn,
    useCallback: zm,
    useContext: Wl,
    useEffect: Fi,
    useImperativeHandle: Nm,
    useInsertionEffect: Sm,
    useLayoutEffect: Tm,
    useMemo: Om,
    useReducer: Jn,
    useRef: gm,
    useState: function() {
      return Jn(ve);
    },
    useDebugValue: $i,
    useDeferredValue: function(l, t) {
      var e = Bl();
      return Am(
        e,
        hl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Jn(ve)[0], t = Bl().memoizedState;
      return [
        typeof l == "boolean" ? l : Yu(l),
        t
      ];
    },
    useSyncExternalStore: tm,
    useId: Mm,
    useHostTransitionStatus: Ii,
    useFormState: vm,
    useActionState: vm,
    useOptimistic: function(l, t) {
      var e = Bl();
      return im(e, hl, l, t);
    },
    useMemoCache: Vi,
    useCacheRefresh: Um,
    useEffectEvent: bm
  }, Hv = {
    readContext: Wl,
    use: wn,
    useCallback: zm,
    useContext: Wl,
    useEffect: Fi,
    useImperativeHandle: Nm,
    useInsertionEffect: Sm,
    useLayoutEffect: Tm,
    useMemo: Om,
    useReducer: Ki,
    useRef: gm,
    useState: function() {
      return Ki(ve);
    },
    useDebugValue: $i,
    useDeferredValue: function(l, t) {
      var e = Bl();
      return hl === null ? Wi(e, l, t) : Am(
        e,
        hl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Ki(ve)[0], t = Bl().memoizedState;
      return [
        typeof l == "boolean" ? l : Yu(l),
        t
      ];
    },
    useSyncExternalStore: tm,
    useId: Mm,
    useHostTransitionStatus: Ii,
    useFormState: hm,
    useActionState: hm,
    useOptimistic: function(l, t) {
      var e = Bl();
      return hl !== null ? im(e, hl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Vi,
    useCacheRefresh: Um,
    useEffectEvent: bm
  };
  function lf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : Y({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var tf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = zt(), u = Me(a);
      u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (vt(t, l, a), Uu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = zt(), u = Me(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = Ue(l, u, a), t !== null && (vt(t, l, a), Uu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = zt(), a = Me(e);
      a.tag = 2, t != null && (a.callback = t), t = Ue(l, a, e), t !== null && (vt(t, l, e), Uu(t, l, e));
    }
  };
  function Gm(l, t, e, a, u, n, c) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, c) : t.prototype && t.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function jm(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && tf.enqueueReplaceState(t, t.state, null);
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
  function Xm(l) {
    On(l);
  }
  function Qm(l) {
    console.error(l);
  }
  function Zm(l) {
    On(l);
  }
  function In(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function xm(l, t, e) {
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
  function ef(l, t, e) {
    return e = Me(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      In(l, t);
    }, e;
  }
  function Vm(l) {
    return l = Me(l), l.tag = 3, l;
  }
  function Lm(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        xm(t, e, a);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (l.callback = function() {
      xm(t, e, a), typeof u != "function" && (Xe === null ? Xe = /* @__PURE__ */ new Set([this]) : Xe.add(this));
      var i = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: i !== null ? i : ""
      });
    });
  }
  function qv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && na(
        t,
        e,
        u,
        !0
      ), e = kl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return at === null ? bc() : e.alternate === null && ql === 0 && (ql = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === jn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Zf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === jn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Zf(l, a, u)), !1;
        }
        throw Error(y(435, e.tag));
      }
      return Zf(l, a, u), bc(), !1;
    }
    if (k)
      return t = kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== _i && (l = Error(y(422), { cause: a }), Au(Dt(l, e)))) : (a !== _i && (t = Error(y(423), {
        cause: a
      }), Au(
        Dt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = Dt(a, e), u = ef(
        l.stateNode,
        a,
        u
      ), Ri(l, u), ql !== 4 && (ql = 2)), !1;
    var n = Error(y(520), { cause: a });
    if (n = Dt(n, e), Ku === null ? Ku = [n] : Ku.push(n), ql !== 4 && (ql = 2), t === null) return !0;
    a = Dt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = ef(e.stateNode, a, l), Ri(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Xe === null || !Xe.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Vm(u), Lm(
              u,
              l,
              e,
              a
            ), Ri(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var af = Error(y(461)), Ql = !1;
  function xl(l, t, e, a) {
    t.child = l === null ? Fr(t, null, e, a) : ma(
      t,
      l.child,
      e,
      a
    );
  }
  function Km(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var c = {};
      for (var i in a)
        i !== "ref" && (c[i] = a[i]);
    } else c = a;
    return ca(t), a = Xi(
      l,
      t,
      e,
      c,
      n,
      u
    ), i = Qi(), l !== null && !Ql ? (Zi(l, t, u), ye(l, t, u)) : (k && i && Un(t), t.flags |= 1, xl(l, t, a, u), t.child);
  }
  function wm(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Ei(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, Jm(
        l,
        t,
        n,
        a,
        u
      )) : (l = Cn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !sf(l, u)) {
      var c = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(c, a) && l.ref === t.ref)
        return ye(l, t, u);
    }
    return t.flags |= 1, l = oe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function Jm(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Nu(n, a) && l.ref === t.ref)
        if (Ql = !1, t.pendingProps = a = n, sf(l, u))
          (l.flags & 131072) !== 0 && (Ql = !0);
        else
          return t.lanes = l.lanes, ye(l, t, u);
    }
    return uf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Fm(l, t, e, a) {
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
        return $m(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Yn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? kr(t, n) : qi(), Ir(t);
      else
        return a = t.lanes = 536870912, $m(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (Yn(t, n.cachePool), kr(t, n), qe(), t.memoizedState = null) : (l !== null && Yn(t, null), qi(), qe());
    return xl(l, t, u, e), t.child;
  }
  function ju(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function $m(l, t, e, a, u) {
    var n = Di();
    return n = n === null ? null : { parent: jl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && Yn(t, null), qi(), Ir(t), l !== null && na(l, t, a, !0), t.childLanes = u, null;
  }
  function Pn(l, t) {
    return t = lc(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Wm(l, t, e) {
    return ma(t, l.child, null, e), l = Pn(t, t.pendingProps), l.flags |= 2, St(t), t.memoizedState = null, l;
  }
  function Bv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (k) {
        if (a.mode === "hidden")
          return l = Pn(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, ju(null, l);
        if (Yi(t), (l = Nl) ? (l = _d(
          l,
          Ut
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ze !== null ? { id: Kt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Hr(l), e.return = t, t.child = e, Kl = t, Nl = null)) : l = null, l === null) throw Ae(t);
        return t.lanes = 536870912, null;
      }
      return Pn(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var c = n.dehydrated;
      if (Yi(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Wm(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(y(558));
      else if (Ql || na(l, t, e, !1), u = (e & l.childLanes) !== 0, Ql || u) {
        if (Re.current === null) {
          if (a = bl, a !== null && (c = Yo(a, e), c !== 0 && c !== n.retryLane))
            throw n.retryLane = c, ta(l, c), vt(a, l, c), af;
          bc();
        }
        t = Wm(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, Nl = Ht(c.nextSibling), Kl = t, k = !0, Oe = null, Ut = !1, l !== null && Yr(t, l), t = Pn(t, a), t.flags |= 134221824;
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
  function uf(l, t, e, a, u) {
    return ca(t), e = Xi(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Qi(), l !== null && !Ql ? (Zi(l, t, u), ye(l, t, u)) : (k && a && Un(t), t.flags |= 1, xl(l, t, e, u), t.child);
  }
  function km(l, t, e, a, u, n) {
    return ca(t), t.updateQueue = null, e = lm(
      t,
      a,
      e,
      u
    ), Pr(l), a = Qi(), l !== null && !Ql ? (Zi(l, t, n), ye(l, t, n)) : (k && a && Un(t), t.flags |= 1, xl(l, t, e, n), t.child);
  }
  function Im(l, t, e, a, u) {
    if (ca(t), t.stateNode === null) {
      var n = Ha, c = e.contextType;
      typeof c == "object" && c !== null && (n = Wl(c)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = tf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Mi(t), c = e.contextType, n.context = typeof c == "object" && c !== null ? Wl(c) : Ha, n.state = t.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (lf(
        t,
        e,
        c,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (c = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), c !== n.state && tf.enqueueReplaceState(n, n.state, null), Hu(t, a, n, u), Ru(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var i = t.memoizedProps, o = da(e, i);
      n.props = o;
      var v = n.context, E = e.contextType;
      c = Ha, typeof E == "object" && E !== null && (c = Wl(E));
      var T = e.getDerivedStateFromProps;
      E = typeof T == "function" || typeof n.getSnapshotBeforeUpdate == "function", i = t.pendingProps !== i, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i || v !== c) && jm(
        t,
        n,
        a,
        c
      ), Ce = !1;
      var s = t.memoizedState;
      n.state = s, Hu(t, a, n, u), Ru(), v = t.memoizedState, i || s !== v || Ce ? (typeof T == "function" && (lf(
        t,
        e,
        T,
        a
      ), v = t.memoizedState), (o = Ce || Gm(
        t,
        e,
        o,
        a,
        s,
        v,
        c
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = v), n.props = a, n.state = v, n.context = c, a = o) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Ui(l, t), c = t.memoizedProps, E = da(e, c), n.props = E, T = t.pendingProps, s = n.context, v = e.contextType, o = Ha, typeof v == "object" && v !== null && (o = Wl(v)), i = e.getDerivedStateFromProps, (v = typeof i == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c !== T || s !== o) && jm(
        t,
        n,
        a,
        o
      ), Ce = !1, s = t.memoizedState, n.state = s, Hu(t, a, n, u), Ru();
      var g = t.memoizedState;
      c !== T || s !== g || Ce || l !== null && l.dependencies !== null && qn(l.dependencies) ? (typeof i == "function" && (lf(
        t,
        e,
        i,
        a
      ), g = t.memoizedState), (E = Ce || Gm(
        t,
        e,
        E,
        a,
        s,
        g,
        o
      ) || l !== null && l.dependencies !== null && qn(l.dependencies)) ? (v || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, g, o), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        g,
        o
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = g), n.props = a, n.state = g, n.context = o, a = E) : (typeof n.componentDidUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || c === l.memoizedProps && s === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = ma(
      t,
      l.child,
      null,
      u
    ), t.child = ma(
      t,
      null,
      e,
      u
    )) : xl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = ye(
      l,
      t,
      u
    ), l;
  }
  function Pm(l, t, e, a) {
    return aa(), t.flags |= 256, xl(l, t, e, a), t.child;
  }
  var nf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function cf(l) {
    return { baseLanes: l, cachePool: xr() };
  }
  function ff(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= Nt), l;
  }
  function ls(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, c;
    if ((c = n) || (c = l !== null && l.memoizedState === null ? !1 : (Il.current & 2) !== 0), c && (u = !0, t.flags &= -129), c = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (k) {
        if (u ? He(t) : qe(), (l = Nl) ? (l = _d(
          l,
          Ut
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: ze !== null ? { id: Kt, overflow: wt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Hr(l), e.return = t, t.child = e, Kl = t, Nl = null)) : l = null, l === null) throw Ae(t);
        return io(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (qe(), u = t.mode, n = lc(
        { mode: "hidden", children: n },
        u
      ), a = ea(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = cf(e), a.childLanes = ff(
        l,
        c,
        e
      ), t.memoizedState = nf, ju(null, a)) : (He(t), of(t, n));
    }
    var i = l.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (o !== null)
        return Yv(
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
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, ju(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = cf(e) : (n = u.cachePool, n !== null ? (i = jl._currentValue, n = n.parent !== i ? { parent: i, pool: i } : n) : n = xr(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = ff(
      l,
      c,
      e
    ), t.memoizedState = nf, ju(l.child, a)) : (He(t), e = l.child, l = e.sibling, e = oe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (c = t.deletions, c === null ? (t.deletions = [l], t.flags |= 16) : c.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function of(l, t) {
    return t = lc(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function lc(l, t) {
    return l = rt(22, l, null, t), l.lanes = 0, l;
  }
  function tc(l, t, e) {
    return ma(t, l.child, null, e), l = of(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function Yv(l, t, e, a, u, n, c, i) {
    if (e)
      return t.flags & 256 ? (He(t), t.flags &= -257, tc(
        l,
        t,
        i
      )) : t.memoizedState !== null ? (qe(), t.child = l.child, t.flags |= 128, null) : (qe(), n = u.fallback, c = t.mode, u = lc(
        { mode: "visible", children: u.children },
        c
      ), n = ea(
        n,
        c,
        i,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, ma(t, l.child, null, i), u = t.child, u.memoizedState = cf(i), u.childLanes = ff(
        l,
        a,
        i
      ), t.memoizedState = nf, ju(null, u));
    if (He(t), io(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var o = a.dgst;
      return a = o, a !== "" && (u = Error(y(419)), u.stack = "", u.digest = a, Au({ value: u, source: null, stack: null })), tc(
        l,
        t,
        i
      );
    }
    if (Ql || na(l, t, i, !1), a = (i & l.childLanes) !== 0, Ql || a) {
      if (Re.current !== null)
        return tc(
          l,
          t,
          i
        );
      if (a = bl, a !== null && (u = Yo(
        a,
        i
      ), u !== 0 && u !== c.retryLane))
        throw c.retryLane = u, ta(l, u), vt(a, l, u), af;
      return co(n) || bc(), tc(
        l,
        t,
        i
      );
    }
    return co(n) ? (t.flags |= 192, t.child = l.child, null) : (l = c.treeContext, Nl = Ht(n.nextSibling), Kl = t, k = !0, Oe = null, Ut = !1, l !== null && Yr(t, l), t = of(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function ts(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Hn(l.return, t, e);
  }
  function es(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && xn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ec(l, t, e, a, u, n) {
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
  function rf(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function mf(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var c = Il.current;
    if (t.flags & 128)
      return qu(t, c), null;
    var i = (c & 2) !== 0;
    if (i ? (c = c & 1 | 2, t.flags |= 128) : c &= 1, qu(t, c), u === "backwards" && l !== null ? (rf(l), xl(l, t, a, e), rf(l)) : xl(l, t, a, e), a = k ? Ou : 0, !i && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && ts(l, e, t);
        else if (l.tag === 19)
          ts(l, e, t);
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
        e = es(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, rf(t)), ec(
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
          if (l = u.alternate, l !== null && xn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ec(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ec(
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
        e = es(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ec(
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
  function as(l, t, e) {
    var a = t.pendingProps;
    return pe(t, t.type, a.value), xl(l, t, a.children, e), t.child;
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
  function sf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && qn(l)));
  }
  function Gv(l, t, e) {
    switch (t.tag) {
      case 3:
        cn(t, t.stateNode.containerInfo), pe(t, jl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        jc(t);
        break;
      case 4:
        cn(t, t.stateNode.containerInfo);
        break;
      case 10:
        pe(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Yi(t), null;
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
          return a || (e & u) !== 0 ? ls(l, t, e) : (He(t), l = ye(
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
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), qu(t, Il.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Fm(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        pe(t, jl, l.memoizedState.cache);
    }
    return ye(l, t, e);
  }
  function us(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ql = !0;
      else {
        if (!sf(l, e) && (t.flags & 128) === 0)
          return Ql = !1, Gv(
            l,
            t,
            e
          );
        Ql = (l.flags & 131072) !== 0;
      }
    else
      Ql = !1, k && (t.flags & 1048576) !== 0 && Br(t, Ou, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = oa(t.elementType), t.type = l, typeof l == "function")
            Ei(l) ? (a = da(l, a), t.tag = 1, t = Im(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = uf(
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
                t.tag = 11, t = Km(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === El) {
                t.tag = 14, t = wm(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Vl) {
                t.tag = 10, t.type = l, t = as(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = cl(l) || l, Error(y(306, t, ""));
          }
        }
        return t;
      case 0:
        return uf(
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
        ), Im(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (cn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(y(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Ui(l, t), Hu(t, a, null, e);
          var c = t.memoizedState;
          if (a = c.cache, pe(t, jl, a), a !== n.cache && Oi(
            t,
            [jl],
            e,
            !0
          ), Ru(), a = c.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Pm(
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
              ), Au(u), t = Pm(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, Nl = Ht(l.firstChild), Kl = t, k = !0, Oe = null, Ut = !0, e = Fr(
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
            xl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (e = Cd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : k || (t.stateNode = fd(
          t.type,
          t.pendingProps,
          be.current,
          t
        )) : t.memoizedState = Cd(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return jc(t), l === null && k && (a = t.stateNode = Od(
          t.type,
          t.pendingProps,
          be.current
        ), Kl = t, Ut = !0, u = Nl, xe(t.type) ? (fo = u, Nl = Ht(a.firstChild)) : Nl = u), xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && k && ((u = a = Nl) && (a = Uy(
          a,
          t.type,
          t.pendingProps,
          Ut
        ), a !== null ? (t.stateNode = a, Kl = t, Nl = Ht(a.firstChild), Ut = !1, u = !0) : u = !1), u || Ae(t)), jc(t), u = t.type, n = t.pendingProps, c = l !== null ? l.memoizedProps : null, a = n.children, Pf(u, n) ? a = null : c !== null && Pf(u, c) && (t.flags |= 32), t.memoizedState !== null && (u = Xi(
          l,
          t,
          Av,
          null,
          null,
          e
        ), iu._currentValue = u), Va(l, t), xl(l, t, a, e), t.child;
      case 6:
        return l === null && k && ((l = e = Nl) && (e = Ry(
          e,
          t.pendingProps,
          Ut
        ), e !== null ? (t.stateNode = e, Kl = t, Nl = null, l = !0) : l = !1), l || Ae(t)), null;
      case 13:
        return ls(l, t, e);
      case 4:
        return cn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = ma(
          t,
          null,
          a,
          e
        ) : xl(l, t, a, e), t.child;
      case 11:
        return Km(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Va(l, t), xl(l, t, a, e), t.child;
      case 8:
        return xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return xl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return as(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ca(t), u = Wl(u), a = a(u), t.flags |= 1, xl(l, t, a, e), t.child;
      case 14:
        return wm(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return Jm(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return mf(l, t, e);
      case 31:
        return Bv(l, t, e);
      case 22:
        return Fm(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ca(t), a = Wl(jl), l === null ? (u = Di(), u === null && (u = bl, n = Ai(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Mi(t), pe(t, jl, u)) : ((l.lanes & e) !== 0 && (Ui(l, t), Hu(t, null, null, e), Ru()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), pe(t, jl, a)) : (a = n.cache, pe(t, jl, a), a !== u.cache && Oi(
          t,
          [jl],
          e,
          !0
        ))), xl(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : k && Un(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), xl(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(y(156, t.tag));
  }
  function he(l) {
    l.flags |= 4;
  }
  function df(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Hd(t, a) : Hd(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Xs()) l.flags |= 8192;
        else
          throw ra = jn, Ci;
    } else l.flags &= -16777217;
  }
  function ns(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !qd(t))
      if (Xs()) l.flags |= 8192;
      else
        throw ra = jn, Ci;
  }
  function ac(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Ho() : 536870912, l.lanes |= t, Fa |= t);
  }
  function Xu(l, t) {
    if (!k)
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
  function zl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function jv(l, t, e) {
    var a = t.pendingProps;
    switch (Ti(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return zl(t), null;
      case 1:
        return zl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), se(jl), Sa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ya(t) ? he(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ni())), zl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (he(t), n !== null ? (zl(t), ns(t, n)) : (zl(t), df(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (he(t), zl(t), ns(t, n)) : (zl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && he(t), zl(t), df(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (fn(t), e = be.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Vt.current, Ya(t) ? Gr(t) : (l = Od(u, a, e), t.stateNode = l, he(t));
        }
        return zl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (fn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && he(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(y(166));
            return zl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Vt.current, Ya(t))
            Gr(t);
          else {
            var c = Wu(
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
            n[$l] = t, n[ot] = a;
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
            l: switch (lt(n, u, a), u) {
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
        return zl(t), t.subtreeFlags &= -33554433, df(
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
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = Kl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[$l] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || ud(l.nodeValue, e)), l || Ae(t, !0);
          } else
            l = Wu(l).createTextNode(
              a
            ), l[$l] = t, t.stateNode = l;
        }
        return zl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ya(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(y(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(y(557));
              l[$l] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), l = !1;
          } else
            e = Ni(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (St(t), t) : (St(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(y(558));
        }
        return zl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ya(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(y(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(y(317));
              u[$l] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            zl(t), u = !1;
          } else
            u = Ni(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (St(t), t) : (St(t), null);
        }
        return St(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ac(t, t.updateQueue), zl(t), null);
      case 4:
        return Sa(), l === null && Ff(t.stateNode.containerInfo), t.flags |= 67108864, zl(t), null;
      case 10:
        return se(t.type), zl(t), null;
      case 19:
        if (Gi(t), a = t.memoizedState, a === null) return zl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Xu(a, !1);
          else {
            if (ql !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = xn(l), n !== null) {
                  for (t.flags |= 128, Xu(a, !1), l = n.updateQueue, t.updateQueue = l, ac(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Rr(e, l), e = e.sibling;
                  return qu(
                    t,
                    Il.current & 1 | 2
                  ), k && re(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && yt() > yc && (t.flags |= 128, u = !0, Xu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = xn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ac(t, l), Xu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !k)
                return zl(t), null;
            } else
              2 * yt() - a.renderingStartTime > yc && e !== 536870912 && (t.flags |= 128, u = !0, Xu(a, !1), t.lanes = 4194304);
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
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = yt(), l.sibling = null, n = Il.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || k ? qu(t, n) : (e = n, _l(kl, t), _l(Il, e), at === null && (at = t)), k && re(t, a.treeForkCount), l;
        }
        return zl(t), null;
      case 22:
      case 23:
        return St(t), Bi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (zl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : zl(t), e = t.updateQueue, e !== null && ac(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Fl(fa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), se(jl), zl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, zl(t), null;
    }
    throw Error(y(156, t.tag));
  }
  function Xv(l, t) {
    switch (Ti(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return se(jl), Sa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return fn(t), null;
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
        return Gi(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sa(), null;
      case 10:
        return se(t.type), null;
      case 22:
      case 23:
        return St(t), Bi(), l !== null && Fl(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return se(jl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cs(l, t) {
    switch (Ti(t), t.tag) {
      case 3:
        se(jl), Sa();
        break;
      case 26:
      case 27:
      case 5:
        fn(t);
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
        Gi(t);
        break;
      case 10:
        se(t.type);
        break;
      case 22:
      case 23:
        St(t), Bi(), l !== null && Fl(fa);
        break;
      case 24:
        se(jl);
    }
  }
  function Qu(l, t) {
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
      vl(t, t.return, i);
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
                vl(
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
      vl(t, t.return, E);
    }
  }
  function is(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        Wr(t, e);
      } catch (a) {
        vl(l, l.return, a);
      }
    }
  }
  function fs(l, t, e) {
    e.props = da(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      vl(l, t, a);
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
            (u.ref === null || u.ref.name !== n) && (u.ref = yd(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var c = new Ot(l);
              b(
                l.child,
                !1,
                Cy,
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
      vl(l, t, i);
    }
  }
  function Pl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          vl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          vl(l, t, u);
        }
      else e.current = null;
  }
  function uc(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Td(
          l.stateNode,
          t[e]
        );
  }
  function os(l) {
    for (var t = l.return; t !== null && (yf(t) && Td(l.stateNode, t.stateNode), !vf(t)); )
      t = t.return;
  }
  function Zu(l) {
    for (var t = l.return; t !== null && (yf(t) && My(l.stateNode, t.stateNode), !vf(t)); )
      t = t.return;
  }
  function vf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function yf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function hf(l) {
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
      vl(l, l.return, u);
    }
  }
  function gf(l, t, e) {
    try {
      var a = l.stateNode;
      my(a, l.type, e, t), a[ot] = t;
    } catch (u) {
      vl(l, l.return, u);
    }
  }
  function rs(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && xe(l.type) || l.tag === 4;
  }
  function Ef(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || rs(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && xe(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function bf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Lt)), uc(l, a), il = !0;
    else if (u !== 4 && (u === 27 && (uc(l, a), a = null, xe(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (bf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        bf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function nc(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), uc(l, a), il = !0;
    else if (u !== 4 && (u === 27 && (uc(l, a), a = null, xe(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (nc(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        nc(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ms(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      lt(t, a, e), t[$l] = l, t[ot] = e;
    } catch (n) {
      vl(l, l.return, n);
    }
  }
  var cc = !1, Tt = null;
  function ss(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (cc = !0);
  }
  var Ft = null;
  function ds() {
    var l = Ft;
    return Ft = null, l;
  }
  var mt = 0;
  function La(l, t, e, a, u) {
    return mt = 0, vs(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function vs(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var c = l.stateNode;
        if (a !== null) {
          var i = eo(c);
          a.push(i), i.view && (n = !0);
        } else
          n || eo(c).view && (n = !0);
        cc = !0, dd(
          c,
          mt === 0 ? t : t + "_" + mt,
          e
        ), mt++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || vs(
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
      l.tag === 5 ? vd(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || $t(
        l.child,
        t
      )), l = l.sibling;
  }
  function ic(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (ic(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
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
  function Sf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ie(a, e), n = fe(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? La(l, u, n, null, !1) ? (ic(l), e.paired || t || Ia(l, a.onEnter)) : $t(l.child, !1) : ic(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Sf(l, t), l = l.sibling;
    else ic(l);
  }
  function Tf(l) {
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
            Tf(l);
          }
          l = l.sibling;
        }
    }
  }
  function _f(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ie(t, l.stateNode), a = Tt !== null ? Tt.get(e) : void 0, u = fe(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (La(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, Tt.delete(e), Ia(l, t.onShare)) : Ia(l, t.onExit) : $t(l.child, !1)), Tt !== null && Tf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        _f(l), l = l.sibling;
    else
      Tt !== null && Tf(l);
  }
  function ys(l) {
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
        (l.subtreeFlags & 33554432) !== 0 && ys(l);
      l = l.sibling;
    }
  }
  function Nf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, $t(l.child, !1));
          }
          Nf(l);
        }
        l = l.sibling;
      }
  }
  function fc(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, $t(l.child, !1), Nf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        fc(l), l = l.sibling;
    else Nf(l);
  }
  function hs(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? $t(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && hs(l), l = l.sibling;
  }
  function zf(l, t, e, a, u, n, c) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null && mt < n.length) {
          var v = n[mt], E = eo(o);
          (v.view || E.view) && (i = !0);
          var T;
          if (T = (l.flags & 4) === 0)
            if (E.clip) T = !0;
            else {
              T = v.rect;
              var s = E.rect;
              T = T.y !== s.y || T.x !== s.x || T.height !== s.height || T.width !== s.width;
            }
          T && (l.flags |= 4), E.abs ? E = !v.abs : (v = v.rect, E = E.rect, E = v.height !== E.height || v.width !== E.width), E && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && dd(
          o,
          mt === 0 ? e : e + "_" + mt,
          u
        ), i && (l.flags & 4) !== 0 || (Ft === null && (Ft = []), Ft.push(
          o,
          mt === 0 ? a : a + "_" + mt,
          t.memoizedProps
        )), mt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && c ? l.flags |= t.flags & 32 : zf(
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
  function gs(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ie(e, a), n = fe(e.default, e.update), c;
        c = l.memoizedState, l.memoizedState = null, a = l;
        var i = l.child;
        mt = 0, u = zf(
          a,
          i,
          u,
          u,
          n,
          c,
          !1
        ), (l.flags & 4) !== 0 && u && Ia(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && gs(l);
      l = l.sibling;
    }
  }
  var wl = !1, ml = !1, Wt = !1, Of = !1, Es = typeof WeakSet == "function" ? WeakSet : Set, Jl = null, kt = !1, xu = !1, oc = !1, Af = !1;
  function Qv(l, t, e) {
    if (l = l.containerInfo, kf = fu, l = _r(l), mi(l)) {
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
            var i = 0, o = -1, v = -1, E = 0, T = 0, s = l, g = null;
            t: for (; ; ) {
              for (var z; s !== a || n !== 0 && s.nodeType !== 3 || (o = i + n), s !== c || u !== 0 && s.nodeType !== 3 || (v = i + u), s.nodeType === 3 && (i += s.nodeValue.length), (z = s.firstChild) !== null; )
                g = s, s = z;
              for (; ; ) {
                if (s === l) break t;
                if (g === a && ++E === n && (o = i), g === c && ++T === u && (v = i), (z = s.nextSibling) !== null) break;
                s = g, g = s.parentNode;
              }
              s = z;
            }
            a = o === -1 || v === -1 ? null : { start: o, end: v };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (If = { focusedElem: l, selectionRange: a }, fu = !1, e = (e & 335544064) === e, Jl = t, t = e ? 9270 : 1024; Jl !== null; ) {
      if (l = Jl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && _f(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && ss(l), rc(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && _f(a), rc(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && ss(l), rc(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Jl = a) : (e && ys(l), rc(e));
      }
    }
    Tt = null;
  }
  function rc(l) {
    for (; Jl !== null; ) {
      var t = Jl, e = l, a = t.alternate, u = t.flags;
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
              vl(t, t.return, i);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              no(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  no(a);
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
        a.return = t.return, Jl = a;
        break;
      }
      Jl = t.return;
    }
  }
  function bs(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        It(l, e), a & 4 && Qu(5, e);
        break;
      case 1:
        if (It(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (c) {
              vl(e, e.return, c);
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
              vl(
                e,
                e.return,
                c
              );
            }
          }
        a & 64 && is(e), a & 512 && Jt(e, e.return);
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
            Wr(l, t);
          } catch (c) {
            vl(e, e.return, c);
          }
        }
        break;
      case 27:
        t === null && a & 4 && ms(e);
      case 26:
      case 5:
        It(l, e), t === null && a & 4 && hf(e), a & 512 && Jt(e, e.return);
        break;
      case 12:
        It(l, e);
        break;
      case 31:
        It(l, e), a & 4 && Ns(l, e);
        break;
      case 13:
        It(l, e), a & 4 && zs(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Iv.bind(
          null,
          e
        ), Hy(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || wl, !a) {
          var n = t !== null && t.memoizedState !== null || ml;
          t = wl, u = ml, wl = a, (ml = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), Xt(
            l,
            e,
            a
          )) : It(l, e), wl = t, ml = u;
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
  function pf(l, t) {
    for (l = l.child; l !== null; )
      Ss(l, t), l = l.sibling;
  }
  function Ss(l, t) {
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
          vl(l, l.return, o);
        }
        Df(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, il = !0;
        } catch (o) {
          vl(l, l.return, o);
        }
        break;
      case 18:
        try {
          var i = l.stateNode;
          t ? sd(i, !0) : sd(l.stateNode, !1);
        } catch (o) {
          vl(l, l.return, o);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && pf(l, t);
        break;
      default:
        pf(l, t);
    }
  }
  function Df(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Ss(e, a);
              break l;
            case 22:
              e.memoizedState === null && Df(e, a);
              break l;
            default:
              Df(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Ts(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Ts(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && yn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var Dl = null, st = !1;
  function Gt(l, t, e) {
    for (e = e.child; e !== null; )
      _s(l, t, e), e = e.sibling;
  }
  function _s(l, t, e) {
    if (ht && typeof ht.onCommitFiberUnmount == "function")
      try {
        ht.onCommitFiberUnmount(mu, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        ml || Pl(e, t), Gt(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !ml && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        ml || Pl(e, t), Zu(e);
        var a = Dl, u = st;
        xe(e.type) && (Dl = e.stateNode, st = !1), Gt(
          l,
          t,
          e
        ), Ad(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Dl = a, st = u;
        break;
      case 5:
        ml || Pl(e, t), Zu(e);
      case 6:
        if (e.tag === 6 && Zu(e), a = Dl, u = st, Dl = null, Gt(
          l,
          t,
          e
        ), Dl = a, st = u, Dl !== null)
          if (st)
            try {
              (Dl.nodeType === 9 ? Dl.body : Dl.nodeName === "HTML" ? Dl.ownerDocument.body : Dl).removeChild(e.stateNode), il = !0;
            } catch (n) {
              vl(
                e,
                t,
                n
              );
            }
          else
            try {
              Dl.removeChild(e.stateNode), il = !0;
            } catch (n) {
              vl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        Dl !== null && (st ? (l = Dl, md(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), ou(l)) : md(Dl, e.stateNode));
        break;
      case 4:
        a = Dl, u = st, Dl = e.stateNode.containerInfo, st = !0, Gt(
          l,
          t,
          e
        ), Dl = a, st = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Be(2, e, t), ml || Be(4, e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 1:
        ml || (Pl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && fs(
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
        ml = (a = ml) || e.memoizedState !== null, Gt(
          l,
          t,
          e
        ), ml = a;
        break;
      case 30:
        Pl(e, t), Gt(
          l,
          t,
          e
        );
        break;
      case 7:
        ml || Pl(e, t), Gt(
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
  function Ns(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        ou(l);
      } catch (e) {
        vl(t, t.return, e);
      }
    }
  }
  function zs(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        ou(l);
      } catch (e) {
        vl(t, t.return, e);
      }
  }
  function Zv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new Es()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new Es()), t;
      default:
        throw Error(y(435, l.tag));
    }
  }
  function mc(l, t) {
    var e = Zv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = Pv.bind(null, l, a);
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
              if (xe(o.type)) {
                Dl = o.stateNode, st = !1;
                break l;
              }
              break;
            case 5:
              Dl = o.stateNode, st = !1;
              break l;
            case 3:
            case 4:
              Dl = o.stateNode.containerInfo, st = !0;
              break l;
          }
          o = o.return;
        }
        if (Dl === null) throw Error(y(160));
        _s(c, i, n), Dl = null, st = !1, c = n.alternate, c !== null && (c.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Os(t, l, e), t = t.sibling;
  }
  var jt = null;
  function Os(l, t, e) {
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
        ct(t, l, e), it(l), u & 4 && (Be(3, l, l.return), Qu(3, l), Be(5, l, l.return));
        break;
      case 1:
        ct(t, l, e), it(l), u & 512 && (ml || a === null || Pl(a, a.return)), u & 64 && wl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = jt, ct(t, l, e), it(l), u & 512 && (ml || a === null || Pl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (wl)
                  l.stateNode = fd(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[vu] || a[$l] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), lt(a, t, e), a[$l] = l, Ll(a), t = a;
                        break l;
                      case "link":
                        if (n = Rd(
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
                        a = u.createElement(t), lt(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Rd(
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
                        a = u.createElement(t), lt(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(y(468, t));
                    }
                    a[$l] = l, Ll(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                wl || so(n, l.type, l.stateNode);
            else
              l.stateNode = Ud(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || ml || t.parentNode.removeChild(t)) : u.count--, e === null ? wl || so(n, l.type, l.stateNode) : Ud(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && gf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ct(t, l, e), it(l), u & 512 && (ml || a === null || Pl(a, a.return)), a !== null && u & 4 && gf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Wt, Wt = !1, ct(t, l, e), Wt = n, it(l), u & 512 && (ml || a === null || Pl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            Aa(t, ""), il = !0;
          } catch (E) {
            vl(l, l.return, E);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, gf(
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
            e.nodeValue = t, il = !0;
          } catch (E) {
            vl(l, l.return, E);
          }
        }
        break;
      case 3:
        if (il = !1, Ac = null, n = jt, jt = ku(t.containerInfo), ct(t, l, e), jt = n, it(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ou(t.containerInfo);
          } catch (E) {
            vl(l, l.return, E);
          }
        Of && (Of = !1, As(l)), il = !1;
        break;
      case 4:
        u = Wt, Wt = wl, a = wo(), n = jt, jt = ku(
          l.stateNode.containerInfo
        ), ct(t, l, e), it(l), jt = n, il && xu && (oc = !0), il = a, Wt = u;
        break;
      case 12:
        ct(t, l, e), it(l);
        break;
      case 31:
        ct(t, l, e), it(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mc(l, t)));
        break;
      case 13:
        ct(t, l, e), it(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (vc = yt()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mc(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var i = wl, o = ml, v = Wt;
        wl = i || n, Wt = v || n, ml = o || c, ct(t, l, e), ml = o, Wt = v, wl = i, it(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || c || wl || ml || (t = c || ml, e = wl, a = ml, wl = n || wl, ml = t, Ye(l, 2), wl = e, ml = a), !n && Wt || pf(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, mc(l, e))));
        break;
      case 19:
        ct(t, l, e), it(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, mc(l, t)));
        break;
      case 30:
        u & 512 && (ml || a === null || Pl(a, a.return)), u = wo(), n = xu, c = (e & 335544064) === e, i = l.memoizedProps, xu = c && fe(
          i.default,
          i.update
        ) !== "none", ct(t, l, e), it(l), c && a !== null && il && (l.flags |= 4), xu = n, il = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (ml || a === null || Pl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        ct(t, l, e), it(l);
    }
  }
  function it(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (rs(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (yf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (vf(u)) break;
          u = u.return;
        }
        var c = a;
        if (e == null) throw Error(y(160));
        switch (e.tag) {
          case 27:
            var i = e.stateNode, o = Ef(l);
            nc(
              l,
              o,
              i,
              c
            );
            break;
          case 5:
            var v = e.stateNode;
            e.flags & 32 && (Aa(v, ""), e.flags &= -33);
            var E = Ef(l);
            nc(
              l,
              E,
              v,
              c
            );
            break;
          case 3:
          case 4:
            var T = e.stateNode.containerInfo, s = Ef(l);
            bf(
              l,
              s,
              T,
              c
            );
            break;
          default:
            throw Error(y(161));
        }
      } catch (g) {
        vl(l, l.return, g);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function As(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        As(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fu = !0, t.reset(), fu = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        ps(t, l), t = t.sibling;
    else gs(t);
  }
  function ps(l, t) {
    var e = l.alternate;
    if (e === null) Sf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (Af = kt = !1, ds(), Ka(t, l), !kt && !oc) {
            if (l = Ft, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                vd(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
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
          a = kt, kt = !1, Ka(t, l), kt && (oc = !0), kt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? Sf(l, !1) : Ka(t, l));
          break;
        case 30:
          a = kt, u = ds(), kt = !1, Ka(t, l), kt && (l.flags |= 4);
          var n = l.memoizedProps, c = l.stateNode;
          t = ie(n, c), c = ie(e.memoizedProps, c);
          var i = fe(n.default, n.update);
          i === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, mt = 0, t = zf(
            l,
            e,
            t,
            c,
            i,
            n,
            !0
          ), mt !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ia(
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
        bs(l, t.alternate, t), t = t.sibling;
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
          Pl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && fs(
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
          Pl(e, e.return), e.tag !== 5 && e.tag !== 27 || Zu(e), Ye(
            e,
            a
          );
          break;
        case 6:
          Zu(e);
          break;
        case 26:
          Pl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || ml || u.parentNode.removeChild(u), Ye(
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
          Pl(e, e.return), Ye(
            e,
            a
          );
          break;
        case 7:
          Pl(e, e.return);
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
          ), Qu(4, n);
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
              vl(a, a.return, E);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var o = a.stateNode;
            try {
              var v = u.shared.hiddenCallbacks;
              if (v !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < v.length; u++)
                  $r(v[u], o);
            } catch (E) {
              vl(a, a.return, E);
            }
          }
          i && c & 64 && is(n), Jt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && ms(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || os(n), Xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && hf(n), Jt(n, n.return);
          break;
        case 6:
          os(n);
          break;
        case 26:
          o = n.stateNode, n.memoizedState !== null || o === null || wl || so(
            ku(o.ownerDocument),
            n.type,
            o
          ), Xt(
            u,
            n,
            e
          ), i && a === null && c & 4 && hf(n), Jt(n, n.return);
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
          ), i && c & 4 && Ns(u, n);
          break;
        case 13:
          Xt(
            u,
            n,
            e
          ), i && c & 4 && zs(u, n);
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
  function Cf(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && pu(e));
  }
  function Mf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && pu(l));
  }
  function Rt(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Ds(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && hs(t);
  }
  function Ds(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && fc(t);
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
        ), n & 2048 && Qu(9, t);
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
        ), u && Af && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && pu(n)));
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
            vl(t, t.return, v);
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
        c = t.stateNode, i = t.alternate, t.memoizedState !== null ? (u && i !== null && i.memoizedState === null && fc(i), c._visibility & 2 ? Rt(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && i !== null && i.memoizedState !== null && fc(t), c._visibility & 2 ? Rt(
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
        ))), n & 2048 && Cf(i, t);
        break;
      case 24:
        Rt(
          l,
          t,
          e,
          a
        ), n & 2048 && Mf(t.alternate, t);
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
          ), Qu(8, c);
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
          ) : Vu(
            n,
            c
          ) : (E._visibility |= 2, wa(
            n,
            c,
            i,
            o,
            u
          )), u && v & 2048 && Cf(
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
          ), u && v & 2048 && Mf(c.alternate, c);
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
  function Vu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Vu(e, a), u & 2048 && Cf(
              a.alternate,
              a
            );
            break;
          case 24:
            Vu(e, a), u & 2048 && Mf(a.alternate, a);
            break;
          default:
            Vu(e, a);
        }
        t = t.sibling;
      }
  }
  var va = 8192;
  function ya(l, t, e) {
    if (l.subtreeFlags & va)
      for (l = l.child; l !== null; )
        Cs(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Cs(l, t, e) {
    switch (l.tag) {
      case 26:
        ya(
          l,
          t,
          e
        ), l.flags & va && (l.memoizedState !== null ? Jy(
          e,
          jt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && Yd(e, l)));
        break;
      case 5:
        ya(
          l,
          t,
          e
        ), l.flags & va && (l = l.stateNode, (t & 335544128) === t && Yd(e, l));
        break;
      case 3:
      case 4:
        var a = jt;
        jt = ku(l.stateNode.containerInfo), ya(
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
  function Ms(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Lu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Jl = a, Rs(
            a,
            l
          );
        }
      Ms(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Us(l), l = l.sibling;
  }
  function Us(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Lu(l), l.flags & 2048 && Be(9, l, l.return);
        break;
      case 3:
        Lu(l);
        break;
      case 12:
        Lu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, sc(l)) : Lu(l);
        break;
      default:
        Lu(l);
    }
  }
  function sc(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Jl = a, Rs(
            a,
            l
          );
        }
      Ms(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          Be(8, t, t.return), sc(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, sc(t));
          break;
        default:
          sc(t);
      }
      l = l.sibling;
    }
  }
  function Rs(l, t) {
    for (; Jl !== null; ) {
      var e = Jl;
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
          pu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Jl = a;
      else
        l: for (e = l; Jl !== null; ) {
          a = Jl;
          var u = a.sibling, n = a.return;
          if (Ts(a), a === e) {
            Jl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Jl = u;
            break l;
          }
          Jl = n;
        }
    }
  }
  var xv = {
    getCacheForType: function(l) {
      var t = Wl(jl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Wl(jl).controller.signal;
    }
  }, Vv = typeof WeakMap == "function" ? WeakMap : Map, ol = 0, bl = null, I = null, ll = 0, dl = 0, _t = null, Ge = !1, Ja = !1, Uf = !1, ge = 0, ql = 0, je = 0, ha = 0, dc = 0, Nt = 0, Fa = 0, Ku = null, dt = null, Rf = !1, vc = 0, Hs = 0, yc = 1 / 0, hc = null, Xe = null, Cl = 0, Qt = null, ga = null, Pt = 0, Hf = 0, qf = null, qs = null, $a = null, Wa = null, ka = null, wu = 0, gc = null;
  function zt() {
    return (ol & 2) !== 0 && ll !== 0 ? ll & -ll : R.T !== null ? Lf() : Go();
  }
  function Bs() {
    if (Nt === 0)
      if ((ll & 536870912) === 0 || k) {
        var l = mn;
        mn <<= 1, (mn & 3932160) === 0 && (mn = 262144), Nt = l;
      } else Nt = 536870912;
    return l = kl.current, l !== null && (l.flags |= 32), Nt;
  }
  function Ia(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = yd(
        ie(l.memoizedProps, e)
      )), Wa === null && (Wa = []), Wa.push(t.bind(null, a));
    }
  }
  function vt(l, t, e) {
    (l === bl && (dl === 2 || dl === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Qe(
      l,
      ll,
      Nt,
      !1
    )), du(l, e), ((ol & 2) === 0 || l !== bl) && (l === bl && ((ol & 2) === 0 && (ha |= e), ql === 4 && Qe(
      l,
      ll,
      Nt,
      !1
    )), le(l));
  }
  function Ys(l, t, e) {
    if ((ol & 6) !== 0) throw Error(y(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || su(l, t), u = a ? wv(l, t) : Yf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ja && !a && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Lv(e)) {
          u = Yf(l, t, !1), n = !1;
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
              u = Ku;
              var o = i.current.memoizedState.isDehydrated;
              if (o && (Pa(i, c).flags |= 256), c = Yf(
                i,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Uf && !o) {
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
          if ((t & 62914560) === t && (u = vc + 300 - yt(), 10 < u)) {
            if (Qe(
              a,
              t,
              Nt,
              !Ge
            ), dn(a, 0, !0) !== 0) break l;
            Pt = t, a.timeoutHandle = to(
              Gs.bind(
                null,
                a,
                e,
                dt,
                hc,
                Rf,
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
          Gs(
            a,
            e,
            dt,
            hc,
            Rf,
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
  function Gs(l, t, e, a, u, n, c, i, o, v, E, T, s, g) {
    l.timeoutHandle = -1;
    var z = t.subtreeFlags, C = (n & 335544064) === n;
    if (T = null, (C || z & 8192 || (z & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Lt
    }, Tt = null, Cs(
      t,
      n,
      T
    ), C && (z = T, C = l.containerInfo, C = (C.nodeType === 9 ? C : C.ownerDocument).__reactViewTransition, C != null && (z.count++, z.waitingForViewTransition = !0, z = ln.bind(z), C.finished.then(z, z))), z = (n & 62914560) === n ? vc - yt() : (n & 4194048) === n ? Hs - yt() : 0, z = Fy(
      T,
      z
    ), z !== null)) {
      Pt = n, l.cancelPendingCommit = z(
        Ks.bind(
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
          T,
          null,
          s,
          g
        )
      ), Qe(l, n, c, !v);
      return;
    }
    Ks(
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
      T
    );
  }
  function Lv(l) {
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
    t = Ro(l, t), t &= ~dc, t &= ~ha, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - gt(u), c = 1 << n;
      a[n] = -1, u &= ~c;
    }
    e !== 0 && qo(l, e, t);
  }
  function Ec() {
    return (ol & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function Bf() {
    if (I !== null) {
      if (dl === 0)
        var l = I.return;
      else
        l = I, me = ua = null, xi(l), Xa = null, Mu = 0, l = I;
      for (; l !== null; )
        cs(l.alternate, l), l = l.return;
      I = null;
    }
  }
  function Pa(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, vy(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), Pt = 0, Bf(), bl = l, I = e = oe(l.current, null), ll = t, dl = 0, _t = null, Ge = !1, Ja = su(l, t), Uf = !1, Fa = Nt = dc = ha = je = ql = 0, dt = Ku = null, Rf = !1, ge = Ro(l, t), An(), e;
  }
  function js(l, t) {
    F = null, R.H = kn, t === ja || t === Gn ? (t = Kr(), dl = 3) : t === Ci ? (t = Kr(), dl = 4) : dl = t === af ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, _t = t, I === null && (ql = 1, In(
      l,
      Dt(t, l.current)
    ));
  }
  function Xs() {
    var l = kl.current;
    return l === null ? !0 : (ll & 4194048) === ll ? at === null : (ll & 62914560) === ll || (ll & 536870912) !== 0 ? l === at : !1;
  }
  function Qs() {
    var l = R.H;
    return R.H = kn, l === null ? kn : l;
  }
  function Zs() {
    var l = R.A;
    return R.A = xv, l;
  }
  function bc() {
    ql = 4, Ge || (ll & 4194048) !== ll && kl.current !== null || (Ja = !0), (je & 134217727) === 0 && (ha & 134217727) === 0 || bl === null || Qe(
      bl,
      ll,
      Nt,
      !1
    );
  }
  function Yf(l, t, e) {
    var a = ol;
    ol |= 2;
    var u = Qs(), n = Zs();
    (bl !== l || ll !== t) && (hc = null, Pa(l, t)), t = !1;
    var c = ql;
    l: do
      try {
        if (dl !== 0 && I !== null) {
          var i = I, o = _t;
          switch (dl) {
            case 8:
              Bf(), c = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              kl.current === null && (t = !0);
              var v = dl;
              if (dl = 0, _t = null, lu(l, i, o, v), e && Ja) {
                c = 0;
                break l;
              }
              break;
            default:
              v = dl, dl = 0, _t = null, lu(l, i, o, v);
          }
        }
        Kv(), c = ql;
        break;
      } catch (E) {
        js(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, me = ua = null, ol = a, R.H = u, R.A = n, I === null && (bl = null, ll = 0, An()), c;
  }
  function Kv() {
    for (; I !== null; ) xs(I);
  }
  function wv(l, t) {
    var e = ol;
    ol |= 2;
    var a = Qs(), u = Zs();
    bl !== l || ll !== t ? (hc = null, yc = yt() + 500, Pa(l, t)) : Ja = su(
      l,
      t
    );
    l: do
      try {
        if (dl !== 0 && I !== null) {
          t = I;
          var n = _t;
          t: switch (dl) {
            case 1:
              dl = 0, _t = null, lu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Vr(n)) {
                dl = 0, _t = null, Vs(t);
                break;
              }
              t = function() {
                dl !== 2 && dl !== 9 || bl !== l || (dl = 7), le(l);
              }, n.then(t, t);
              break l;
            case 3:
              dl = 7;
              break l;
            case 4:
              dl = 5;
              break l;
            case 7:
              Vr(n) ? (dl = 0, _t = null, Vs(t)) : (dl = 0, _t = null, lu(l, t, n, 7));
              break;
            case 5:
              var c = null;
              switch (I.tag) {
                case 26:
                  c = I.memoizedState;
                case 5:
                case 27:
                  var i = I;
                  if (c ? qd(c) : i.stateNode.complete) {
                    dl = 0, _t = null;
                    var o = i.sibling;
                    if (o !== null) I = o;
                    else {
                      var v = i.return;
                      v !== null ? (I = v, Sc(v)) : I = null;
                    }
                    break t;
                  }
              }
              dl = 0, _t = null, lu(l, t, n, 5);
              break;
            case 6:
              dl = 0, _t = null, lu(l, t, n, 6);
              break;
            case 8:
              Bf(), ql = 6;
              break l;
            default:
              throw Error(y(462));
          }
        }
        Jv();
        break;
      } catch (E) {
        js(l, E);
      }
    while (!0);
    return me = ua = null, R.H = a, R.A = u, ol = e, I !== null ? 0 : (bl = null, ll = 0, An(), ql);
  }
  function Jv() {
    for (; I !== null && !r0(); )
      xs(I);
  }
  function xs(l) {
    var t = us(l.alternate, l, ge);
    l.memoizedProps = l.pendingProps, t === null ? Sc(l) : I = t;
  }
  function Vs(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = km(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ll
        );
        break;
      case 11:
        t = km(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ll
        );
        break;
      case 5:
        xi(t);
        var a = t;
        a === Kl && (k ? (Rn(a), a.tag === 5 && a.stateNode != null && (Nl = a.stateNode)) : (Rn(a), k = !0));
      default:
        cs(e, t), t = I = Rr(t, ge), t = us(e, t, ge);
    }
    l.memoizedProps = l.pendingProps, t === null ? Sc(l) : I = t;
  }
  function lu(l, t, e, a) {
    me = ua = null, xi(t), Xa = null, Mu = 0;
    var u = t.return;
    try {
      if (qv(
        l,
        u,
        t,
        e,
        ll
      )) {
        ql = 1, In(
          l,
          Dt(e, l.current)
        ), I = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw I = u, n;
      ql = 1, In(
        l,
        Dt(e, l.current)
      ), I = null;
      return;
    }
    t.flags & 32768 ? (k || a === 1 ? l = !0 : Ja || (ll & 536870912) !== 0 ? l = !1 : (Ge = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ls(t, l)) : Sc(t);
  }
  function Sc(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Ls(
          t,
          Ge
        );
        return;
      }
      l = t.return;
      var e = jv(
        t.alternate,
        t,
        ge
      );
      if (e !== null) {
        I = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        I = t;
        return;
      }
      I = t = l;
    } while (t !== null);
    ql === 0 && (ql = 5);
  }
  function Ls(l, t) {
    do {
      var e = Xv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, I = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        I = l;
        return;
      }
      I = l = e;
    } while (l !== null);
    ql = 6, I = null;
  }
  function Ks(l, t, e, a, u, n, c, i, o, v, E, T) {
    l.cancelPendingCommit = null;
    do
      Tc();
    while (Cl !== 0);
    if ((ol & 6) !== 0) throw Error(y(327));
    if (t !== null) {
      if (t === l.current) throw Error(y(177));
      l === bl && (I = bl = null, ll = 0), ga = t, Qt = l, Pt = e, qf = u, qs = a, Fv(
        l,
        t,
        e,
        c,
        i,
        o,
        T
      );
    }
  }
  function Fv(l, t, e, a, u, n, c) {
    var i = t.lanes | t.childLanes;
    if (Hf = i, i |= hi, S0(
      l,
      e,
      i,
      a,
      u,
      n
    ), Wa = null, (e & 335544064) === e ? (ka = _v(l), a = 10262) : (ka = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, ly(on, function() {
      return Qf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), cc = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = R.T, R.T = null, u = L.p, L.p = 2, n = ol, ol |= 4;
      try {
        Qv(l, t, e);
      } finally {
        ol = n, L.p = u, R.T = a;
      }
    }
    Cl = 1, cc ? $a = Sy(
      c,
      l.containerInfo,
      ka,
      Gf,
      jf,
      Wv,
      Xf,
      Qf,
      $v
    ) : (Gf(), jf(), Xf());
  }
  function $v(l) {
    if (Cl !== 0) {
      var t = Qt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Wv() {
    Cl === 3 && (Cl = 0, ps(ga, Qt), Cl = 4);
  }
  function Gf() {
    if (Cl === 1) {
      Cl = 0;
      var l = Qt, t = ga, e = Pt, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = R.T, R.T = null;
        var u = L.p;
        L.p = 2;
        var n = ol;
        ol |= 4;
        try {
          xu = oc = !1, Os(t, l, e), e = If;
          var c = _r(l.containerInfo), i = e.focusedElem, o = e.selectionRange;
          if (c !== i && i && i.ownerDocument && Tr(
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
                var T = i.ownerDocument || document, s = T && T.defaultView || window;
                if (s.getSelection) {
                  var g = s.getSelection(), z = i.textContent.length, C = Math.min(o.start, z), $ = o.end === void 0 ? C : Math.min(o.end, z);
                  !g.extend && C > $ && (c = $, $ = C, C = c);
                  var d = Sr(
                    i,
                    C
                  ), r = Sr(
                    i,
                    $
                  );
                  if (d && r && (g.rangeCount !== 1 || g.anchorNode !== d.node || g.anchorOffset !== d.offset || g.focusNode !== r.node || g.focusOffset !== r.offset)) {
                    var h = T.createRange();
                    h.setStart(d.node, d.offset), g.removeAllRanges(), C > $ ? (g.addRange(h), g.extend(r.node, r.offset)) : (h.setEnd(r.node, r.offset), g.addRange(h));
                  }
                }
              }
            }
            for (T = [], g = i; g = g.parentNode; )
              g.nodeType === 1 && T.push({
                element: g,
                left: g.scrollLeft,
                top: g.scrollTop
              });
            for (typeof i.focus == "function" && i.focus(), i = 0; i < T.length; i++) {
              var S = T[i];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          fu = !!kf, If = kf = null;
        } finally {
          ol = n, L.p = u, R.T = a;
        }
      }
      l.current = t, Cl = 2;
    }
  }
  function jf() {
    if (Cl === 2) {
      Cl = 0;
      var l = Qt, t = ga, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = R.T, R.T = null;
        var a = L.p;
        L.p = 2;
        var u = ol;
        ol |= 4;
        try {
          bs(l, t.alternate, t);
        } finally {
          ol = u, L.p = a, R.T = e;
        }
      }
      Cl = 3;
    }
  }
  function Xf() {
    if (Cl === 4 || Cl === 3) {
      Cl = 0;
      var l = $a;
      $a = null, m0();
      var t = Qt, e = ga, a = Pt, u = qs, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? Cl = 5 : (Cl = 0, ga = Qt = null, ws(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Xe = null), Jc(a), e = e.stateNode, ht && typeof ht.onCommitFiberRoot == "function")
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
        e = R.T, n = L.p, L.p = 2, R.T = null;
        try {
          for (var c = t.onRecoverableError, i = 0; i < u.length; i++) {
            var o = u[i];
            c(o.value, {
              componentStack: o.stack
            });
          }
        } finally {
          R.T = e, L.p = n;
        }
      }
      if (u = Wa, c = ka, ka = null, u !== null && (Wa = null, c === null && (c = []), l !== null))
        for (o = 0; o < u.length; o++)
          e = (0, u[o])(
            c
          ), e !== void 0 && l.finished.finally(e);
      (Pt & 3) !== 0 && Tc(), le(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === gc ? wu++ : (wu = 0, gc = t) : (wu = 0, gc = null), Ju(0);
    }
  }
  function ws(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, pu(t)));
  }
  function Tc() {
    return $a !== null && ($a.skipTransition(), $a = null), Gf(), jf(), Xf(), Qf();
  }
  function Qf() {
    if (Cl !== 5) return !1;
    var l = Qt, t = Hf;
    Hf = 0;
    var e = Jc(Pt), a = R.T, u = L.p;
    try {
      L.p = 32 > e ? 32 : e, R.T = null, e = qf, qf = null;
      var n = Qt, c = Pt;
      if (Cl = 0, ga = Qt = null, Pt = 0, (ol & 6) !== 0) throw Error(y(331));
      var i = ol;
      if (ol |= 4, Us(n.current), Ds(
        n,
        n.current,
        c,
        e
      ), ol = i, Ju(0, !1), ht && typeof ht.onPostCommitFiberRoot == "function")
        try {
          ht.onPostCommitFiberRoot(mu, n);
        } catch {
        }
      return !0;
    } finally {
      L.p = u, R.T = a, ws(l, t);
    }
  }
  function Js(l, t, e) {
    t = Dt(e, t), t = ef(l.stateNode, t, 2), l = Ue(l, t, 2), l !== null && (du(l, 2), le(l));
  }
  function vl(l, t, e) {
    if (l.tag === 3)
      Js(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Js(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xe === null || !Xe.has(a))) {
            l = Dt(e, l), e = Vm(2), a = Ue(t, e, 2), a !== null && (Lm(
              e,
              a,
              t,
              l
            ), du(a, 2), le(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Zf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Vv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Uf = !0, u.add(e), l = kv.bind(null, l, t, e), t.then(l, l));
  }
  function kv(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, bl === l && (ll & e) === e && ((ql === 4 || ql === 3 && (ll & 62914560) === ll && 300 > yt() - vc) && (ol & 2) === 0 ? Pa(l, 0) : dc |= e, Fa === ll && (Fa = 0)), le(l);
  }
  function Fs(l, t) {
    t === 0 && (t = Ho()), l = ta(l, t), l !== null && (du(l, t), le(l));
  }
  function Iv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Fs(l, e);
  }
  function Pv(l, t) {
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
    a !== null && a.delete(t), Fs(l, e);
  }
  function ly(l, t) {
    return Vc(l, t);
  }
  var tu = null, eu = null, xf = !1, _c = !1, Vf = !1, Ze = 0;
  function le(l) {
    l !== eu && l.next === null && (eu === null ? tu = eu = l : eu = eu.next = l), _c = !0, xf || (xf = !0, ey());
  }
  function Ju(l, t) {
    if (!Vf && _c) {
      Vf = !0;
      do
        for (var e = !1, a = tu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var c = a.suspendedLanes, i = a.pingedLanes;
              n = (1 << 31 - gt(42 | l) + 1) - 1, n &= u & ~(c & ~i), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, Is(a, n));
          } else
            n = ll, n = dn(
              a,
              a === bl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || su(a, n) || (e = !0, Is(a, n));
          a = a.next;
        }
      while (e);
      Vf = !1;
    }
  }
  function ty() {
    $s();
  }
  function $s() {
    _c = xf = !1;
    var l = 0;
    Ze !== 0 && dy() && (l = Ze);
    for (var t = yt(), e = null, a = tu; a !== null; ) {
      var u = a.next, n = Ws(a, t);
      n === 0 ? (a.next = null, e === null ? tu = u : e.next = u, u === null && (eu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (_c = !0)), a = u;
    }
    Cl !== 0 && Cl !== 5 || Ju(l), Ze !== 0 && (Ze = 0);
  }
  function Ws(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var c = 31 - gt(n), i = 1 << c, o = u[c];
      o === -1 ? ((i & e) === 0 || (i & a) !== 0) && (u[c] = b0(i, t)) : o <= t && (l.expiredLanes |= i), n &= ~i;
    }
    if (t = bl, e = ll, e = dn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (dl === 2 || dl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Lc(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || su(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Lc(a), Jc(e)) {
        case 2:
        case 8:
          e = Mo;
          break;
        case 32:
          e = on;
          break;
        case 268435456:
          e = Uo;
          break;
        default:
          e = on;
      }
      return a = ks.bind(null, l), e = Vc(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Lc(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function ks(l, t) {
    if (Cl !== 0 && Cl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Tc() && l.callbackNode !== e)
      return null;
    var a = ll;
    return a = dn(
      l,
      l === bl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Ys(l, a, t), Ws(l, yt()), l.callbackNode != null && l.callbackNode === e ? ks.bind(null, l) : null);
  }
  function Is(l, t) {
    if (Tc()) return null;
    Ys(l, t, !0);
  }
  function ey() {
    yy(function() {
      (ol & 6) !== 0 ? Vc(
        Co,
        ty
      ) : $s();
    });
  }
  function Lf() {
    if (Ze === 0) {
      var l = ia;
      l === 0 && (l = rn, rn <<= 1, (rn & 261888) === 0 && (rn = 256)), Ze = l;
    }
    return Ze;
  }
  function Ps(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : En(l);
  }
  function ay(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = Ps(
        (u[ot] || null).action
      ), c = a.submitter;
      c && (t = (t = c[ot] || null) ? Ps(t.formAction) : c.getAttribute("formAction"), t !== null && (n = t, c = null));
      var i = new _n(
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
                if (Ze !== 0) {
                  var o = new FormData(u, c);
                  ki(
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
                typeof n == "function" && (i.preventDefault(), o = new FormData(u, c), ki(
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
  for (var Kf = 0; Kf < yi.length; Kf++) {
    var wf = yi[Kf], uy = wf.toLowerCase(), ny = wf[0].toUpperCase() + wf.slice(1);
    Yt(
      uy,
      "on" + ny
    );
  }
  Yt(Or, "onAnimationEnd"), Yt(Ar, "onAnimationIteration"), Yt(pr, "onAnimationStart"), Yt("dblclick", "onDoubleClick"), Yt("focusin", "onFocus"), Yt("focusout", "onBlur"), Yt(vv, "onTransitionRun"), Yt(yv, "onTransitionStart"), Yt(hv, "onTransitionCancel"), Yt(Dr, "onTransitionEnd"), za("onMouseEnter", ["mouseout", "mouseover"]), za("onMouseLeave", ["mouseout", "mouseover"]), za("onPointerEnter", ["pointerout", "pointerover"]), za("onPointerLeave", ["pointerout", "pointerover"]), Ie(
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
  var Fu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), cy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fu)
  );
  function ld(l, t) {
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
  function P(l, t) {
    var e = t[Xo];
    e === void 0 && (e = t[Xo] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (td(t, l, 2, !1), e.add(a));
  }
  function Jf(l, t, e) {
    var a = 0;
    t && (a |= 4), td(
      e,
      l,
      a,
      t
    );
  }
  var Nc = "_reactListening" + Math.random().toString(36).slice(2);
  function Ff(l) {
    if (!l[Nc]) {
      l[Nc] = !0, xo.forEach(function(e) {
        e !== "selectionchange" && (cy.has(e) || Jf(e, !1, l), Jf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[Nc] || (t[Nc] = !0, Jf("selectionchange", !1, t));
    }
  }
  function td(l, t, e, a) {
    switch (Ld(t)) {
      case 2:
        var u = Iy;
        break;
      case 8:
        u = Py;
        break;
      default:
        u = yo;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !ti || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function $f(l, t, e, a, u) {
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
    tr(function() {
      var v = n, E = Pc(e), T = [];
      l: {
        var s = Cr.get(l);
        if (s !== void 0) {
          var g = _n, z = l;
          switch (l) {
            case "keypress":
              if (Sn(e) === 0) break l;
            case "keydown":
            case "keyup":
              g = L0;
              break;
            case "focusin":
              z = "focus", g = ni;
              break;
            case "focusout":
              z = "blur", g = ni;
              break;
            case "beforeblur":
            case "afterblur":
              g = ni;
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
              g = ur;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              g = R0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              g = $0;
              break;
            case Or:
            case Ar:
            case pr:
              g = B0;
              break;
            case Dr:
              g = k0;
              break;
            case "scroll":
            case "scrollend":
              g = M0;
              break;
            case "wheel":
              g = P0;
              break;
            case "copy":
            case "cut":
            case "paste":
              g = G0;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              g = cr;
              break;
            case "submit":
              g = J0;
              break;
            case "toggle":
            case "beforetoggle":
              g = tv;
          }
          var C = (t & 4) !== 0, $ = !C && (l === "scroll" || l === "scrollend"), d = C ? s !== null ? s + "Capture" : null : s;
          C = [];
          for (var r = v, h; r !== null; ) {
            var S = r;
            if (h = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || h === null || d === null || (S = hu(r, d), S != null && C.push(
              $u(r, S, h)
            )), $) break;
            r = r.return;
          }
          0 < C.length && (s = new g(
            s,
            z,
            null,
            e,
            E
          ), T.push({ event: s, listeners: C }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (g = l === "mouseover" || l === "pointerover", s = l === "mouseout" || l === "pointerout", g && e !== Ic && (z = e.relatedTarget || e.fromElement) && (ke(z) || z[Ta]))
            break l;
          (s || g) && (z = E.window === E ? E : (g = E.ownerDocument) ? g.defaultView || g.parentWindow : window, s ? (g = e.relatedTarget || e.toElement, s = v, g = g ? ke(g) : null, g !== null && ($ = p(g), C = g.tag, g !== $ || C !== 5 && C !== 27 && C !== 6) && (g = null)) : (s = null, g = v), s !== g && (C = ur, S = "onMouseLeave", d = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (C = cr, S = "onPointerLeave", d = "onPointerEnter", r = "pointer"), $ = s == null ? z : yu(s), h = g == null ? z : yu(g), z = new C(
            S,
            r + "leave",
            s,
            e,
            E
          ), z.target = $, z.relatedTarget = h, S = null, ke(E) === v && (C = new C(
            d,
            r + "enter",
            g,
            e,
            E
          ), C.target = h, C.relatedTarget = $, S = C), $ = S, C = s && g ? D(
            s,
            g,
            iy
          ) : null, s !== null && ed(
            T,
            z,
            s,
            C,
            !1
          ), g !== null && $ !== null && ed(
            T,
            $,
            g,
            C,
            !0
          )));
        }
        l: {
          if (s = v ? yu(v) : window, g = s.nodeName && s.nodeName.toLowerCase(), g === "select" || g === "input" && s.type === "file")
            var A = vr;
          else if (sr(s))
            if (yr)
              A = mv;
            else {
              A = ov;
              var tl = fv;
            }
          else
            g = s.nodeName, !g || g.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? v && kc(v.elementType) && (A = vr) : A = rv;
          if (A && (A = A(l, v))) {
            dr(
              T,
              A,
              e,
              E
            );
            break l;
          }
          tl && tl(l, s, v);
        }
        switch (tl = v ? yu(v) : window, l) {
          case "focusin":
            (sr(tl) || tl.contentEditable === "true") && (Ma = tl, si = v, zu = null);
            break;
          case "focusout":
            zu = si = Ma = null;
            break;
          case "mousedown":
            di = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            di = !1, Nr(T, e, E);
            break;
          case "selectionchange":
            if (dv) break;
          case "keydown":
          case "keyup":
            Nr(T, e, E);
        }
        var G;
        if (ii)
          l: {
            switch (l) {
              case "compositionstart":
                var Q = "onCompositionStart";
                break l;
              case "compositionend":
                Q = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Q = "onCompositionUpdate";
                break l;
            }
            Q = void 0;
          }
        else
          Ca ? rr(l, e) && (Q = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (Q = "onCompositionStart");
        Q && (ir && e.locale !== "ko" && (Ca || Q !== "onCompositionStart" ? Q === "onCompositionEnd" && Ca && (G = er()) : (_e = E, ei = "value" in _e ? _e.value : _e.textContent, Ca = !0)), tl = zc(v, Q), 0 < tl.length && (Q = new nr(
          Q,
          l,
          null,
          e,
          E
        ), T.push({ event: Q, listeners: tl }), G ? Q.data = G : (G = mr(e), G !== null && (Q.data = G)))), (G = av ? uv(l, e) : nv(l, e)) && (Q = zc(v, "onBeforeInput"), 0 < Q.length && (tl = new nr(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), T.push({
          event: tl,
          listeners: Q
        }), tl.data = G)), ay(
          T,
          l,
          v,
          e,
          E
        );
      }
      ld(T, t);
    });
  }
  function $u(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function zc(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = hu(l, e), u != null && a.unshift(
        $u(l, u, n)
      ), u = hu(l, t), u != null && a.push(
        $u(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function iy(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function ed(l, t, e, a, u) {
    for (var n = t._reactName, c = []; e !== null && e !== a; ) {
      var i = e, o = i.alternate, v = i.stateNode;
      if (i = i.tag, o !== null && o === a) break;
      i !== 5 && i !== 26 && i !== 27 || v === null || (o = v, u ? (v = hu(e, n), v != null && c.unshift(
        $u(e, v, o)
      )) : u || (v = hu(e, n), v != null && c.push(
        $u(e, v, o)
      ))), e = e.return;
    }
    c.length !== 0 && l.push({ event: t, listeners: c });
  }
  var fy = /\r\n?/g, oy = /\u0000|\uFFFD/g;
  function ad(l) {
    return (typeof l == "string" ? l : "" + l).replace(fy, `
`).replace(oy, "");
  }
  function ud(l, t) {
    return t = ad(t), ad(l) === t;
  }
  function yl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Aa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Aa(l, "" + a);
        else return;
        break;
      case "className":
        gn(l, "class", a);
        break;
      case "tabIndex":
        gn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gn(l, e, a);
        break;
      case "style":
        Po(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          gn(l, "data", a);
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
        a = En(a), l.setAttribute(e, a);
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
          typeof n == "function" && (e === "formAction" ? (t !== "input" && yl(l, t, "name", u.name, u, null), yl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), yl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), yl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (yl(l, t, "encType", u.encType, u, null), yl(l, t, "method", u.method, u, null), yl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = En(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Lt);
        return;
      case "onScroll":
        a != null && P("scroll", l);
        return;
      case "onScrollEnd":
        a != null && P("scrollend", l);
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
        e = En(a), l.setAttributeNS(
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
        P("beforetoggle", l), P("toggle", l), hn(l, "popover", a);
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
        hn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = D0.get(e) || e, hn(l, e, a);
        else return;
    }
    il = !0;
  }
  function Wf(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        Po(l, a, n);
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
        if (typeof a == "string") Aa(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Aa(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && P("scroll", l);
        return;
      case "onScrollEnd":
        a != null && P("scrollend", l);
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
        if (!Vo.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[ot] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            il = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : hn(l, e, a);
          }
        return;
    }
    il = !0;
  }
  function lt(l, t, e) {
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
        P("error", l), P("load", l);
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
                  yl(l, t, n, c, e, null);
              }
          }
        u && yl(l, t, "srcSet", e.srcSet, e, null), a && yl(l, t, "src", e.src, e, null);
        return;
      case "input":
        P("invalid", l);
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
                  yl(l, t, a, E, e, null);
              }
          }
        $o(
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
        P("invalid", l), a = c = n = null;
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
                yl(l, t, u, i, e, null);
            }
        t = n, e = c, l.multiple = !!a, t != null ? Oa(l, !!a, t, !1) : e != null && Oa(l, !!a, e, !0);
        return;
      case "textarea":
        P("invalid", l), n = u = a = null;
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
                yl(l, t, c, i, e, null);
            }
        ko(l, a, u, n);
        return;
      case "option":
        for (o in e)
          e.hasOwnProperty(o) && (a = e[o], a != null) && (o === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : yl(l, t, o, a, e, null));
        return;
      case "dialog":
        P("beforetoggle", l), P("toggle", l), P("cancel", l), P("close", l);
        break;
      case "iframe":
      case "object":
        P("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Fu.length; a++)
          P(Fu[a], l);
        break;
      case "image":
        P("error", l), P("load", l);
        break;
      case "details":
        P("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        P("error", l), P("load", l);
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
                yl(l, t, v, a, e, null);
            }
        return;
      default:
        if (kc(t)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && Wf(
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
      e.hasOwnProperty(i) && (a = e[i], a != null && yl(l, t, i, a, e, null));
  }
  var ry = {};
  function my(l, t, e, a) {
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
          var T = e[g];
          if (e.hasOwnProperty(g) && T != null)
            switch (g) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = T;
              default:
                a.hasOwnProperty(g) || yl(l, t, g, null, a, T);
            }
        }
        for (var s in a) {
          var g = a[s];
          if (T = e[s], a.hasOwnProperty(s) && (g != null || T != null))
            switch (s) {
              case "type":
                g !== T && (il = !0), n = g;
                break;
              case "name":
                g !== T && (il = !0), u = g;
                break;
              case "checked":
                g !== T && (il = !0), v = g;
                break;
              case "defaultChecked":
                g !== T && (il = !0), E = g;
                break;
              case "value":
                g !== T && (il = !0), c = g;
                break;
              case "defaultValue":
                g !== T && (il = !0), i = g;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(y(137, t));
                break;
              default:
                g !== T && yl(
                  l,
                  t,
                  s,
                  g,
                  a,
                  T
                );
            }
        }
        $c(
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
        g = c = i = s = null;
        for (n in e)
          if (o = e[n], e.hasOwnProperty(n) && o != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                g = o;
              default:
                a.hasOwnProperty(n) || yl(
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
                n !== o && (il = !0), s = n;
                break;
              case "defaultValue":
                n !== o && (il = !0), i = n;
                break;
              case "multiple":
                n !== o && (il = !0), c = n;
              default:
                n !== o && yl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  o
                );
            }
        t = i, e = c, a = g, s != null ? Oa(l, !!e, s, !1) : !!a != !!e && (t != null ? Oa(l, !!e, t, !0) : Oa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        g = s = null;
        for (i in e)
          if (u = e[i], e.hasOwnProperty(i) && u != null && !a.hasOwnProperty(i))
            switch (i) {
              case "value":
                break;
              case "children":
                break;
              default:
                yl(l, t, i, null, a, u);
            }
        for (c in a)
          if (u = a[c], n = e[c], a.hasOwnProperty(c) && (u != null || n != null))
            switch (c) {
              case "value":
                u !== n && (il = !0), s = u;
                break;
              case "defaultValue":
                u !== n && (il = !0), g = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(y(91));
                break;
              default:
                u !== n && yl(l, t, c, u, a, n);
            }
        Wo(l, s, g);
        return;
      case "option":
        for (var z in e)
          s = e[z], e.hasOwnProperty(z) && s != null && !a.hasOwnProperty(z) && (z === "selected" ? l.selected = !1 : yl(
            l,
            t,
            z,
            null,
            a,
            s
          ));
        for (o in a)
          s = a[o], g = e[o], a.hasOwnProperty(o) && s !== g && (s != null || g != null) && (o === "selected" ? (s !== g && (il = !0), l.selected = s && typeof s != "function" && typeof s != "symbol") : yl(
            l,
            t,
            o,
            s,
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
        for (var C in e)
          s = e[C], e.hasOwnProperty(C) && s != null && !a.hasOwnProperty(C) && yl(l, t, C, null, a, s);
        for (v in a)
          if (s = a[v], g = e[v], a.hasOwnProperty(v) && s !== g && (s != null || g != null))
            switch (v) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null)
                  throw Error(y(137, t));
                break;
              default:
                yl(
                  l,
                  t,
                  v,
                  s,
                  a,
                  g
                );
            }
        return;
      default:
        if (kc(t)) {
          for (var $ in e)
            s = e[$], e.hasOwnProperty($) && s !== void 0 && !a.hasOwnProperty($) && Wf(
              l,
              t,
              $,
              void 0,
              a,
              s
            );
          for (E in a)
            s = a[E], g = e[E], !a.hasOwnProperty(E) || s === g || s === void 0 && g === void 0 || Wf(
              l,
              t,
              E,
              s,
              a,
              g
            );
          return;
        }
    }
    for (var d in e)
      s = e[d], e.hasOwnProperty(d) && s != null && !a.hasOwnProperty(d) && yl(l, t, d, null, a, s);
    for (T in a)
      s = a[T], g = e[T], !a.hasOwnProperty(T) || s === g || s == null && g == null || yl(l, t, T, s, a, g);
  }
  function nd(l) {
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
  function sy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, c = u.initiatorType, i = u.duration;
        if (n && i && nd(c)) {
          for (c = 0, i = u.responseEnd, a += 1; a < e.length; a++) {
            var o = e[a], v = o.startTime;
            if (v > i) break;
            var E = o.transferSize, T = o.initiatorType;
            E && nd(T) && (o = o.responseEnd, c += E * (o < i ? 1 : (i - v) / (o - v)));
          }
          if (--a, t += 8 * (n + c) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var kf = null, If = null;
  function Wu(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function cd(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function id(l, t) {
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
  function fd(l, t, e, a) {
    return e = Wu(
      e
    ).createElement(l), e[$l] = a, e[ot] = t, lt(e, l, t), Ll(e), e;
  }
  function Pf(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var lo = null;
  function dy() {
    var l = window.event;
    return l && l.type === "popstate" ? l === lo ? !1 : (lo = l, !0) : (lo = null, !1);
  }
  var to = typeof setTimeout == "function" ? setTimeout : void 0, vy = typeof clearTimeout == "function" ? clearTimeout : void 0, od = typeof Promise == "function" ? Promise : void 0, rd = typeof requestAnimationFrame == "function" ? requestAnimationFrame : to, yy = typeof queueMicrotask == "function" ? queueMicrotask : typeof od < "u" ? function(l) {
    return od.resolve(null).then(l).catch(hy);
  } : to;
  function hy(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function xe(l) {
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
          oo(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, oo(e);
          for (var n = e.firstChild; n; ) {
            var c = n.nextSibling, i = n.nodeName;
            n[vu] || i === "SCRIPT" || i === "STYLE" || i === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = c;
          }
        } else
          e === "body" && oo(l.ownerDocument.body);
      e = u;
    } while (e);
    ou(t);
  }
  function sd(l, t) {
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
  function dd(l, t, e) {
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
  function vd(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function gy(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function eo(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return gy(t, e, l);
  }
  function Ey(l) {
    return l.documentElement.clientHeight;
  }
  function by(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function Sy(l, t, e, a, u, n, c, i, o) {
    var v = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var E = v.startViewTransition({
        update: function() {
          var s = v.defaultView, g = s.navigation && s.navigation.transition, z = v.fonts.status;
          a();
          var C = [];
          if (z === "loaded" && (Ey(v), v.fonts.status === "loading" && C.push(v.fonts.ready)), z = C.length, l !== null)
            for (var $ = l.suspenseyImages, d = 0, r = 0; r < $.length; r++) {
              var h = $[r];
              if (!h.complete) {
                var S = h.getBoundingClientRect();
                if (0 < S.bottom && 0 < S.right && S.top < s.innerHeight && S.left < s.innerWidth) {
                  if (d += Bd(h), d > pc) {
                    C.length = z;
                    break;
                  }
                  h = new Promise(
                    by.bind(h)
                  ), C.push(h);
                }
              }
            }
          if (0 < C.length)
            return s = Promise.race([
              Promise.all(C),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(u, u), (g ? Promise.allSettled([g.finished, s]) : s).then(n, n);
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
      var T = [];
      return E.ready.then(
        function() {
          for (var s = v.documentElement.getAnimations({
            subtree: !0
          }), g = 0; g < s.length; g++) {
            var z = s[g], C = z.effect, $ = C.pseudoElement;
            if ($ != null && $.startsWith("::view-transition")) {
              T.push(z), z = C.getKeyframes();
              for (var d = $ = void 0, r = !0, h = 0; h < z.length; h++) {
                var S = z[h], A = S.width;
                if ($ === void 0) $ = A;
                else if ($ !== A) {
                  r = !1;
                  break;
                }
                if (A = S.height, d === void 0) d = A;
                else if (d !== A) {
                  r = !1;
                  break;
                }
                delete S.width, delete S.height, S.transform === "none" && delete S.transform;
              }
              r && $ !== void 0 && d !== void 0 && (C.setKeyframes(z), r = getComputedStyle(
                C.target,
                C.pseudoElement
              ), r.width !== $ || r.height !== d) && (r = z[0], r.width = $, r.height = d, r = z[z.length - 1], r.width = $, r.height = d, C.setKeyframes(z));
            }
          }
          c();
        },
        function(s) {
          v.__reactViewTransition === E && (v.__reactViewTransition = null);
          try {
            typeof s == "object" && s !== null && s.name === "InvalidStateError" && (s.message === "View transition was skipped because document visibility state is hidden." || s.message === "Skipping view transition because document visibility state has become hidden." || s.message === "Skipping view transition because viewport size changed." || s.message === "Transition was aborted because of invalid state") && (s = null), s !== null && o(s);
          } finally {
            a(), u(), c();
          }
        }
      ), E.finished.finally(function() {
        for (var s = 0; s < T.length; s++)
          T[s].cancel();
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
  function yd(l) {
    return {
      name: l,
      group: new Ea("group", l),
      imagePair: new Ea("image-pair", l),
      old: new Ea("old", l),
      new: new Ea("new", l)
    };
  }
  function Ot(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  Ot.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (gd(n, l, t, e) === -1) {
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
          Ty,
          l,
          i,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function Ty(l, t, e, a) {
    return al(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  Ot.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = gd(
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
        _y,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function _y(l, t, e, a) {
    return al(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function au(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function hd(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function gd(l, t, e, a) {
    if (l.length === 0) return -1;
    a = hd(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && hd(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Ot.prototype.dispatchEvent = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = al(t);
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
  }, Ot.prototype.focus = function(l) {
    b(
      this._fragmentFiber.child,
      !0,
      Ed,
      l,
      void 0,
      void 0
    );
  };
  function Ed(l, t) {
    return l.tag === 6 ? !1 : (l = al(l), qy(l, t));
  }
  Ot.prototype.focusLast = function(l) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      ao,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !Ed(t[e], l); e--) ;
  };
  function ao(l, t) {
    return t.push(l), !1;
  }
  Ot.prototype.blur = function() {
    var l = B(
      this._fragmentFiber
    );
    l !== null && (l = al(l), l = Wu(l).activeElement, l !== null && b(
      this._fragmentFiber.child,
      !1,
      Ny,
      l,
      void 0,
      void 0
    ));
  };
  function Ny(l, t) {
    return l.tag === 6 ? !1 : (l = al(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  Ot.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), b(
      this._fragmentFiber.child,
      !1,
      zy,
      l,
      void 0,
      void 0
    );
  };
  function zy(l, t) {
    return l.tag === 6 || (l = al(l), t.observe(l)), !1;
  }
  Ot.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), b(
        this._fragmentFiber.child,
        !1,
        Oy,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Zt.length; e++) {
        var a = Zt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Zt[t++] = a;
      }
      Zt.length = t;
    }
  };
  function Oy(l, t) {
    return l.tag === 6 || (l = al(l), t.unobserve(l)), !1;
  }
  var Zt = [], uo = !1;
  function Ay(l, t, e) {
    Zt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), uo || (uo = !0, By(function() {
      uo = !1;
      var a = Zt;
      Zt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Ot.prototype.getClientRects = function() {
    var l = [];
    return b(
      this._fragmentFiber.child,
      !1,
      py,
      l,
      void 0,
      void 0
    ), l;
  };
  function py(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = al(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  Ot.prototype.getRootNode = function(l) {
    var t = B(
      this._fragmentFiber
    );
    return t === null ? this : al(t).getRootNode(l);
  }, Ot.prototype.compareDocumentPosition = function(l) {
    var t = B(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      ao,
      e,
      void 0,
      void 0
    );
    var a = al(t);
    if (e.length === 0) {
      if (e = a, w(this._fragmentFiber)) {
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
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = Ol(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = al(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = al(e[0]), u = al(e[e.length - 1]);
    var n = w(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = t.compareDocumentPosition(l), i = u.compareDocumentPosition(l), o = c & Node.DOCUMENT_POSITION_CONTAINED_BY || i & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return i = a && n && c & Node.DOCUMENT_POSITION_FOLLOWING && i & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || o || i ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Dy(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Dy(l, t, e, a, u) {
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
        for (n = t, t = B(t); n !== null; ) {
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
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = D(
      e,
      n,
      et
    ), t === null ? t = !1 : (b(
      t,
      !0,
      Yl,
      n,
      e
    ), n = Ul, Ul = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = D(
      a,
      n,
      et
    ), t === null ? t = !1 : (b(
      t,
      !0,
      Gl,
      n,
      a
    ), n = Ul, q = Ul = null, t = n !== null)), t) : !1;
  }
  function bd(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  Ot.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(y(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      ao,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = Ol(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || B(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = al(a), bd(l, e);
        return;
      }
      if (a = al(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = al(u), bd(u, e)) : al(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function Cy(l, t) {
    return l = al(l), Sd(l, t), !1;
  }
  function Sd(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Td(l, t) {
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
      for (var c = 0, i = 0; i < Zt.length; i++) {
        var o = Zt[i];
        (o.fragmentInstance !== t || o.observer !== n || o.instance !== l) && (Zt[c++] = o);
      }
      Zt.length = c, n.observe(l);
    }), Sd(l, t));
  }
  function My(l, t) {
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
      typeof n.rootMargin == "string" ? Ay(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function no(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          no(e), yn(e);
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
  function Uy(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[vu])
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
  function Ry(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function _d(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ht(l.nextSibling), l === null)) return null;
    return l;
  }
  function co(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function io(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function Hy(l, t) {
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
  var fo = null;
  function Nd(l) {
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
  function zd(l) {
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
  function qy(l, t) {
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
  function By(l) {
    rd(function() {
      rd(function(t) {
        return l(t);
      });
    });
  }
  function Od(l, t, e) {
    switch (t = Wu(e), l) {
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
      e.hasOwnProperty(a) && u != null && yl(l, t, a, null, ry, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Lt && (l.onclick = null), yn(l);
  }
  function oo(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    yn(l);
  }
  var qt = /* @__PURE__ */ new Map(), pd = /* @__PURE__ */ new Set();
  function ku(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var Ee = L.d;
  L.d = {
    f: Yy,
    r: Gy,
    D: jy,
    C: Xy,
    L: Qy,
    m: Zy,
    X: Vy,
    S: xy,
    M: Ly
  };
  function Yy() {
    var l = Ee.f(), t = Ec();
    return l || t;
  }
  function Gy(l) {
    var t = _a(l);
    t !== null && t.tag === 5 && t.type === "form" ? Cm(t) : Ee.r(l);
  }
  var uu = typeof document > "u" ? null : document;
  function Dd(l, t, e) {
    var a = uu;
    if (a && typeof t == "string" && t) {
      var u = At(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), pd.has(u) || (pd.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), lt(t, "link", l), Ll(t), a.head.appendChild(t)));
    }
  }
  function jy(l) {
    Ee.D(l), Dd("dns-prefetch", l, null);
  }
  function Xy(l, t) {
    Ee.C(l, t), Dd("preconnect", l, t);
  }
  function Qy(l, t, e) {
    Ee.L(l, t, e);
    var a = uu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + At(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + At(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + At(
        e.imageSizes
      ) + '"]')) : u += '[href="' + At(l) + '"]';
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
      ), qt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Iu(n)) || t === "script" && a.querySelector(Pu(n))))) {
        var c = a.createElement("link");
        lt(c, "link", l), t === "style" && (c[vn] = !0, c.onload = c.onerror = function() {
          Zo(c);
        }), Ll(c), a.head.appendChild(c);
      }
    }
  }
  function Zy(l, t) {
    Ee.m(l, t);
    var e = uu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + At(a) + '"][href="' + At(l) + '"]', n = u;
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
            if (e.querySelector(Pu(n)))
              return;
        }
        a = e.createElement("link"), lt(a, "link", l), Ll(a), e.head.appendChild(a);
      }
    }
  }
  function xy(l, t, e) {
    Ee.S(l, t, e);
    var a = uu;
    if (a && l) {
      var u = Na(a).hoistableStyles, n = nu(l);
      t = t || "default";
      var c = u.get(n);
      if (!c) {
        var i = { loading: 0, preload: null };
        if (c = a.querySelector(
          Iu(n)
        ))
          i.loading = 5;
        else {
          l = Y(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = qt.get(n)) && ro(l, e);
          var o = c = a.createElement("link");
          Ll(o), lt(o, "link", l), o._p = new Promise(function(v, E) {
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
  function Vy(l, t) {
    Ee.X(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = cu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = Y({ src: l, async: !0 }, t), (t = qt.get(u)) && mo(l, t), n = e.createElement("script"), Ll(n), lt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Ly(l, t) {
    Ee.M(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = cu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = Y({ src: l, async: !0, type: "module" }, t), (t = qt.get(u)) && mo(l, t), n = e.createElement("script"), Ll(n), lt(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Cd(l, t, e, a) {
    var u = (u = be.current) ? ku(u) : null;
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
            Iu(l)
          )) ? n._p || (c.instance = n, c.state.loading = 5) : (n = qt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, qt.set(l, n)), Ky(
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
    return 'href="' + At(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Md(l) {
    return Y({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Ky(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[vn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[vn] = !0, t.onload = t.onerror = Zo.bind(null, t), lt(t, "link", e), Ll(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function cu(l) {
    return '[src="' + At(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function Ud(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + At(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Ll(a), a;
          var u = Y({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Ll(a), lt(a, "style", u), Oc(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = nu(e.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Ll(n), n;
          a = Md(e), (u = qt.get(u)) && ro(a, u), n = (l.ownerDocument || l).createElement("link"), Ll(n);
          var c = n;
          return c._p = new Promise(function(i, o) {
            c.onload = i, c.onerror = o;
          }), lt(n, "link", a), t.state.loading |= 4, Oc(n, e.precedence, l), t.instance = n;
        case "script":
          return n = cu(e.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Ll(u), u) : (a = e, (u = qt.get(n)) && (a = Y({}, e), mo(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Ll(u), lt(u, "link", a), l.head.appendChild(u), t.instance = u);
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
  function ro(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function mo(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Ac = null;
  function Rd(l, t, e) {
    if (Ac === null) {
      var a = /* @__PURE__ */ new Map(), u = Ac = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Ac, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[vu] || n[$l] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = n.getAttribute(t) || "";
        c = l + c;
        var i = a.get(c);
        i ? i.push(n) : a.set(c, [n]);
      }
    }
    return a;
  }
  function so(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function wy(l, t, e) {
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
  function Hd(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function qd(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Bd(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Yd(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Bd(t), l.suspenseyImages.push(t)), l = $y.bind(l), t.decode().then(l, l));
  }
  function Jy(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = nu(a.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Ll(n);
          return;
        }
        n = t.ownerDocument || t, a = Md(a), (u = qt.get(u)) && ro(a, u), n = n.createElement("link"), Ll(n);
        var c = n;
        c._p = new Promise(function(i, o) {
          c.onload = i, c.onerror = o;
        }), lt(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var pc = 0;
  function Fy(l, t) {
    return l.stylesheets && l.count === 0 && Cc(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Cc(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && pc === 0 && (pc = 62500 * sy());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Cc(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > pc ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Gd(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Cc(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Gd(this);
  }
  function $y() {
    this.imgCount--, Gd(this);
  }
  var Dc = null;
  function Cc(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Dc = /* @__PURE__ */ new Map(), t.forEach(Wy, l), Dc = null, ln.call(l));
  }
  function Wy(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Dc.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Dc.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var c = u[n];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), a = c);
        }
        a && e.set(null, a);
      }
      u = t.instance, c = u.getAttribute("data-precedence"), n = e.get(c) || a, n === a && e.set(null, u), e.set(c, u), this.count++, a = ln.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var iu = {
    $$typeof: Vl,
    Provider: null,
    Consumer: null,
    _currentValue: ae,
    _currentValue2: ae,
    _threadCount: 0
  };
  function ky(l, t, e, a, u, n, c, i, o) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Kc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Kc(0), this.hiddenUpdates = Kc(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function jd(l, t, e, a, u, n, c, i, o, v, E, T) {
    return l = new ky(
      l,
      t,
      e,
      c,
      o,
      v,
      E,
      T,
      i
    ), t = 1, n === !0 && (t |= 24), n = rt(3, null, null, t), l.current = n, n.stateNode = l, t = Ai(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Mi(n), l;
  }
  function Xd(l) {
    return l ? (l = Ha, l) : Ha;
  }
  function Qd(l, t, e, a, u, n) {
    u = Xd(u), a.context === null ? a.context = u : a.pendingContext = u, a = Me(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = Ue(l, a, t), e !== null && (vt(e, l, t), Uu(e, l, t));
  }
  function Zd(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function vo(l, t) {
    Zd(l, t), (l = l.alternate) && Zd(l, t);
  }
  function xd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && vt(t, l, 67108864), vo(l, 67108864);
    }
  }
  function Vd(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = zt();
      t = wc(t);
      var e = ta(l, t);
      e !== null && vt(e, l, t), vo(l, t);
    }
  }
  var fu = !0;
  function Iy(l, t, e, a) {
    var u = R.T;
    R.T = null;
    var n = L.p;
    try {
      L.p = 2, yo(l, t, e, a);
    } finally {
      L.p = n, R.T = u;
    }
  }
  function Py(l, t, e, a) {
    var u = R.T;
    R.T = null;
    var n = L.p;
    try {
      L.p = 8, yo(l, t, e, a);
    } finally {
      L.p = n, R.T = u;
    }
  }
  function yo(l, t, e, a) {
    if (fu) {
      var u = ho(a);
      if (u === null)
        $f(
          l,
          t,
          a,
          Mc,
          e
        ), Kd(l, a);
      else if (th(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Kd(l, a), t & 4 && -1 < lh.indexOf(l)) {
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
                    le(n), (ol & 6) === 0 && (yc = yt() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                i = ta(n, 2), i !== null && vt(i, n, 2), Ec(), vo(n, 2);
            }
          if (n = ho(a), n === null && $f(
            l,
            t,
            a,
            Mc,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        $f(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function ho(l) {
    return l = Pc(l), go(l);
  }
  var Mc = null;
  function go(l) {
    if (Mc = null, l = ke(l), l !== null) {
      var t = p(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = el(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = gl(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Mc = l, null;
  }
  function Ld(l) {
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
        switch (s0()) {
          case Co:
            return 2;
          case Mo:
            return 8;
          case on:
          case d0:
            return 32;
          case Uo:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Eo = !1, Ve = null, Le = null, Ke = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), we = [], lh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Kd(l, t) {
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
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        en.delete(t.pointerId);
    }
  }
  function an(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = _a(t), t !== null && xd(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function th(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ve = an(
          Ve,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Le = an(
          Le,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Ke = an(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, en.set(
          n,
          an(
            en.get(n) || null,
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
  function wd(l) {
    var t = ke(l.target);
    if (t !== null) {
      var e = p(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = el(e), t !== null) {
            l.blockedOn = t, jo(l.priority, function() {
              Vd(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = gl(e), t !== null) {
            l.blockedOn = t, jo(l.priority, function() {
              Vd(e);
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
  function Uc(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = ho(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        Ic = a, e.target.dispatchEvent(a), Ic = null;
      } else
        return t = _a(e), t !== null && xd(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function Jd(l, t, e) {
    Uc(l) && e.delete(t);
  }
  function eh() {
    Eo = !1, Ve !== null && Uc(Ve) && (Ve = null), Le !== null && Uc(Le) && (Le = null), Ke !== null && Uc(Ke) && (Ke = null), tn.forEach(Jd), en.forEach(Jd);
  }
  function Rc(l, t) {
    l.blockedOn === t && (l.blockedOn = null, Eo || (Eo = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      eh
    )));
  }
  var Hc = null;
  function Fd(l) {
    Hc !== l && (Hc = l, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      function() {
        Hc === l && (Hc = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (go(a || e) === null)
              continue;
            break;
          }
          var n = _a(e);
          n !== null && (l.splice(t, 3), t -= 3, ki(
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
      return Rc(o, l);
    }
    Ve !== null && Rc(Ve, l), Le !== null && Rc(Le, l), Ke !== null && Rc(Ke, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var a = we[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      wd(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], c = u[ot] || null;
        if (typeof n == "function")
          c || Fd(e);
        else if (c) {
          var i = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, c = n[ot] || null)
              i = c.formAction;
            else if (go(u) !== null) continue;
          } else i = c.action;
          typeof i == "function" ? e[a + 1] = i : (e.splice(a, 3), a -= 3), Fd(e);
        }
      }
  }
  function $d() {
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
  function bo(l) {
    this._internalRoot = l;
  }
  qc.prototype.render = bo.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(y(409));
    var e = t.current, a = zt();
    Qd(e, a, l, t, null, null);
  }, qc.prototype.unmount = bo.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Qd(l.current, 2, null, l, null, null), Ec(), t[Ta] = null;
    }
  };
  function qc(l) {
    this._internalRoot = l;
  }
  qc.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = Go();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && wd(l);
    }
  };
  var Wd = U.version;
  if (Wd !== "19.3.0")
    throw Error(
      y(
        527,
        Wd,
        "19.3.0"
      )
    );
  L.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(y(188)) : (l = Object.keys(l).join(","), Error(y(268, l)));
    return l = W(t), l = l !== null ? H(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var ah = {
    bundleType: 0,
    version: "19.3.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.3.0"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bc.isDisabled && Bc.supportsFiber)
      try {
        mu = Bc.inject(
          ah
        ), ht = Bc;
      } catch {
      }
  }
  return un.createRoot = function(l, t) {
    if (!V(l)) throw Error(y(299));
    var e = !1, a = "", u = Xm, n = Qm, c = Zm;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = jd(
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
      $d
    ), l[Ta] = t.current, Ff(l), new bo(t);
  }, un.hydrateRoot = function(l, t, e) {
    if (!V(l)) throw Error(y(299));
    var a = !1, u = "", n = Xm, c = Qm, i = Zm, o = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError), e.formState !== void 0 && (o = e.formState)), t = jd(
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
      $d
    ), t.context = Xd(null), e = t.current, a = zt(), a = wc(a), u = Me(a), u.callback = null, Ue(e, u, a), e = a, t.current.lanes = e, du(t, e), le(t), l[Ta] = t.current, Ff(l), new qc(t);
  }, un.version = "19.3.0", un;
}
var u0;
function sh() {
  if (u0) return To.exports;
  u0 = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (U) {
        console.error(U);
      }
  }
  return _(), To.exports = mh(), To.exports;
}
var dh = sh();
function Fe({ href: _, children: U }) {
  const M = window.location.pathname === _;
  return /* @__PURE__ */ f.createElement("a", { href: _, className: M ? "active" : void 0, "aria-current": M ? "page" : void 0 }, U);
}
function vh({ currentUser: _, flashes: U = [], children: M }) {
  const y = _ ? "/dashboard" : "/login";
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("header", { className: "site-header" }, /* @__PURE__ */ f.createElement("div", { className: "container" }, /* @__PURE__ */ f.createElement("div", { className: "masthead-meta", "aria-label": "Project edition metadata" }, /* @__PURE__ */ f.createElement("span", null, "Sketchbook build"), /* @__PURE__ */ f.createElement("span", null, "FastAPI · React"), /* @__PURE__ */ f.createElement("span", null, "Personal AI workspace")), /* @__PURE__ */ f.createElement("div", { className: "nav-row" }, /* @__PURE__ */ f.createElement("a", { className: "brand", href: y }, /* @__PURE__ */ f.createElement("span", { className: "brand-kicker" }, "Personal Knowledge Notes"), /* @__PURE__ */ f.createElement("span", { className: "brand-title" }, "RAG Bot Builder")), /* @__PURE__ */ f.createElement("nav", { className: "nav-links", "aria-label": "Primary navigation" }, _ ? /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(Fe, { href: "/dashboard" }, "Dashboard"), /* @__PURE__ */ f.createElement(Fe, { href: "/personality" }, "Personality"), /* @__PURE__ */ f.createElement(Fe, { href: "/providers" }, "Providers"), /* @__PURE__ */ f.createElement(Fe, { href: "/upload" }, "Upload"), /* @__PURE__ */ f.createElement(Fe, { href: "/chat" }, "Chat"), _.role === "admin" && /* @__PURE__ */ f.createElement(Fe, { href: "/admin" }, "Admin"), /* @__PURE__ */ f.createElement("a", { href: "/logout" }, "Logout")) : /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(Fe, { href: "/login" }, "Login"), /* @__PURE__ */ f.createElement(Fe, { href: "/signup" }, "Signup")))))), /* @__PURE__ */ f.createElement("main", { className: "container page-shell" }, U.length > 0 && /* @__PURE__ */ f.createElement("section", { className: "flash-stack", "aria-live": "polite" }, U.map(([V, p], el) => /* @__PURE__ */ f.createElement("div", { className: `flash flash-${V}`, key: `${V}-${el}` }, p))), M));
}
function yh() {
  return /* @__PURE__ */ f.createElement("section", { className: "auth-shell" }, /* @__PURE__ */ f.createElement("div", { className: "card narrow-card" }, /* @__PURE__ */ f.createElement("h1", { className: "auth-title" }, "Welcome back."), /* @__PURE__ */ f.createElement("p", { className: "muted auth-subtitle" }, "Sign in to your personal AI workspace."), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/login", className: "stack-form" }, /* @__PURE__ */ f.createElement("label", null, "Email", /* @__PURE__ */ f.createElement("input", { type: "email", name: "email", required: !0, autoComplete: "email", placeholder: "you@example.com" })), /* @__PURE__ */ f.createElement("label", null, "Password", /* @__PURE__ */ f.createElement("input", { type: "password", name: "password", required: !0, autoComplete: "current-password", placeholder: "••••••••" })), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Login →")), /* @__PURE__ */ f.createElement("p", { className: "inline-note auth-note" }, "Need a test account? ", /* @__PURE__ */ f.createElement("a", { href: "/signup" }, "Create one"), ".")));
}
function hh() {
  return /* @__PURE__ */ f.createElement("section", { className: "auth-shell" }, /* @__PURE__ */ f.createElement("div", { className: "card narrow-card" }, /* @__PURE__ */ f.createElement("h1", { className: "auth-title" }, "Create account."), /* @__PURE__ */ f.createElement("p", { className: "muted auth-subtitle" }, "Set up your personal AI knowledge base."), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/signup", className: "stack-form" }, /* @__PURE__ */ f.createElement("label", null, "Email", /* @__PURE__ */ f.createElement("input", { type: "email", name: "email", required: !0, autoComplete: "email", placeholder: "you@example.com" })), /* @__PURE__ */ f.createElement("label", null, "Password", /* @__PURE__ */ f.createElement("input", { type: "password", name: "password", required: !0, autoComplete: "new-password", placeholder: "Choose a strong password" })), /* @__PURE__ */ f.createElement("label", null, "Confirm Password", /* @__PURE__ */ f.createElement("input", { type: "password", name: "confirm_password", required: !0, autoComplete: "new-password", placeholder: "Repeat password" })), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Create Account →")), /* @__PURE__ */ f.createElement("p", { className: "inline-note auth-note" }, "Already have an account? ", /* @__PURE__ */ f.createElement("a", { href: "/login" }, "Login"), ".")));
}
function f0({ message: _ }) {
  const U = _.role === "user" ? "user" : "assistant", M = U === "user" ? "User" : "Assistant";
  return /* @__PURE__ */ f.createElement("div", { className: `chat-bubble ${U}` }, /* @__PURE__ */ f.createElement("strong", null, M), /* @__PURE__ */ f.createElement("p", null, _.content));
}
function gh({ profile: _, providers: U, documents: M = [], messages: y = [] }) {
  return /* @__PURE__ */ f.createElement("div", { className: "dashboard-fit" }, /* @__PURE__ */ f.createElement("section", { className: "page-header dashboard-header section-row" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Dashboard"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Your RAG workspace — personality, providers, knowledge base, and chat history.")), /* @__PURE__ */ f.createElement("a", { className: "button-link", href: "/chat" }, "Open Chat →")), /* @__PURE__ */ f.createElement("section", { className: "dashboard-metrics" }, /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ f.createElement("h2", null, "Files"), /* @__PURE__ */ f.createElement("p", { className: "metric" }, M.length), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Indexed source documents.")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ f.createElement("h2", null, "Messages"), /* @__PURE__ */ f.createElement("p", { className: "metric" }, y.length), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Recent records for this account.")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card metric-card" }, /* @__PURE__ */ f.createElement("h2", null, "Mode"), /* @__PURE__ */ f.createElement("p", { className: "compact-mode-line" }, /* @__PURE__ */ f.createElement("strong", null, U.chat_provider), " ", /* @__PURE__ */ f.createElement("span", { className: "muted" }, "chat")), /* @__PURE__ */ f.createElement("p", { className: "compact-text" }, /* @__PURE__ */ f.createElement("strong", null, U.embedding_provider), " ", /* @__PURE__ */ f.createElement("span", { className: "muted" }, "embed")))), /* @__PURE__ */ f.createElement("section", { className: "dashboard-details" }, /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ f.createElement("h2", null, "Bot Personality"), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Name:"), " ", _.bot_name), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Tone:"), " ", _.tone || "Not set"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, _.description || "No description set."), /* @__PURE__ */ f.createElement("a", { className: "button-link btn-secondary", href: "/personality" }, "Edit Personality")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ f.createElement("h2", null, "Providers"), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Chat:"), " ", U.chat_provider, " / ", U.chat_model), /* @__PURE__ */ f.createElement("p", null, /* @__PURE__ */ f.createElement("strong", null, "Embedding:"), " ", U.embedding_provider, " / ", U.embedding_model), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Chat and embeddings are configured separately."), /* @__PURE__ */ f.createElement("a", { className: "button-link btn-secondary", href: "/providers" }, "Edit Providers")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card knowledge-card" }, /* @__PURE__ */ f.createElement("div", { className: "section-row compact-section-row" }, /* @__PURE__ */ f.createElement("h2", null, "Knowledge Base"), /* @__PURE__ */ f.createElement("a", { href: "/upload" }, "Upload files →")), M.length ? /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "File"), /* @__PURE__ */ f.createElement("th", null, "Type"), /* @__PURE__ */ f.createElement("th", null, "Chunks"))), /* @__PURE__ */ f.createElement("tbody", null, M.map((V) => /* @__PURE__ */ f.createElement("tr", { key: V.id }, /* @__PURE__ */ f.createElement("td", null, V.original_filename), /* @__PURE__ */ f.createElement("td", null, V.file_type), /* @__PURE__ */ f.createElement("td", null, V.chunk_count))))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No files uploaded yet.")), /* @__PURE__ */ f.createElement("article", { className: "card dashboard-card detail-card" }, /* @__PURE__ */ f.createElement("div", { className: "section-row compact-section-row" }, /* @__PURE__ */ f.createElement("h2", null, "Recent Chat"), /* @__PURE__ */ f.createElement("a", { href: "/chat" }, "Open chat →")), y.length ? /* @__PURE__ */ f.createElement("div", { className: "chat-preview" }, y.map((V) => /* @__PURE__ */ f.createElement(f0, { message: V, key: V.id ?? `${V.role}-${V.content}` }))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No chat history yet."))));
}
function Eh({ profile: _ }) {
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Bot Personality"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Configure how your personal assistant should behave."))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("form", { method: "post", action: "/personality", className: "stack-form" }, /* @__PURE__ */ f.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ f.createElement("label", null, "Bot Name", /* @__PURE__ */ f.createElement("input", { type: "text", name: "bot_name", defaultValue: _.bot_name, required: !0 })), /* @__PURE__ */ f.createElement("label", null, "Tone", /* @__PURE__ */ f.createElement("input", { type: "text", name: "tone", defaultValue: _.tone, placeholder: "Clear, concise, friendly" }))), /* @__PURE__ */ f.createElement("label", null, "Personality / System Prompt", /* @__PURE__ */ f.createElement("textarea", { name: "personality_prompt", rows: "3", defaultValue: _.personality_prompt, required: !0 })), /* @__PURE__ */ f.createElement("label", null, "Short Description", /* @__PURE__ */ f.createElement("textarea", { name: "description", rows: "2", defaultValue: _.description, placeholder: "What is this bot optimized for?" })), /* @__PURE__ */ f.createElement("div", { className: "form-footer-row" }, /* @__PURE__ */ f.createElement("span", { className: "muted inline-note" }, "💡 Safety & instruction rules are automatically applied to keep your bot schema clean."), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Save Personality")))));
}
const Yc = {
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
}, n0 = {
  "llama-3.3-70b-versatile": "openai/gpt-oss-120b",
  "llama-3.1-8b-instant": "openai/gpt-oss-20b",
  "gemma2-9b-it": "openai/gpt-oss-20b",
  "llama3-8b-8192": "openai/gpt-oss-20b",
  "llama3-70b-8192": "openai/gpt-oss-120b"
};
function c0({ name: _, label: U }) {
  return /* @__PURE__ */ f.createElement("div", { style: { marginTop: -6, marginBottom: 12 } }, /* @__PURE__ */ f.createElement("label", { style: { fontSize: "0.85rem", fontWeight: "normal", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ f.createElement("input", { type: "checkbox", name: _, value: "1" }), " ", U));
}
function bh({ providers: _, chat_providers: U, embedding_providers: M }) {
  const [y, V] = Al.useState(_.chat_provider), [p, el] = Al.useState(n0[_.chat_model] || _.chat_model), [gl, sl] = Al.useState(_.embedding_provider), [W, H] = Al.useState(n0[_.embedding_model] || _.embedding_model), [b, B] = Al.useState(!1), [w, Ol] = Al.useState(null), Ml = Al.useMemo(() => i0(Yc.chat[y], p), [y, p]), al = Al.useMemo(() => i0(Yc.embedding[gl], W), [gl, W]);
  async function Ul() {
    B(!0), Ol({ kind: "pending", text: "Contacting provider API..." });
    try {
      const q = await fetch("/providers/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_provider: y,
          chat_model: p,
          chat_api_key: document.getElementById("chat_api_key")?.value || ""
        })
      }), Yl = await q.json();
      Ol({ kind: q.ok && Yl.ok ? "success" : "error", text: `${q.ok && Yl.ok ? "✓" : "✗"} ${Yl.message || "Connection test failed."}` });
    } catch (q) {
      Ol({ kind: "error", text: `✗ Request failed: ${q.message}` });
    } finally {
      B(!1);
    }
  }
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Providers"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Choose separate providers for generation and embeddings. API keys stay server-side only."))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("details", { className: "info-box-details" }, /* @__PURE__ */ f.createElement("summary", null, "💡 View API Key & Pricing Links"), /* @__PURE__ */ f.createElement("div", { className: "info-box", style: { marginTop: 10, marginBottom: 0 } }, /* @__PURE__ */ f.createElement("strong", null, "Pricing Tiers & API Keys:"), /* @__PURE__ */ f.createElement("ul", null, /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Groq:"), " Free beta tier available. ", /* @__PURE__ */ f.createElement("a", { href: "https://console.groq.com/keys", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Gemini:"), " Generous free tier available. ", /* @__PURE__ */ f.createElement("a", { href: "https://aistudio.google.com/app/apikey", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Pinecone:"), " Free starter index, paid for scale. ", /* @__PURE__ */ f.createElement("a", { href: "https://app.pinecone.io/", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "Ollama:"), " 100% Free and runs locally on your machine."), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "OpenRouter:"), " Pay-per-token depending on the model. ", /* @__PURE__ */ f.createElement("a", { href: "https://openrouter.ai/keys", target: "_blank", rel: "noreferrer" }, "Get API Key")), /* @__PURE__ */ f.createElement("li", null, /* @__PURE__ */ f.createElement("strong", null, "HuggingFace:"), " Free inference API with rate limits. ", /* @__PURE__ */ f.createElement("a", { href: "https://huggingface.co/settings/tokens", target: "_blank", rel: "noreferrer" }, "Get API Key"))))), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/providers", className: "stack-form", style: { marginTop: 16 } }, /* @__PURE__ */ f.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ f.createElement("label", null, "Chat Provider", /* @__PURE__ */ f.createElement("select", { name: "chat_provider", value: y, onChange: (q) => {
    V(q.target.value), el(Yc.chat[q.target.value]?.[0] || "");
  }, required: !0 }, U.map((q) => /* @__PURE__ */ f.createElement("option", { value: q, key: q }, q)))), /* @__PURE__ */ f.createElement("label", null, "Chat Model", /* @__PURE__ */ f.createElement("select", { name: "chat_model", id: "chat_model", value: p, onChange: (q) => el(q.target.value), required: !0 }, Ml.map((q) => /* @__PURE__ */ f.createElement("option", { key: q, value: q }, q))))), /* @__PURE__ */ f.createElement("label", null, "Chat API Key", /* @__PURE__ */ f.createElement("input", { type: "password", id: "chat_api_key", name: "chat_api_key", placeholder: _.has_chat_api_key ? "•••••••••••••••• (leave blank to keep unchanged)" : "Enter Chat API Key (e.g. from console.groq.com/keys)" })), _.has_chat_api_key && /* @__PURE__ */ f.createElement(c0, { name: "clear_chat_key", label: "Clear saved API key" }), /* @__PURE__ */ f.createElement("div", { className: "grid two-col" }, /* @__PURE__ */ f.createElement("label", null, "Embedding Provider", /* @__PURE__ */ f.createElement("select", { name: "embedding_provider", value: gl, onChange: (q) => {
    sl(q.target.value), H(Yc.embedding[q.target.value]?.[0] || "");
  }, required: !0 }, M.map((q) => /* @__PURE__ */ f.createElement("option", { value: q, key: q }, q)))), /* @__PURE__ */ f.createElement("label", null, "Embedding Model", /* @__PURE__ */ f.createElement("select", { name: "embedding_model", id: "embedding_model", value: W, onChange: (q) => H(q.target.value), required: !0 }, al.map((q) => /* @__PURE__ */ f.createElement("option", { key: q, value: q }, q))))), /* @__PURE__ */ f.createElement("label", null, "Embedding API Key", /* @__PURE__ */ f.createElement("input", { type: "password", id: "embedding_api_key", name: "embedding_api_key", placeholder: _.has_embedding_api_key ? "•••••••••••••••• (leave blank to keep unchanged)" : "Enter Embedding API Key (e.g. from aistudio.google.com)" })), _.has_embedding_api_key && /* @__PURE__ */ f.createElement(c0, { name: "clear_embedding_key", label: "Clear saved API key" }), /* @__PURE__ */ f.createElement("div", { className: "form-footer-row", style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 } }, /* @__PURE__ */ f.createElement("span", { className: "muted inline-note" }, "💡 Chunking uses LangChain `RecursiveCharacterTextSplitter`, not the selected model provider."), /* @__PURE__ */ f.createElement("div", { style: { display: "flex", gap: 10, alignItems: "center" } }, /* @__PURE__ */ f.createElement("button", { type: "button", id: "test-provider-btn", className: "btn-secondary", style: { padding: "10px 16px" }, onClick: Ul, disabled: b }, b ? "Testing..." : "Test Chat Connection"), /* @__PURE__ */ f.createElement("button", { type: "submit" }, "Save Provider Settings"))), w && /* @__PURE__ */ f.createElement("div", { id: "test-result-box", role: "status", style: { marginTop: 14, padding: "12px 16px", borderRadius: "var(--r-sm)", border: "2px solid", fontSize: "0.9rem", backgroundColor: Oo[w.kind].background, borderColor: Oo[w.kind].border, color: Oo[w.kind].color } }, w.text))));
}
function i0(_ = [], U) {
  return U && !_.includes(U) ? [U, ..._] : _;
}
const Oo = {
  pending: { background: "#EFF6FF", border: "#3B82F6", color: "#1E3A8A" },
  success: { background: "#ECFDF5", border: "#10B981", color: "#065F46" },
  error: { background: "#FEF2F2", border: "#EF4444", color: "#991B1B" }
}, Sh = {
  QUEUED: "Queued",
  EXTRACTING: "Extracting text",
  CHUNKING: "Chunking",
  EMBEDDING: "Generating embeddings",
  INDEXING: "Indexing",
  READY: "Ready",
  FAILED: "Failed"
}, Th = (_) => _.status === "READY" || _.status === "FAILED";
function _h(_, U, M) {
  return new Promise((y, V) => {
    const p = new XMLHttpRequest();
    M(p), p.open("POST", "/api/documents/upload"), p.responseType = "json", p.upload.onprogress = (gl) => {
      gl.lengthComputable && U(Math.round(100 * gl.loaded / gl.total));
    }, p.onload = () => {
      p.status >= 200 && p.status < 300 && p.response?.job ? y(p.response) : V(new Error(p.response?.error || "Could not upload this document."));
    }, p.onerror = () => V(new Error("Connection lost. You can submit the same file again.")), p.onabort = () => V(new Error("Upload cancelled."));
    const el = new FormData();
    el.append("document", _), p.send(el);
  });
}
function Nh({ documents: _ = [], jobs: U = [], asyncEnabled: M = !1, maxSizeMb: y = 5 }) {
  const [V, p] = Al.useState(() => Object.fromEntries(U.map((D) => [D.job_id, D]))), [el, gl] = Al.useState(null), [sl, W] = Al.useState(""), [H, b] = Al.useState([]), [B, w] = Al.useState(""), [Ol, Ml] = Al.useState(null), al = Al.useRef(null), Ul = Object.values(V).filter((D) => !Th(D)).map((D) => D.job_id).sort().join(",");
  Al.useEffect(() => () => al.current?.abort(), []), Al.useEffect(() => {
    if (!Ul) return;
    let D;
    const Y = new AbortController(), J = async () => {
      let Sl = 2e3;
      try {
        for (const Tl of Ul.split(",")) {
          const Rl = await fetch("/api/documents/jobs/" + Tl, { signal: Y.signal });
          if (Rl.status === 404) {
            p((ft) => Object.fromEntries(Object.entries(ft).filter(([te]) => te !== Tl)));
            continue;
          }
          if (!Rl.ok) throw new Error(Rl.status === 401 ? "Session expired. Sign in to see updates." : "Status updates interrupted. Reconnecting…");
          const { job: pl } = await Rl.json();
          if (Y.signal.aborted) return;
          p((ft) => ft[Tl]?.updated_at > pl.updated_at ? ft : { ...ft, [Tl]: pl }), pl.status === "READY" && W(pl.filename + " is ready to use in chat.");
        }
        w("");
      } catch (Tl) {
        if (Y.signal.aborted) return;
        w(Tl.message), Sl = 6e3;
      }
      Y.signal.aborted || (D = setTimeout(J, Sl));
    };
    return D = setTimeout(J, 500), () => {
      Y.abort(), clearTimeout(D);
    };
  }, [Ul]);
  async function q(D) {
    if (!M) {
      gl({ name: "Indexing document" });
      return;
    }
    D.preventDefault();
    const Y = D.currentTarget, J = Array.from(Y.elements.document.files);
    W(""), b([]);
    for (const Sl of J) {
      if (Sl.size > y * 1024 * 1024) {
        b((Tl) => [...Tl, Sl.name + " exceeds the file size limit."]);
        continue;
      }
      gl({ name: Sl.name, percent: null });
      try {
        const Tl = await _h(Sl, (pl) => gl({ name: Sl.name, percent: pl }), (pl) => {
          al.current = pl;
        }), Rl = Tl.job;
        p((pl) => ({ ...pl, [Rl.job_id]: Rl })), Tl.duplicate && W(Sl.name + " is already in your knowledge base.");
      } catch (Tl) {
        b((Rl) => [...Rl, Sl.name + " — " + Tl.message]);
      }
    }
    Y.reset(), gl(null), al.current = null;
  }
  async function Yl(D) {
    Ml(D.job_id), b([]);
    try {
      const Y = await fetch("/api/documents/jobs/" + D.job_id + "/retry", { method: "POST" }), J = await Y.json();
      if (!Y.ok) throw new Error(J.error || "Retry failed.");
      p((Sl) => ({ ...Sl, [D.job_id]: J.job })), W(D.filename + " queued for another attempt.");
    } catch (Y) {
      b([Y.message]);
    } finally {
      Ml(null);
    }
  }
  const Gl = new Set(U.map((D) => D.document_id)), et = new Map(_.filter((D) => !Gl.has(D.id)).map((D) => [D.id, D]));
  for (const D of Object.values(V)) et.set(D.document_id, {
    id: D.document_id,
    original_filename: D.filename,
    file_type: D.file_type,
    chunk_count: D.chunk_count,
    job: D
  });
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header section-row" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Knowledge Base"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Upload PDF, TXT, or DOCX files for your bot."), /* @__PURE__ */ f.createElement("p", { className: "limit-warning inline-limit" }, "Account limit: ", /* @__PURE__ */ f.createElement("strong", null, "2 documents · ", y, " MB per file."))), /* @__PURE__ */ f.createElement("form", { action: "/upload/clear", method: "post", onSubmit: (D) => {
    window.confirm("Clear the entire knowledge base?") || D.preventDefault();
  } }, /* @__PURE__ */ f.createElement("button", { className: "danger-button" }, "Clear Knowledge Base"))), /* @__PURE__ */ f.createElement("div", { className: "grid two-col upload-grid", style: { alignItems: "start" } }, /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", { className: "heading-spaced" }, "Upload Document", M ? "s" : ""), /* @__PURE__ */ f.createElement("form", { method: "post", action: "/upload", encType: "multipart/form-data", className: "stack-form", onSubmit: q }, /* @__PURE__ */ f.createElement("label", null, "Document", M ? "s" : "", /* @__PURE__ */ f.createElement("input", { type: "file", name: "document", accept: ".pdf,.txt,.docx", multiple: M, required: !0 })), /* @__PURE__ */ f.createElement("button", { disabled: !!el }, el ? M ? "Uploading…" : "Indexing…" : "Upload and Index →")), M && el && /* @__PURE__ */ f.createElement("p", { role: "status" }, "Uploading ", el.name, " ", el.percent != null && el.percent + "%"), /* @__PURE__ */ f.createElement("div", { "aria-live": "polite" }, sl && /* @__PURE__ */ f.createElement("p", null, sl), B && /* @__PURE__ */ f.createElement("p", null, B)), H.map((D, Y) => /* @__PURE__ */ f.createElement("p", { role: "alert", key: Y }, D))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", { className: "heading-spaced" }, "Uploaded Files"), et.size ? /* @__PURE__ */ f.createElement("div", { style: { overflowX: "auto" } }, /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "Filename"), /* @__PURE__ */ f.createElement("th", null, M ? "Status" : "Type"), /* @__PURE__ */ f.createElement("th", null, "Chunks"), /* @__PURE__ */ f.createElement("th", null, "Action"))), /* @__PURE__ */ f.createElement("tbody", null, Array.from(et.values()).map((D) => /* @__PURE__ */ f.createElement("tr", { key: D.id }, /* @__PURE__ */ f.createElement("td", { style: { overflowWrap: "anywhere" } }, D.original_filename), /* @__PURE__ */ f.createElement("td", null, /* @__PURE__ */ f.createElement("span", null, M ? Sh[D.job?.status || "READY"] : D.file_type), D.job?.error_message && /* @__PURE__ */ f.createElement("p", null, D.job.error_message)), /* @__PURE__ */ f.createElement("td", null, D.chunk_count || "—"), /* @__PURE__ */ f.createElement("td", null, D.job?.status === "FAILED" && D.job.error_code !== "deleting" && /* @__PURE__ */ f.createElement("button", { type: "button", disabled: Ol === D.job.job_id, onClick: () => Yl(D.job) }, "Retry"), /* @__PURE__ */ f.createElement("form", { action: "/upload/documents/" + D.id + "/delete", method: "post", className: "inline-form", onSubmit: (Y) => {
    window.confirm("Delete this document?") || Y.preventDefault();
  } }, /* @__PURE__ */ f.createElement("button", { className: "danger-button small-danger-button" }, "Delete")))))))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No documents uploaded yet."))));
}
async function zh(_, U) {
  const M = _.body.getReader(), y = new TextDecoder();
  let V = "";
  try {
    for (; ; ) {
      const { value: p, done: el } = await M.read();
      if (el) throw new Error("The chat response ended early.");
      V += y.decode(p, { stream: !0 });
      const gl = V.split(`
`);
      V = gl.pop();
      for (const sl of gl) {
        const W = JSON.parse(sl);
        if (W.error) throw new Error(W.error);
        if (W.done) return W.context_count;
        W.delta && U(W.delta);
      }
    }
  } finally {
    await M.cancel().catch(() => {
    }), M.releaseLock();
  }
}
function Oh({ messages: _ = [], streamEnabled: U = !1 }) {
  const [M, y] = Al.useState(_), [V, p] = Al.useState(""), [el, gl] = Al.useState(!1), [sl, W] = Al.useState(""), H = Al.useRef(null), b = Al.useRef(null);
  Al.useEffect(() => {
    H.current && (H.current.scrollTop = H.current.scrollHeight);
  }, [M]);
  async function B(w) {
    w.preventDefault();
    const Ol = V.trim();
    if (!Ol || el) return;
    y((q) => [...q, { role: "user", content: Ol }]), p(""), gl(!0), W("Retrieving context...");
    const Ml = new AbortController(), al = window.setTimeout(() => Ml.abort(), U ? 55e3 : 12e3);
    let Ul = !1;
    try {
      const q = await fetch("/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...U ? { Accept: "application/x-ndjson" } : {}
        },
        body: JSON.stringify({ message: Ol }),
        signal: Ml.signal
      });
      if (q.ok && q.headers.get("content-type")?.startsWith("application/x-ndjson")) {
        let Gl = "";
        const et = await zh(q, (D) => {
          Gl += D;
          const Y = Ul, J = { role: "assistant", content: Gl };
          Ul = !0, y((Sl) => Y ? [...Sl.slice(0, -1), J] : [...Sl, J]), W("Generating response…");
        });
        W(`${et} context chunk(s) used.`);
        return;
      }
      const Yl = await q.json();
      if (!q.ok || !Yl.ok) throw new Error(Yl.error || "Chat request failed.");
      y((Gl) => [...Gl, { role: "assistant", content: Yl.answer }]), W(`${Yl.context_count} context chunk(s) used.`);
    } catch (q) {
      const Yl = q.name === "AbortError" ? "The request took too long for the serverless time budget. Try a shorter question or use a faster provider." : q.message;
      y((Gl) => [
        ...Ul ? Gl.slice(0, -1) : Gl,
        { role: "assistant", content: `Error: ${Yl}` }
      ]), W("Chat failed.");
    } finally {
      window.clearTimeout(al), gl(!1), b.current?.focus();
    }
  }
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header section-row" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Chat"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Ask questions against your bot personality and knowledge base."), /* @__PURE__ */ f.createElement("p", { className: "limit-warning inline-limit" }, "Account limit: ", /* @__PURE__ */ f.createElement("strong", null, "5 messages max."))), /* @__PURE__ */ f.createElement("form", { action: "/chat/clear", method: "post", onSubmit: (w) => {
    window.confirm("Clear your entire chat history?") || w.preventDefault();
  } }, /* @__PURE__ */ f.createElement("button", { type: "submit", className: "danger-button" }, "Clear Chat History"))), /* @__PURE__ */ f.createElement("section", { className: "card chat-card" }, /* @__PURE__ */ f.createElement("div", { id: "chat-log", className: "chat-log", ref: H, "aria-live": "polite" }, M.length ? M.map((w, Ol) => /* @__PURE__ */ f.createElement(f0, { message: w, key: w.id ?? `${w.role}-${Ol}` })) : /* @__PURE__ */ f.createElement("div", { className: "chat-bubble assistant" }, /* @__PURE__ */ f.createElement("strong", null, "Assistant"), /* @__PURE__ */ f.createElement("p", null, "No messages yet. Upload documents, then ask a question."))), /* @__PURE__ */ f.createElement("form", { id: "chat-form", className: "chat-form", action: "/chat/send", method: "post", onSubmit: B }, /* @__PURE__ */ f.createElement("div", { className: "chat-input-row" }, /* @__PURE__ */ f.createElement("textarea", { id: "chat-input", name: "message", ref: b, rows: "2", maxLength: "280", placeholder: "Ask a question. Enter sends, Shift+Enter adds a line.", required: !0, value: V, disabled: el, onChange: (w) => p(w.target.value), onKeyDown: (w) => {
    w.key === "Enter" && !w.shiftKey && (w.preventDefault(), w.currentTarget.form?.requestSubmit());
  } }), /* @__PURE__ */ f.createElement("button", { type: "submit", disabled: el }, el ? "Sending" : "Send →")), /* @__PURE__ */ f.createElement("div", { className: "chat-actions" }, /* @__PURE__ */ f.createElement("span", { id: "chat-status", className: "muted", "aria-live": "polite" }, sl)))));
}
function Ah({ users: _ = [], user_count: U = 0, documents: M = [], provider_overview: y = [], health: V = {} }) {
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("section", { className: "page-header" }, /* @__PURE__ */ f.createElement("div", null, /* @__PURE__ */ f.createElement("h1", null, "Admin Dashboard"), /* @__PURE__ */ f.createElement("p", { className: "muted" }, "Review users, uploads, provider selections, and basic app health."))), /* @__PURE__ */ f.createElement("section", { className: "grid three-col" }, /* @__PURE__ */ f.createElement("article", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "User Count"), /* @__PURE__ */ f.createElement("p", { className: "metric" }, U)), /* @__PURE__ */ f.createElement("article", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Database"), /* @__PURE__ */ f.createElement("p", null, V.sqlite?.message)), /* @__PURE__ */ f.createElement("article", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Pinecone / Uploads"), /* @__PURE__ */ f.createElement("p", null, V.pinecone?.message), /* @__PURE__ */ f.createElement("p", null, V.uploads?.message))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Users"), /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "Email"), /* @__PURE__ */ f.createElement("th", null, "Role"), /* @__PURE__ */ f.createElement("th", null, "Created"), /* @__PURE__ */ f.createElement("th", null, "Action"))), /* @__PURE__ */ f.createElement("tbody", null, _.map((p) => /* @__PURE__ */ f.createElement("tr", { key: p.id }, /* @__PURE__ */ f.createElement("td", null, p.email), /* @__PURE__ */ f.createElement("td", null, p.role), /* @__PURE__ */ f.createElement("td", null, p.created_at), /* @__PURE__ */ f.createElement("td", null, p.role !== "admin" ? /* @__PURE__ */ f.createElement("form", { method: "post", action: `/admin/users/${p.id}/delete` }, /* @__PURE__ */ f.createElement("button", { type: "submit", className: "danger-button" }, "Delete Test User")) : /* @__PURE__ */ f.createElement("span", { className: "muted" }, "Protected"))))))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Provider Overview"), /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "User"), /* @__PURE__ */ f.createElement("th", null, "Chat"), /* @__PURE__ */ f.createElement("th", null, "Embedding"), /* @__PURE__ */ f.createElement("th", null, "Chat Key"), /* @__PURE__ */ f.createElement("th", null, "Embedding Key"))), /* @__PURE__ */ f.createElement("tbody", null, y.map((p, el) => /* @__PURE__ */ f.createElement("tr", { key: `${p.email}-${el}` }, /* @__PURE__ */ f.createElement("td", null, p.email), /* @__PURE__ */ f.createElement("td", null, p.chat_provider || "Not set", " / ", p.chat_model || "Not set"), /* @__PURE__ */ f.createElement("td", null, p.embedding_provider || "Not set", " / ", p.embedding_model || "Not set"), /* @__PURE__ */ f.createElement("td", null, p.chat_api_key_masked), /* @__PURE__ */ f.createElement("td", null, p.embedding_api_key_masked)))))), /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h2", null, "Uploaded File Metadata"), M.length ? /* @__PURE__ */ f.createElement("table", null, /* @__PURE__ */ f.createElement("thead", null, /* @__PURE__ */ f.createElement("tr", null, /* @__PURE__ */ f.createElement("th", null, "User"), /* @__PURE__ */ f.createElement("th", null, "Filename"), /* @__PURE__ */ f.createElement("th", null, "Type"), /* @__PURE__ */ f.createElement("th", null, "Namespace"), /* @__PURE__ */ f.createElement("th", null, "Chunks"), /* @__PURE__ */ f.createElement("th", null, "Action"))), /* @__PURE__ */ f.createElement("tbody", null, M.map((p) => /* @__PURE__ */ f.createElement("tr", { key: p.id }, /* @__PURE__ */ f.createElement("td", null, p.email), /* @__PURE__ */ f.createElement("td", null, p.original_filename), /* @__PURE__ */ f.createElement("td", null, p.file_type), /* @__PURE__ */ f.createElement("td", null, p.pinecone_namespace), /* @__PURE__ */ f.createElement("td", null, p.chunk_count), /* @__PURE__ */ f.createElement("td", null, /* @__PURE__ */ f.createElement("form", { method: "post", action: `/admin/documents/${p.id}/delete` }, /* @__PURE__ */ f.createElement("button", { type: "submit", className: "danger-button" }, "Delete Metadata"))))))) : /* @__PURE__ */ f.createElement("p", { className: "muted" }, "No uploaded files yet.")));
}
function ph({ page: _, props: U }) {
  switch (_) {
    case "login":
      return /* @__PURE__ */ f.createElement(yh, null);
    case "signup":
      return /* @__PURE__ */ f.createElement(hh, null);
    case "dashboard":
      return /* @__PURE__ */ f.createElement(gh, { ...U });
    case "personality":
      return /* @__PURE__ */ f.createElement(Eh, { ...U });
    case "providers":
      return /* @__PURE__ */ f.createElement(bh, { ...U });
    case "upload":
      return /* @__PURE__ */ f.createElement(Nh, { ...U });
    case "chat":
      return /* @__PURE__ */ f.createElement(Oh, { ...U });
    case "admin":
      return /* @__PURE__ */ f.createElement(Ah, { ...U });
    default:
      return /* @__PURE__ */ f.createElement("section", { className: "card" }, /* @__PURE__ */ f.createElement("h1", null, "Page not found"), /* @__PURE__ */ f.createElement("a", { href: "/dashboard" }, "Return to dashboard"));
  }
}
function Dh({ bootstrap: _ }) {
  const { page: U, props: M = {}, currentUser: y, flashes: V = [] } = _;
  return /* @__PURE__ */ f.createElement(vh, { currentUser: y, flashes: V }, /* @__PURE__ */ f.createElement(ph, { page: U, props: M }));
}
const Ch = JSON.parse(document.getElementById("app-state").textContent);
dh.createRoot(document.getElementById("root")).render(/* @__PURE__ */ f.createElement(Dh, { bootstrap: Ch }));
