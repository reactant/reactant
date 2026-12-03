import { a as e, i as t, n, r } from "./jsx-runtime-CFil0Yeo.js";
// ../../node_modules/.pnpm/use-sync-external-store@1.6.0_react@18.3.1/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var i = /* @__PURE__ */ t(((e) => {
	var t = r();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : n, a = t.useState, o = t.useEffect, s = t.useLayoutEffect, c = t.useDebugValue;
	function l(e, t) {
		var n = t(), r = a({ inst: {
			value: n,
			getSnapshot: t
		} }), i = r[0].inst, l = r[1];
		return s(function() {
			i.value = n, i.getSnapshot = t, u(i) && l({ inst: i });
		}, [
			e,
			n,
			t
		]), o(function() {
			return u(i) && l({ inst: i }), e(function() {
				u(i) && l({ inst: i });
			});
		}, [e]), c(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !i(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), a = /* @__PURE__ */ t(((e, t) => {
	t.exports = i();
})), o = /* @__PURE__ */ t(((e) => {
	var t = r(), n = a();
	function i(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var o = typeof Object.is == "function" ? Object.is : i, s = n.useSyncExternalStore, c = t.useRef, l = t.useEffect, u = t.useMemo, d = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, i) {
		var a = c(null);
		if (a.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			a.current = f;
		} else f = a.current;
		a = u(function() {
			function e(e) {
				if (!a) {
					if (a = !0, s = e, e = r(e), i !== void 0 && f.hasValue) {
						var t = f.value;
						if (i(t, e)) return c = t;
					}
					return c = e;
				}
				if (t = c, o(s, e)) return t;
				var n = r(e);
				return i !== void 0 && i(t, n) ? (s = e, t) : (s = e, c = n);
			}
			var a = !1, s, c, l = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			t,
			n,
			r,
			i
		]);
		var p = s(e, a[0], a[1]);
		return l(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), d(p), p;
	};
})), s = /* @__PURE__ */ t(((e, t) => {
	t.exports = o();
})), c = /* @__PURE__ */ e(r()), l = a(), u = s(), d = n();
// ../../node_modules/.pnpm/react-redux@8.1.3_@types+react-dom@18.3.7_@types+react@18.3.28__@types+react@18.3.28_re_3c41c7b44124f7eacec2b5866f223a47/node_modules/react-redux/es/utils/batch.js
function f(e) {
	e();
}
var p = f, m = (e) => p = e, h = () => p, g = Symbol.for("react-redux-context"), _ = typeof globalThis < "u" ? globalThis : {};
function v() {
	if (!c.createContext) return {};
	let e = _[g] ?? (_[g] = /* @__PURE__ */ new Map()), t = e.get(c.createContext);
	return t || (t = c.createContext(null), e.set(c.createContext, t)), t;
}
var y = /*#__PURE__*/ v();
// ../../node_modules/.pnpm/react-redux@8.1.3_@types+react-dom@18.3.7_@types+react@18.3.28__@types+react@18.3.28_re_3c41c7b44124f7eacec2b5866f223a47/node_modules/react-redux/es/hooks/useReduxContext.js
function b(e = y) {
	return function() {
		return (0, c.useContext)(e);
	};
}
var ee = /*#__PURE__*/ b(), te = () => {
	throw Error("uSES not initialized!");
}, ne = (e) => {
	te = e;
}, re = (e, t) => e === t;
function ie(e = y) {
	let t = e === y ? ee : b(e);
	return function(e, n = {}) {
		let { equalityFn: r = re, stabilityCheck: i = void 0, noopCheck: a = void 0 } = typeof n == "function" ? { equalityFn: n } : n, { store: o, subscription: s, getServerState: l, stabilityCheck: u, noopCheck: d } = t();
		(0, c.useRef)(!0);
		let f = (0, c.useCallback)({ [e.name](t) {
			return e(t);
		} }[e.name], [
			e,
			u,
			i
		]), p = te(s.addNestedSub, o.getState, l || o.getState, f, r);
		return (0, c.useDebugValue)(p), p;
	};
}
var ae = /*#__PURE__*/ ie(), oe = /* @__PURE__ */ t(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type, e) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof, e) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function ee(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return ee(e) || b(e) === l;
	}, e.isConcurrentMode = ee, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), x = /* @__PURE__ */ t(((e, t) => {
	t.exports = oe();
})), se = /* @__PURE__ */ t(((e, t) => {
	var n = x(), r = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0
	}, i = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0
	}, a = {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	}, o = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0
	}, s = {};
	s[n.ForwardRef] = a, s[n.Memo] = o;
	function c(e) {
		return n.isMemo(e) ? o : s[e.$$typeof] || r;
	}
	var l = Object.defineProperty, u = Object.getOwnPropertyNames, d = Object.getOwnPropertySymbols, f = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, m = Object.prototype;
	function h(e, t, n) {
		if (typeof t != "string") {
			if (m) {
				var r = p(t);
				r && r !== m && h(e, r, n);
			}
			var a = u(t);
			d && (a = a.concat(d(t)));
			for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
				var _ = a[g];
				if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
					var v = f(t, _);
					try {
						l(e, _, v);
					} catch {}
				}
			}
		}
		return e;
	}
	t.exports = h;
})), ce = /* @__PURE__ */ t(((e) => {})), S = /* @__PURE__ */ t(((e, t) => {
	t.exports = ce();
}));
se(), S();
function le() {
	let e = h(), t = null, n = null;
	return {
		clear() {
			t = null, n = null;
		},
		notify() {
			e(() => {
				let e = t;
				for (; e;) e.callback(), e = e.next;
			});
		},
		get() {
			let e = [], n = t;
			for (; n;) e.push(n), n = n.next;
			return e;
		},
		subscribe(e) {
			let r = !0, i = n = {
				callback: e,
				next: null,
				prev: n
			};
			return i.prev ? i.prev.next = i : t = i, function() {
				r && t !== null && (r = !1, i.next ? i.next.prev = i.prev : n = i.prev, i.prev ? i.prev.next = i.next : t = i.next);
			};
		}
	};
}
var ue = {
	notify() {},
	get: () => []
};
function de(e, t) {
	let n, r = ue, i = 0, a = !1;
	function o(e) {
		u();
		let t = r.subscribe(e), n = !1;
		return () => {
			n || (n = !0, t(), d());
		};
	}
	function s() {
		r.notify();
	}
	function c() {
		m.onStateChange && m.onStateChange();
	}
	function l() {
		return a;
	}
	function u() {
		i++, n || (n = t ? t.addNestedSub(c) : e.subscribe(c), r = le());
	}
	function d() {
		i--, n && i === 0 && (n(), n = void 0, r.clear(), r = ue);
	}
	function f() {
		a || (a = !0, u());
	}
	function p() {
		a && (a = !1, d());
	}
	let m = {
		addNestedSub: o,
		notifyNestedSubs: s,
		handleChangeWrapper: c,
		isSubscribed: l,
		trySubscribe: f,
		tryUnsubscribe: p,
		getListeners: () => r
	};
	return m;
}
var C = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? c.useLayoutEffect : c.useEffect;
// ../../node_modules/.pnpm/react-redux@8.1.3_@types+react-dom@18.3.7_@types+react@18.3.28__@types+react@18.3.28_re_3c41c7b44124f7eacec2b5866f223a47/node_modules/react-redux/es/components/Provider.js
function w({ store: e, context: t, children: n, serverState: r, stabilityCheck: i = "once", noopCheck: a = "once" }) {
	let o = c.useMemo(() => ({
		store: e,
		subscription: de(e),
		getServerState: r ? () => r : void 0,
		stabilityCheck: i,
		noopCheck: a
	}), [
		e,
		r,
		i,
		a
	]), s = c.useMemo(() => e.getState(), [e]);
	C(() => {
		let { subscription: t } = o;
		return t.onStateChange = t.notifyNestedSubs, t.trySubscribe(), s !== e.getState() && t.notifyNestedSubs(), () => {
			t.tryUnsubscribe(), t.onStateChange = void 0;
		};
	}, [o, s]);
	let l = t || y;
	return /*#__PURE__*/ c.createElement(l.Provider, { value: o }, n);
}
// ../../node_modules/.pnpm/react-redux@8.1.3_@types+react-dom@18.3.7_@types+react@18.3.28__@types+react@18.3.28_re_3c41c7b44124f7eacec2b5866f223a47/node_modules/react-redux/es/hooks/useStore.js
function fe(e = y) {
	let t = e === y ? ee : b(e);
	return function() {
		let { store: e } = t();
		return e;
	};
}
var T = /*#__PURE__*/ fe();
ne(u.useSyncExternalStoreWithSelector), l.useSyncExternalStore, m(d.unstable_batchedUpdates);
// ../../node_modules/.pnpm/reflect-metadata@0.1.13/node_modules/reflect-metadata/Reflect.js
var pe;
(function(e) {
	(function(t) {
		var n = typeof global == "object" ? global : typeof self == "object" ? self : typeof this == "object" ? this : Function("return this;")(), r = i(e);
		n.Reflect === void 0 ? n.Reflect = e : r = i(n.Reflect, r), t(r);
		function i(e, t) {
			return function(n, r) {
				typeof e[n] != "function" && Object.defineProperty(e, n, {
					configurable: !0,
					writable: !0,
					value: r
				}), t && t(n, r);
			};
		}
	})(function(e) {
		var t = Object.prototype.hasOwnProperty, n = typeof Symbol == "function", r = n && Symbol.toPrimitive !== void 0 ? Symbol.toPrimitive : "@@toPrimitive", i = n && Symbol.iterator !== void 0 ? Symbol.iterator : "@@iterator", a = typeof Object.create == "function", o = { __proto__: [] } instanceof Array, s = !a && !o, c = {
			create: a ? function() {
				return Te(Object.create(null));
			} : o ? function() {
				return Te({ __proto__: null });
			} : function() {
				return Te({});
			},
			has: s ? function(e, n) {
				return t.call(e, n);
			} : function(e, t) {
				return t in e;
			},
			get: s ? function(e, n) {
				return t.call(e, n) ? e[n] : void 0;
			} : function(e, t) {
				return e[t];
			}
		}, l = Object.getPrototypeOf(Function), u = typeof process == "object" && process.env && process.env.REFLECT_METADATA_USE_MAP_POLYFILL === "true", d = !u && typeof Map == "function" && typeof Map.prototype.entries == "function" ? Map : j(), f = !u && typeof Set == "function" && typeof Set.prototype.entries == "function" ? Set : Ce(), p = new (!u && typeof WeakMap == "function" ? WeakMap : we())();
		function m(e, t, n, r) {
			if (C(n)) {
				if (!ge(e) || !_e(t)) throw TypeError();
				return re(e, t);
			}
			if (!ge(e) || !T(t) || !T(r) && !C(r) && !w(r)) throw TypeError();
			return w(r) && (r = void 0), n = D(n), ie(e, t, n, r);
		}
		e("decorate", m);
		function h(e, t) {
			function n(n, r) {
				if (!T(n) || !C(r) && !ve(r)) throw TypeError();
				S(e, t, n, r);
			}
			return n;
		}
		e("metadata", h);
		function g(e, t, n, r) {
			if (!T(n)) throw TypeError();
			return C(r) || (r = D(r)), S(e, t, n, r);
		}
		e("defineMetadata", g);
		function _(e, t, n) {
			if (!T(t)) throw TypeError();
			return C(n) || (n = D(n)), oe(e, t, n);
		}
		e("hasMetadata", _);
		function v(e, t, n) {
			if (!T(t)) throw TypeError();
			return C(n) || (n = D(n)), x(e, t, n);
		}
		e("hasOwnMetadata", v);
		function y(e, t, n) {
			if (!T(t)) throw TypeError();
			return C(n) || (n = D(n)), se(e, t, n);
		}
		e("getMetadata", y);
		function b(e, t, n) {
			if (!T(t)) throw TypeError();
			return C(n) || (n = D(n)), ce(e, t, n);
		}
		e("getOwnMetadata", b);
		function ee(e, t) {
			if (!T(e)) throw TypeError();
			return C(t) || (t = D(t)), le(e, t);
		}
		e("getMetadataKeys", ee);
		function te(e, t) {
			if (!T(e)) throw TypeError();
			return C(t) || (t = D(t)), ue(e, t);
		}
		e("getOwnMetadataKeys", te);
		function ne(e, t, n) {
			if (!T(t)) throw TypeError();
			C(n) || (n = D(n));
			var r = ae(t, n, !1);
			if (C(r) || !r.delete(e)) return !1;
			if (r.size > 0) return !0;
			var i = p.get(t);
			return i.delete(n), i.size > 0 || p.delete(t), !0;
		}
		e("deleteMetadata", ne);
		function re(e, t) {
			for (var n = e.length - 1; n >= 0; --n) {
				var r = (0, e[n])(t);
				if (!C(r) && !w(r)) {
					if (!_e(r)) throw TypeError();
					t = r;
				}
			}
			return t;
		}
		function ie(e, t, n, r) {
			for (var i = e.length - 1; i >= 0; --i) {
				var a = (0, e[i])(t, n, r);
				if (!C(a) && !w(a)) {
					if (!T(a)) throw TypeError();
					r = a;
				}
			}
			return r;
		}
		function ae(e, t, n) {
			var r = p.get(e);
			if (C(r)) {
				if (!n) return;
				r = new d(), p.set(e, r);
			}
			var i = r.get(t);
			if (C(i)) {
				if (!n) return;
				i = new d(), r.set(t, i);
			}
			return i;
		}
		function oe(e, t, n) {
			if (x(e, t, n)) return !0;
			var r = A(t);
			return !w(r) && oe(e, r, n);
		}
		function x(e, t, n) {
			var r = ae(t, n, !1);
			return !C(r) && me(r.has(e));
		}
		function se(e, t, n) {
			if (x(e, t, n)) return ce(e, t, n);
			var r = A(t);
			if (!w(r)) return se(e, r, n);
		}
		function ce(e, t, n) {
			var r = ae(t, n, !1);
			if (!C(r)) return r.get(e);
		}
		function S(e, t, n, r) {
			ae(n, r, !0).set(e, t);
		}
		function le(e, t) {
			var n = ue(e, t), r = A(e);
			if (r === null) return n;
			var i = le(r, t);
			if (i.length <= 0) return n;
			if (n.length <= 0) return i;
			for (var a = new f(), o = [], s = 0, c = n; s < c.length; s++) {
				var l = c[s], u = a.has(l);
				u || (a.add(l), o.push(l));
			}
			for (var d = 0, p = i; d < p.length; d++) {
				var l = p[d], u = a.has(l);
				u || (a.add(l), o.push(l));
			}
			return o;
		}
		function ue(e, t) {
			var n = [], r = ae(e, t, !1);
			if (C(r)) return n;
			for (var i = be(r.keys()), a = 0;;) {
				var o = Se(i);
				if (!o) return n.length = a, n;
				var s = xe(o);
				try {
					n[a] = s;
				} catch (e) {
					try {
						k(i);
					} finally {
						throw e;
					}
				}
				a++;
			}
		}
		function de(e) {
			if (e === null) return 1;
			switch (typeof e) {
				case "undefined": return 0;
				case "boolean": return 2;
				case "string": return 3;
				case "symbol": return 4;
				case "number": return 5;
				case "object": return e === null ? 1 : 6;
				default: return 6;
			}
		}
		function C(e) {
			return e === void 0;
		}
		function w(e) {
			return e === null;
		}
		function fe(e) {
			return typeof e == "symbol";
		}
		function T(e) {
			return typeof e == "object" ? e !== null : typeof e == "function";
		}
		function pe(e, t) {
			switch (de(e)) {
				case 0:
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: return e;
			}
			var n = t === 3 ? "string" : t === 5 ? "number" : "default", i = ye(e, r);
			if (i !== void 0) {
				var a = i.call(e, n);
				if (T(a)) throw TypeError();
				return a;
			}
			return E(e, n === "default" ? "number" : n);
		}
		function E(e, t) {
			if (t === "string") {
				var n = e.toString;
				if (O(n)) {
					var r = n.call(e);
					if (!T(r)) return r;
				}
				var i = e.valueOf;
				if (O(i)) {
					var r = i.call(e);
					if (!T(r)) return r;
				}
			} else {
				var i = e.valueOf;
				if (O(i)) {
					var r = i.call(e);
					if (!T(r)) return r;
				}
				var a = e.toString;
				if (O(a)) {
					var r = a.call(e);
					if (!T(r)) return r;
				}
			}
			throw TypeError();
		}
		function me(e) {
			return !!e;
		}
		function he(e) {
			return "" + e;
		}
		function D(e) {
			var t = pe(e, 3);
			return fe(t) ? t : he(t);
		}
		function ge(e) {
			return Array.isArray ? Array.isArray(e) : e instanceof Object ? e instanceof Array : Object.prototype.toString.call(e) === "[object Array]";
		}
		function O(e) {
			return typeof e == "function";
		}
		function _e(e) {
			return typeof e == "function";
		}
		function ve(e) {
			switch (de(e)) {
				case 3:
				case 4: return !0;
				default: return !1;
			}
		}
		function ye(e, t) {
			var n = e[t];
			if (n != null) {
				if (!O(n)) throw TypeError();
				return n;
			}
		}
		function be(e) {
			var t = ye(e, i);
			if (!O(t)) throw TypeError();
			var n = t.call(e);
			if (!T(n)) throw TypeError();
			return n;
		}
		function xe(e) {
			return e.value;
		}
		function Se(e) {
			var t = e.next();
			return !t.done && t;
		}
		function k(e) {
			var t = e.return;
			t && t.call(e);
		}
		function A(e) {
			var t = Object.getPrototypeOf(e);
			if (typeof e != "function" || e === l || t !== l) return t;
			var n = e.prototype, r = n && Object.getPrototypeOf(n);
			if (r == null || r === Object.prototype) return t;
			var i = r.constructor;
			return typeof i != "function" || i === e ? t : i;
		}
		function j() {
			var e = {}, t = [], n = function() {
				function e(e, t, n) {
					this._index = 0, this._keys = e, this._values = t, this._selector = n;
				}
				return e.prototype["@@iterator"] = function() {
					return this;
				}, e.prototype[i] = function() {
					return this;
				}, e.prototype.next = function() {
					var e = this._index;
					if (e >= 0 && e < this._keys.length) {
						var n = this._selector(this._keys[e], this._values[e]);
						return e + 1 >= this._keys.length ? (this._index = -1, this._keys = t, this._values = t) : this._index++, {
							value: n,
							done: !1
						};
					}
					return {
						value: void 0,
						done: !0
					};
				}, e.prototype.throw = function(e) {
					throw this._index >= 0 && (this._index = -1, this._keys = t, this._values = t), e;
				}, e.prototype.return = function(e) {
					return this._index >= 0 && (this._index = -1, this._keys = t, this._values = t), {
						value: e,
						done: !0
					};
				}, e;
			}();
			return function() {
				function t() {
					this._keys = [], this._values = [], this._cacheKey = e, this._cacheIndex = -2;
				}
				return Object.defineProperty(t.prototype, "size", {
					get: function() {
						return this._keys.length;
					},
					enumerable: !0,
					configurable: !0
				}), t.prototype.has = function(e) {
					return this._find(e, !1) >= 0;
				}, t.prototype.get = function(e) {
					var t = this._find(e, !1);
					return t >= 0 ? this._values[t] : void 0;
				}, t.prototype.set = function(e, t) {
					var n = this._find(e, !0);
					return this._values[n] = t, this;
				}, t.prototype.delete = function(t) {
					var n = this._find(t, !1);
					if (n >= 0) {
						for (var r = this._keys.length, i = n + 1; i < r; i++) this._keys[i - 1] = this._keys[i], this._values[i - 1] = this._values[i];
						return this._keys.length--, this._values.length--, t === this._cacheKey && (this._cacheKey = e, this._cacheIndex = -2), !0;
					}
					return !1;
				}, t.prototype.clear = function() {
					this._keys.length = 0, this._values.length = 0, this._cacheKey = e, this._cacheIndex = -2;
				}, t.prototype.keys = function() {
					return new n(this._keys, this._values, r);
				}, t.prototype.values = function() {
					return new n(this._keys, this._values, a);
				}, t.prototype.entries = function() {
					return new n(this._keys, this._values, o);
				}, t.prototype["@@iterator"] = function() {
					return this.entries();
				}, t.prototype[i] = function() {
					return this.entries();
				}, t.prototype._find = function(e, t) {
					return this._cacheKey !== e && (this._cacheIndex = this._keys.indexOf(this._cacheKey = e)), this._cacheIndex < 0 && t && (this._cacheIndex = this._keys.length, this._keys.push(e), this._values.push(void 0)), this._cacheIndex;
				}, t;
			}();
			function r(e, t) {
				return e;
			}
			function a(e, t) {
				return t;
			}
			function o(e, t) {
				return [e, t];
			}
		}
		function Ce() {
			return function() {
				function e() {
					this._map = new d();
				}
				return Object.defineProperty(e.prototype, "size", {
					get: function() {
						return this._map.size;
					},
					enumerable: !0,
					configurable: !0
				}), e.prototype.has = function(e) {
					return this._map.has(e);
				}, e.prototype.add = function(e) {
					return this._map.set(e, e), this;
				}, e.prototype.delete = function(e) {
					return this._map.delete(e);
				}, e.prototype.clear = function() {
					this._map.clear();
				}, e.prototype.keys = function() {
					return this._map.keys();
				}, e.prototype.values = function() {
					return this._map.values();
				}, e.prototype.entries = function() {
					return this._map.entries();
				}, e.prototype["@@iterator"] = function() {
					return this.keys();
				}, e.prototype[i] = function() {
					return this.keys();
				}, e;
			}();
		}
		function we() {
			var e = c.create(), n = r();
			return function() {
				function e() {
					this._key = r();
				}
				return e.prototype.has = function(e) {
					var t = i(e, !1);
					return t !== void 0 && c.has(t, this._key);
				}, e.prototype.get = function(e) {
					var t = i(e, !1);
					return t === void 0 ? void 0 : c.get(t, this._key);
				}, e.prototype.set = function(e, t) {
					var n = i(e, !0);
					return n[this._key] = t, this;
				}, e.prototype.delete = function(e) {
					var t = i(e, !1);
					return t !== void 0 && delete t[this._key];
				}, e.prototype.clear = function() {
					this._key = r();
				}, e;
			}();
			function r() {
				var t;
				do
					t = "@@WeakMap@@" + s();
				while (c.has(e, t));
				return e[t] = !0, t;
			}
			function i(e, r) {
				if (!t.call(e, n)) {
					if (!r) return;
					Object.defineProperty(e, n, { value: c.create() });
				}
				return e[n];
			}
			function a(e, t) {
				for (var n = 0; n < t; ++n) e[n] = Math.random() * 255 | 0;
				return e;
			}
			function o(e) {
				return typeof Uint8Array == "function" ? typeof crypto < "u" ? crypto.getRandomValues(new Uint8Array(e)) : typeof msCrypto < "u" ? msCrypto.getRandomValues(new Uint8Array(e)) : a(new Uint8Array(e), e) : a(Array(e), e);
			}
			function s() {
				var e = o(16);
				e[6] = e[6] & 79 | 64, e[8] = e[8] & 191 | 128;
				for (var t = "", n = 0; n < 16; ++n) {
					var r = e[n];
					(n === 4 || n === 6 || n === 8) && (t += "-"), r < 16 && (t += "0"), t += r.toString(16).toLowerCase();
				}
				return t;
			}
		}
		function Te(e) {
			return e.__ = void 0, delete e.__, e;
		}
	});
})(pe ||= {});
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/constants/metadata_keys.js
var E = "named", me = "name", he = "unmanaged", D = "optional", ge = "inject", O = "multi_inject", _e = "inversify:tagged", ve = "inversify:tagged_props", ye = "inversify:paramtypes", be = "post_construct";
function xe() {
	return [
		ge,
		O,
		me,
		he,
		E,
		D
	];
}
var Se = xe(), k = {
	Request: "Request",
	Singleton: "Singleton",
	Transient: "Transient"
}, A = {
	ConstantValue: "ConstantValue",
	Constructor: "Constructor",
	DynamicValue: "DynamicValue",
	Factory: "Factory",
	Function: "Function",
	Instance: "Instance",
	Invalid: "Invalid",
	Provider: "Provider"
}, j = {
	ClassProperty: "ClassProperty",
	ConstructorArgument: "ConstructorArgument",
	Variable: "Variable"
}, Ce = 0;
function we() {
	return Ce++;
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/bindings/binding.js
var Te = function() {
	function e(e, t) {
		this.id = we(), this.activated = !1, this.serviceIdentifier = e, this.scope = t, this.type = A.Invalid, this.constraint = function(e) {
			return !0;
		}, this.implementationType = null, this.cache = null, this.factory = null, this.provider = null, this.onActivation = null, this.dynamicValue = null;
	}
	return e.prototype.clone = function() {
		var t = new e(this.serviceIdentifier, this.scope);
		return t.activated = t.scope === k.Singleton && this.activated, t.implementationType = this.implementationType, t.dynamicValue = this.dynamicValue, t.scope = this.scope, t.type = this.type, t.factory = this.factory, t.provider = this.provider, t.constraint = this.constraint, t.onActivation = this.onActivation, t.cache = this.cache, t;
	}, e;
}(), Ee = "Cannot apply @injectable decorator multiple times.", De = "Metadata key was used more than once in a parameter:", Oe = "NULL argument", ke = "Key Not Found", Ae = "Ambiguous match found for serviceIdentifier:", je = "Could not unbind serviceIdentifier:", Me = "No matching bindings found for serviceIdentifier:", Ne = "Missing required @injectable annotation in:", Pe = "Missing required @inject or @multiInject annotation in:", Fe = function(e) {
	return "@inject called with undefined this could mean that the class " + e + " has a circular dependency problem. You can use a LazyServiceIdentifer to  overcome this limitation.";
}, Ie = "Circular dependency found:", Le = "Invalid binding type:", Re = "No snapshot available to restore.", ze = "Invalid return type in middleware. Middleware must return!", Be = "Value provided to function binding must be a function!", Ve = "The toSelf function can only be applied when a constructor is used as service identifier", He = "The @inject @multiInject @tagged and @named decorators must be applied to the parameters of a class constructor or a class property.", Ue = function() {
	return "The number of constructor arguments in the derived class " + ([...arguments][0] + " must be >= than the number of constructor arguments of its base class.");
}, We = "Invalid Container constructor argument. Container options must be an object.", Ge = "Invalid Container option. Default scope must be a string ('singleton' or 'transient').", Ke = "Invalid Container option. Auto bind injectable must be a boolean", qe = "Invalid Container option. Skip base check must be a boolean", Je = function() {
	var e = [...arguments];
	return "@postConstruct error in class " + e[0] + ": " + e[1];
}, Ye = function() {
	var e = [...arguments];
	return "It looks like there is a circular dependency in one of the '" + e[0] + "' bindings. Please investigate bindings withservice identifier '" + e[1] + "'.";
}, Xe = function() {
	function e() {}
	return e.prototype.getConstructorMetadata = function(e) {
		return {
			compilerGeneratedMetadata: Reflect.getMetadata(ye, e),
			userGeneratedMetadata: Reflect.getMetadata("inversify:tagged", e) || {}
		};
	}, e.prototype.getPropertiesMetadata = function(e) {
		return Reflect.getMetadata("inversify:tagged_props", e) || [];
	}, e;
}(), Ze = {
	MultipleBindingsAvailable: 2,
	NoBindingsAvailable: 0,
	OnlyOneBindingAvailable: 1
};
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/utils/exceptions.js
function Qe(e) {
	return e instanceof RangeError || e.message === "Maximum call stack size exceeded";
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/utils/serialization.js
function $e(e) {
	if (typeof e == "function") {
		var t = e;
		return t.name;
	}
	if (typeof e == "symbol") return e.toString();
	var t = e;
	return t;
}
function et(e, t, n) {
	var r = "", i = n(e, t);
	return i.length !== 0 && (r = "\nRegistered bindings:", i.forEach(function(e) {
		var t = "Object";
		e.implementationType !== null && (t = at(e.implementationType)), r = r + "\n " + t, e.constraint.metaData && (r = r + " - " + e.constraint.metaData);
	})), r;
}
function tt(e, t) {
	return e.parentRequest === null ? !1 : e.parentRequest.serviceIdentifier === t || tt(e.parentRequest, t);
}
function nt(e) {
	function t(e, n) {
		n === void 0 && (n = []);
		var r = $e(e.serviceIdentifier);
		return n.push(r), e.parentRequest === null ? n : t(e.parentRequest, n);
	}
	return t(e).reverse().join(" --> ");
}
function rt(e) {
	e.childRequests.forEach(function(e) {
		if (tt(e, e.serviceIdentifier)) {
			var t = nt(e);
			throw Error(Ie + " " + t);
		}
		rt(e);
	});
}
function it(e, t) {
	if (t.isTagged() || t.isNamed()) {
		var n = "", r = t.getNamedTag(), i = t.getCustomTags();
		return r !== null && (n += r.toString() + "\n"), i !== null && i.forEach(function(e) {
			n += e.toString() + "\n";
		}), " " + e + "\n " + e + " - " + n;
	}
	return " " + e;
}
function at(e) {
	if (e.name) return e.name;
	var t = e.toString(), n = t.match(/^function\s*([^\s(]+)/);
	return n ? n[1] : "Anonymous function: " + t;
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/planning/context.js
var ot = function() {
	function e(e) {
		this.id = we(), this.container = e;
	}
	return e.prototype.addPlan = function(e) {
		this.plan = e;
	}, e.prototype.setCurrentRequest = function(e) {
		this.currentRequest = e;
	}, e;
}(), M = function() {
	function e(e, t) {
		this.key = e, this.value = t;
	}
	return e.prototype.toString = function() {
		return this.key === "named" ? "named: " + this.value.toString() + " " : "tagged: { key:" + this.key.toString() + ", value: " + this.value + " }";
	}, e;
}(), st = function() {
	function e(e, t) {
		this.parentContext = e, this.rootRequest = t;
	}
	return e;
}();
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/annotation/decorator_utils.js
function ct(e, t, n, r) {
	ut(_e, e, t, r, n);
}
function lt(e, t, n) {
	ut(ve, e.constructor, t, n);
}
function ut(e, t, n, r, i) {
	var a = {}, o = typeof i == "number", s = i !== void 0 && o ? i.toString() : n;
	if (o && n !== void 0) throw Error(He);
	Reflect.hasOwnMetadata(e, t) && (a = Reflect.getMetadata(e, t));
	var c = a[s];
	if (!Array.isArray(c)) c = [];
	else for (var l = 0, u = c; l < u.length; l++) {
		var d = u[l];
		if (d.key === r.key) throw Error(De + " " + d.key.toString());
	}
	c.push(r), a[s] = c, Reflect.defineMetadata(e, a, t);
}
function dt(e, t) {
	Reflect.decorate(e, t);
}
function ft(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
function N(e, t, n) {
	typeof n == "number" ? dt([ft(n, e)], t) : typeof n == "string" ? Reflect.decorate([e], t, n) : dt([e], t);
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/annotation/inject.js
var pt = function() {
	function e(e) {
		this._cb = e;
	}
	return e.prototype.unwrap = function() {
		return this._cb();
	}, e;
}();
function mt(e) {
	return function(t, n, r) {
		if (e === void 0) throw Error(Fe(t.name));
		var i = new M(ge, e);
		typeof r == "number" ? ct(t, n, r, i) : lt(t, n, i);
	};
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/planning/queryable_string.js
var ht = function() {
	function e(e) {
		this.str = e;
	}
	return e.prototype.startsWith = function(e) {
		return this.str.indexOf(e) === 0;
	}, e.prototype.endsWith = function(e) {
		var t = "", n = e.split("").reverse().join("");
		return t = this.str.split("").reverse().join(""), this.startsWith.call({ str: t }, n);
	}, e.prototype.contains = function(e) {
		return this.str.indexOf(e) !== -1;
	}, e.prototype.equals = function(e) {
		return this.str === e;
	}, e.prototype.value = function() {
		return this.str;
	}, e;
}(), gt = function() {
	function e(e, t, n, r) {
		this.id = we(), this.type = e, this.serviceIdentifier = n, this.name = new ht(t || ""), this.metadata = [];
		var i = null;
		typeof r == "string" ? i = new M(E, r) : r instanceof M && (i = r), i !== null && this.metadata.push(i);
	}
	return e.prototype.hasTag = function(e) {
		for (var t = 0, n = this.metadata; t < n.length; t++) if (n[t].key === e) return !0;
		return !1;
	}, e.prototype.isArray = function() {
		return this.hasTag(O);
	}, e.prototype.matchesArray = function(e) {
		return this.matchesTag(O)(e);
	}, e.prototype.isNamed = function() {
		return this.hasTag(E);
	}, e.prototype.isTagged = function() {
		return this.metadata.some(function(e) {
			return Se.every(function(t) {
				return e.key !== t;
			});
		});
	}, e.prototype.isOptional = function() {
		return this.matchesTag(D)(!0);
	}, e.prototype.getNamedTag = function() {
		return this.isNamed() ? this.metadata.filter(function(e) {
			return e.key === E;
		})[0] : null;
	}, e.prototype.getCustomTags = function() {
		return this.isTagged() ? this.metadata.filter(function(e) {
			return Se.every(function(t) {
				return e.key !== t;
			});
		}) : null;
	}, e.prototype.matchesNamedTag = function(e) {
		return this.matchesTag(E)(e);
	}, e.prototype.matchesTag = function(e) {
		var t = this;
		return function(n) {
			for (var r = 0, i = t.metadata; r < i.length; r++) {
				var a = i[r];
				if (a.key === e && a.value === n) return !0;
			}
			return !1;
		};
	}, e;
}(), _t = function(e, t) {
	for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
	return e;
};
function vt(e, t) {
	return yt(e, at(t), t, !1);
}
function yt(e, t, n, r) {
	var i = e.getConstructorMetadata(n), a = i.compilerGeneratedMetadata;
	if (a === void 0) {
		var o = Ne + " " + t + ".";
		throw Error(o);
	}
	var s = i.userGeneratedMetadata, c = Object.keys(s), l = n.length === 0 && c.length > 0, u = c.length > n.length, d = xt(r, t, a, s, l || u ? c.length : n.length), f = St(e, n);
	return _t(_t([], d), f);
}
function bt(e, t, n, r, i) {
	var a = i[e.toString()] || [], o = wt(a), s = o.unmanaged !== !0, c = r[e];
	if (c = o.inject || o.multiInject || c, c instanceof pt && (c = c.unwrap()), s) {
		if (!t && (c === Object || c === Function || c === void 0)) {
			var l = Pe + " argument " + e + " in class " + n + ".";
			throw Error(l);
		}
		var u = new gt(j.ConstructorArgument, o.targetName, c);
		return u.metadata = a, u;
	}
	return null;
}
function xt(e, t, n, r, i) {
	for (var a = [], o = 0; o < i; o++) {
		var s = bt(o, e, t, n, r);
		s !== null && a.push(s);
	}
	return a;
}
function St(e, t) {
	for (var n = e.getPropertiesMetadata(t), r = [], i = Object.keys(n), a = 0, o = i; a < o.length; a++) {
		var s = o[a], c = n[s], l = wt(n[s]), u = l.targetName || s, d = l.inject || l.multiInject, f = new gt(j.ClassProperty, u, d);
		f.metadata = c, r.push(f);
	}
	var p = Object.getPrototypeOf(t.prototype).constructor;
	if (p !== Object) {
		var m = St(e, p);
		r = _t(_t([], r), m);
	}
	return r;
}
function Ct(e, t) {
	var n = Object.getPrototypeOf(t.prototype).constructor;
	if (n !== Object) {
		var r = yt(e, at(n), n, !0), i = r.map(function(e) {
			return e.metadata.filter(function(e) {
				return e.key === he;
			});
		}), a = [].concat.apply([], i).length, o = r.length - a;
		return o > 0 ? o : Ct(e, n);
	}
	return 0;
}
function wt(e) {
	var t = {};
	return e.forEach(function(e) {
		t[e.key.toString()] = e.value;
	}), {
		inject: t[ge],
		multiInject: t[O],
		targetName: t[me],
		unmanaged: t[he]
	};
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/planning/request.js
var Tt = function() {
	function e(e, t, n, r, i) {
		this.id = we(), this.serviceIdentifier = e, this.parentContext = t, this.parentRequest = n, this.target = i, this.childRequests = [], this.bindings = Array.isArray(r) ? r : [r], this.requestScope = n === null ? /* @__PURE__ */ new Map() : null;
	}
	return e.prototype.addChildRequest = function(t, n, r) {
		var i = new e(t, this.parentContext, this, n, r);
		return this.childRequests.push(i), i;
	}, e;
}();
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/planning/planner.js
function Et(e) {
	return e._bindingDictionary;
}
function Dt(e, t, n, r, i, a) {
	var o = new gt(t, r, n, new M(e ? O : ge, n));
	if (i !== void 0) {
		var s = new M(i, a);
		o.metadata.push(s);
	}
	return o;
}
function Ot(e, t, n, r, i) {
	var a = jt(n.container, i.serviceIdentifier), o = [];
	return a.length === Ze.NoBindingsAvailable && n.container.options.autoBindInjectable && typeof i.serviceIdentifier == "function" && e.getConstructorMetadata(i.serviceIdentifier).compilerGeneratedMetadata && (n.container.bind(i.serviceIdentifier).toSelf(), a = jt(n.container, i.serviceIdentifier)), o = t ? a : a.filter(function(e) {
		var t = new Tt(e.serviceIdentifier, n, r, e, i);
		return e.constraint(t);
	}), kt(i.serviceIdentifier, o, i, n.container), o;
}
function kt(e, t, n, r) {
	switch (t.length) {
		case Ze.NoBindingsAvailable:
			if (n.isOptional()) return t;
			var i = $e(e), a = Me;
			throw a += it(i, n), a += et(r, i, jt), Error(a);
		case Ze.OnlyOneBindingAvailable: if (!n.isArray()) return t;
		case Ze.MultipleBindingsAvailable:
		default:
			if (n.isArray()) return t;
			var i = $e(e), a = Ae + " " + i;
			throw a += et(r, i, jt), Error(a);
	}
}
function At(e, t, n, r, i, a) {
	var o, s;
	if (i === null) {
		o = Ot(e, t, r, null, a), s = new Tt(n, r, null, o, a);
		var c = new st(r, s);
		r.addPlan(c);
	} else o = Ot(e, t, r, i, a), s = i.addChildRequest(a.serviceIdentifier, o, a);
	o.forEach(function(t) {
		var n = null;
		if (a.isArray()) n = s.addChildRequest(t.serviceIdentifier, t, a);
		else {
			if (t.cache) return;
			n = s;
		}
		if (t.type === A.Instance && t.implementationType !== null) {
			var i = vt(e, t.implementationType);
			if (!r.container.options.skipBaseClassChecks) {
				var o = Ct(e, t.implementationType);
				if (i.length < o) {
					var c = Ue(at(t.implementationType));
					throw Error(c);
				}
			}
			i.forEach(function(t) {
				At(e, !1, t.serviceIdentifier, r, n, t);
			});
		}
	});
}
function jt(e, t) {
	var n = [], r = Et(e);
	return r.hasKey(t) ? n = r.get(t) : e.parent !== null && (n = jt(e.parent, t)), n;
}
function Mt(e, t, n, r, i, a, o, s) {
	s === void 0 && (s = !1);
	var c = new ot(t), l = Dt(n, r, i, "", a, o);
	try {
		return At(e, s, i, c, null, l), c;
	} catch (e) {
		throw Qe(e) && c.plan && rt(c.plan.rootRequest), e;
	}
}
function Nt(e, t, n, r) {
	var i = new gt(j.Variable, "", t, new M(n, r));
	return new Tt(t, new ot(e), null, [], i);
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/resolution/instantiation.js
var Pt = function(e, t) {
	for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
	return e;
};
function Ft(e, t, n) {
	var r = t.filter(function(e) {
		return e.target !== null && e.target.type === j.ClassProperty;
	}), i = r.map(n);
	return r.forEach(function(t, n) {
		var r = "";
		r = t.target.name.value();
		var a = i[n];
		e[r] = a;
	}), e;
}
function It(e, t) {
	return new (e.bind.apply(e, Pt([void 0], t)))();
}
function Lt(e, t) {
	if (Reflect.hasMetadata("post_construct", e)) {
		var n = Reflect.getMetadata(be, e);
		try {
			t[n.value]();
		} catch (t) {
			throw Error(Je(e.name, t.message));
		}
	}
}
function Rt(e, t, n) {
	var r = null;
	return t.length > 0 ? (r = It(e, t.filter(function(e) {
		return e.target !== null && e.target.type === j.ConstructorArgument;
	}).map(n)), r = Ft(r, t, n)) : r = new e(), Lt(e, r), r;
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/resolution/resolver.js
var zt = function(e, t, n) {
	try {
		return n();
	} catch (n) {
		throw Qe(n) ? Error(Ye(e, t.toString())) : n;
	}
}, Bt = function(e) {
	return function(t) {
		t.parentContext.setCurrentRequest(t);
		var n = t.bindings, r = t.childRequests, i = t.target && t.target.isArray(), a = !t.parentRequest || !t.parentRequest.target || !t.target || !t.parentRequest.target.matchesArray(t.target.serviceIdentifier);
		if (i && a) return r.map(function(t) {
			return Bt(e)(t);
		});
		var o = null;
		if (!(t.target.isOptional() && n.length === 0)) {
			var s = n[0], c = s.scope === k.Singleton, l = s.scope === k.Request;
			if (c && s.activated) return s.cache;
			if (l && e !== null && e.has(s.id)) return e.get(s.id);
			if (s.type === A.ConstantValue) o = s.cache, s.activated = !0;
			else if (s.type === A.Function) o = s.cache, s.activated = !0;
			else if (s.type === A.Constructor) o = s.implementationType;
			else if (s.type === A.DynamicValue && s.dynamicValue !== null) o = zt("toDynamicValue", s.serviceIdentifier, function() {
				return s.dynamicValue(t.parentContext);
			});
			else if (s.type === A.Factory && s.factory !== null) o = zt("toFactory", s.serviceIdentifier, function() {
				return s.factory(t.parentContext);
			});
			else if (s.type === A.Provider && s.provider !== null) o = zt("toProvider", s.serviceIdentifier, function() {
				return s.provider(t.parentContext);
			});
			else if (s.type === A.Instance && s.implementationType !== null) o = Rt(s.implementationType, r, Bt(e));
			else {
				var u = $e(t.serviceIdentifier);
				throw Error(Le + " " + u);
			}
			return typeof s.onActivation == "function" && (o = s.onActivation(t.parentContext, o)), c && (s.cache = o, s.activated = !0), l && e !== null && !e.has(s.id) && e.set(s.id, o), o;
		}
	};
};
function Vt(e) {
	return Bt(e.plan.rootRequest.requestScope)(e.plan.rootRequest);
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/syntax/constraint_helpers.js
var P = function(e, t) {
	var n = e.parentRequest;
	return n === null ? !1 : t(n) ? !0 : P(n, t);
}, Ht = function(e) {
	return function(t) {
		var n = function(n) {
			return n !== null && n.target !== null && n.target.matchesTag(e)(t);
		};
		return n.metaData = new M(e, t), n;
	};
}, Ut = Ht(E), Wt = function(e) {
	return function(t) {
		var n = null;
		return t !== null && (n = t.bindings[0], typeof e == "string" ? n.serviceIdentifier === e : e === t.bindings[0].implementationType);
	};
}, Gt = function() {
	function e(e) {
		this._binding = e;
	}
	return e.prototype.when = function(e) {
		return this._binding.constraint = e, new F(this._binding);
	}, e.prototype.whenTargetNamed = function(e) {
		return this._binding.constraint = Ut(e), new F(this._binding);
	}, e.prototype.whenTargetIsDefault = function() {
		return this._binding.constraint = function(e) {
			return e.target !== null && !e.target.isNamed() && !e.target.isTagged();
		}, new F(this._binding);
	}, e.prototype.whenTargetTagged = function(e, t) {
		return this._binding.constraint = Ht(e)(t), new F(this._binding);
	}, e.prototype.whenInjectedInto = function(e) {
		return this._binding.constraint = function(t) {
			return Wt(e)(t.parentRequest);
		}, new F(this._binding);
	}, e.prototype.whenParentNamed = function(e) {
		return this._binding.constraint = function(t) {
			return Ut(e)(t.parentRequest);
		}, new F(this._binding);
	}, e.prototype.whenParentTagged = function(e, t) {
		return this._binding.constraint = function(n) {
			return Ht(e)(t)(n.parentRequest);
		}, new F(this._binding);
	}, e.prototype.whenAnyAncestorIs = function(e) {
		return this._binding.constraint = function(t) {
			return P(t, Wt(e));
		}, new F(this._binding);
	}, e.prototype.whenNoAncestorIs = function(e) {
		return this._binding.constraint = function(t) {
			return !P(t, Wt(e));
		}, new F(this._binding);
	}, e.prototype.whenAnyAncestorNamed = function(e) {
		return this._binding.constraint = function(t) {
			return P(t, Ut(e));
		}, new F(this._binding);
	}, e.prototype.whenNoAncestorNamed = function(e) {
		return this._binding.constraint = function(t) {
			return !P(t, Ut(e));
		}, new F(this._binding);
	}, e.prototype.whenAnyAncestorTagged = function(e, t) {
		return this._binding.constraint = function(n) {
			return P(n, Ht(e)(t));
		}, new F(this._binding);
	}, e.prototype.whenNoAncestorTagged = function(e, t) {
		return this._binding.constraint = function(n) {
			return !P(n, Ht(e)(t));
		}, new F(this._binding);
	}, e.prototype.whenAnyAncestorMatches = function(e) {
		return this._binding.constraint = function(t) {
			return P(t, e);
		}, new F(this._binding);
	}, e.prototype.whenNoAncestorMatches = function(e) {
		return this._binding.constraint = function(t) {
			return !P(t, e);
		}, new F(this._binding);
	}, e;
}(), F = function() {
	function e(e) {
		this._binding = e;
	}
	return e.prototype.onActivation = function(e) {
		return this._binding.onActivation = e, new Gt(this._binding);
	}, e;
}(), Kt = function() {
	function e(e) {
		this._binding = e, this._bindingWhenSyntax = new Gt(this._binding), this._bindingOnSyntax = new F(this._binding);
	}
	return e.prototype.when = function(e) {
		return this._bindingWhenSyntax.when(e);
	}, e.prototype.whenTargetNamed = function(e) {
		return this._bindingWhenSyntax.whenTargetNamed(e);
	}, e.prototype.whenTargetIsDefault = function() {
		return this._bindingWhenSyntax.whenTargetIsDefault();
	}, e.prototype.whenTargetTagged = function(e, t) {
		return this._bindingWhenSyntax.whenTargetTagged(e, t);
	}, e.prototype.whenInjectedInto = function(e) {
		return this._bindingWhenSyntax.whenInjectedInto(e);
	}, e.prototype.whenParentNamed = function(e) {
		return this._bindingWhenSyntax.whenParentNamed(e);
	}, e.prototype.whenParentTagged = function(e, t) {
		return this._bindingWhenSyntax.whenParentTagged(e, t);
	}, e.prototype.whenAnyAncestorIs = function(e) {
		return this._bindingWhenSyntax.whenAnyAncestorIs(e);
	}, e.prototype.whenNoAncestorIs = function(e) {
		return this._bindingWhenSyntax.whenNoAncestorIs(e);
	}, e.prototype.whenAnyAncestorNamed = function(e) {
		return this._bindingWhenSyntax.whenAnyAncestorNamed(e);
	}, e.prototype.whenAnyAncestorTagged = function(e, t) {
		return this._bindingWhenSyntax.whenAnyAncestorTagged(e, t);
	}, e.prototype.whenNoAncestorNamed = function(e) {
		return this._bindingWhenSyntax.whenNoAncestorNamed(e);
	}, e.prototype.whenNoAncestorTagged = function(e, t) {
		return this._bindingWhenSyntax.whenNoAncestorTagged(e, t);
	}, e.prototype.whenAnyAncestorMatches = function(e) {
		return this._bindingWhenSyntax.whenAnyAncestorMatches(e);
	}, e.prototype.whenNoAncestorMatches = function(e) {
		return this._bindingWhenSyntax.whenNoAncestorMatches(e);
	}, e.prototype.onActivation = function(e) {
		return this._bindingOnSyntax.onActivation(e);
	}, e;
}(), qt = function() {
	function e(e) {
		this._binding = e;
	}
	return e.prototype.inRequestScope = function() {
		return this._binding.scope = k.Request, new Kt(this._binding);
	}, e.prototype.inSingletonScope = function() {
		return this._binding.scope = k.Singleton, new Kt(this._binding);
	}, e.prototype.inTransientScope = function() {
		return this._binding.scope = k.Transient, new Kt(this._binding);
	}, e;
}(), Jt = function() {
	function e(e) {
		this._binding = e, this._bindingWhenSyntax = new Gt(this._binding), this._bindingOnSyntax = new F(this._binding), this._bindingInSyntax = new qt(e);
	}
	return e.prototype.inRequestScope = function() {
		return this._bindingInSyntax.inRequestScope();
	}, e.prototype.inSingletonScope = function() {
		return this._bindingInSyntax.inSingletonScope();
	}, e.prototype.inTransientScope = function() {
		return this._bindingInSyntax.inTransientScope();
	}, e.prototype.when = function(e) {
		return this._bindingWhenSyntax.when(e);
	}, e.prototype.whenTargetNamed = function(e) {
		return this._bindingWhenSyntax.whenTargetNamed(e);
	}, e.prototype.whenTargetIsDefault = function() {
		return this._bindingWhenSyntax.whenTargetIsDefault();
	}, e.prototype.whenTargetTagged = function(e, t) {
		return this._bindingWhenSyntax.whenTargetTagged(e, t);
	}, e.prototype.whenInjectedInto = function(e) {
		return this._bindingWhenSyntax.whenInjectedInto(e);
	}, e.prototype.whenParentNamed = function(e) {
		return this._bindingWhenSyntax.whenParentNamed(e);
	}, e.prototype.whenParentTagged = function(e, t) {
		return this._bindingWhenSyntax.whenParentTagged(e, t);
	}, e.prototype.whenAnyAncestorIs = function(e) {
		return this._bindingWhenSyntax.whenAnyAncestorIs(e);
	}, e.prototype.whenNoAncestorIs = function(e) {
		return this._bindingWhenSyntax.whenNoAncestorIs(e);
	}, e.prototype.whenAnyAncestorNamed = function(e) {
		return this._bindingWhenSyntax.whenAnyAncestorNamed(e);
	}, e.prototype.whenAnyAncestorTagged = function(e, t) {
		return this._bindingWhenSyntax.whenAnyAncestorTagged(e, t);
	}, e.prototype.whenNoAncestorNamed = function(e) {
		return this._bindingWhenSyntax.whenNoAncestorNamed(e);
	}, e.prototype.whenNoAncestorTagged = function(e, t) {
		return this._bindingWhenSyntax.whenNoAncestorTagged(e, t);
	}, e.prototype.whenAnyAncestorMatches = function(e) {
		return this._bindingWhenSyntax.whenAnyAncestorMatches(e);
	}, e.prototype.whenNoAncestorMatches = function(e) {
		return this._bindingWhenSyntax.whenNoAncestorMatches(e);
	}, e.prototype.onActivation = function(e) {
		return this._bindingOnSyntax.onActivation(e);
	}, e;
}(), Yt = function() {
	function e(e) {
		this._binding = e;
	}
	return e.prototype.to = function(e) {
		return this._binding.type = A.Instance, this._binding.implementationType = e, new Jt(this._binding);
	}, e.prototype.toSelf = function() {
		if (typeof this._binding.serviceIdentifier != "function") throw Error("" + Ve);
		var e = this._binding.serviceIdentifier;
		return this.to(e);
	}, e.prototype.toConstantValue = function(e) {
		return this._binding.type = A.ConstantValue, this._binding.cache = e, this._binding.dynamicValue = null, this._binding.implementationType = null, this._binding.scope = k.Singleton, new Kt(this._binding);
	}, e.prototype.toDynamicValue = function(e) {
		return this._binding.type = A.DynamicValue, this._binding.cache = null, this._binding.dynamicValue = e, this._binding.implementationType = null, new Jt(this._binding);
	}, e.prototype.toConstructor = function(e) {
		return this._binding.type = A.Constructor, this._binding.implementationType = e, this._binding.scope = k.Singleton, new Kt(this._binding);
	}, e.prototype.toFactory = function(e) {
		return this._binding.type = A.Factory, this._binding.factory = e, this._binding.scope = k.Singleton, new Kt(this._binding);
	}, e.prototype.toFunction = function(e) {
		if (typeof e != "function") throw Error(Be);
		var t = this.toConstantValue(e);
		return this._binding.type = A.Function, this._binding.scope = k.Singleton, t;
	}, e.prototype.toAutoFactory = function(e) {
		return this._binding.type = A.Factory, this._binding.factory = function(t) {
			return function() {
				return t.container.get(e);
			};
		}, this._binding.scope = k.Singleton, new Kt(this._binding);
	}, e.prototype.toProvider = function(e) {
		return this._binding.type = A.Provider, this._binding.provider = e, this._binding.scope = k.Singleton, new Kt(this._binding);
	}, e.prototype.toService = function(e) {
		this.toDynamicValue(function(t) {
			return t.container.get(e);
		});
	}, e;
}(), Xt = function() {
	function e() {}
	return e.of = function(t, n) {
		var r = new e();
		return r.bindings = t, r.middleware = n, r;
	}, e;
}(), Zt = function() {
	function e() {
		this._map = /* @__PURE__ */ new Map();
	}
	return e.prototype.getMap = function() {
		return this._map;
	}, e.prototype.add = function(e, t) {
		if (e == null || t == null) throw Error(Oe);
		var n = this._map.get(e);
		n === void 0 ? this._map.set(e, [t]) : (n.push(t), this._map.set(e, n));
	}, e.prototype.get = function(e) {
		if (e == null) throw Error(Oe);
		var t = this._map.get(e);
		if (t !== void 0) return t;
		throw Error(ke);
	}, e.prototype.remove = function(e) {
		if (e == null) throw Error(Oe);
		if (!this._map.delete(e)) throw Error(ke);
	}, e.prototype.removeByCondition = function(e) {
		var t = this;
		this._map.forEach(function(n, r) {
			var i = n.filter(function(t) {
				return !e(t);
			});
			i.length > 0 ? t._map.set(r, i) : t._map.delete(r);
		});
	}, e.prototype.hasKey = function(e) {
		if (e == null) throw Error(Oe);
		return this._map.has(e);
	}, e.prototype.clone = function() {
		var t = new e();
		return this._map.forEach(function(e, n) {
			e.forEach(function(e) {
				return t.add(n, e.clone());
			});
		}), t;
	}, e.prototype.traverse = function(e) {
		this._map.forEach(function(t, n) {
			e(n, t);
		});
	}, e;
}(), Qt = function(e, t, n, r) {
	function i(e) {
		return e instanceof n ? e : new n(function(t) {
			t(e);
		});
	}
	return new (n ||= Promise)(function(n, a) {
		function o(e) {
			try {
				c(r.next(e));
			} catch (e) {
				a(e);
			}
		}
		function s(e) {
			try {
				c(r.throw(e));
			} catch (e) {
				a(e);
			}
		}
		function c(e) {
			e.done ? n(e.value) : i(e.value).then(o, s);
		}
		c((r = r.apply(e, t || [])).next());
	});
}, $t = function(e, t) {
	var n = {
		label: 0,
		sent: function() {
			if (a[0] & 1) throw a[1];
			return a[1];
		},
		trys: [],
		ops: []
	}, r, i, a, o = {
		next: s(0),
		throw: s(1),
		return: s(2)
	};
	return typeof Symbol == "function" && (o[Symbol.iterator] = function() {
		return this;
	}), o;
	function s(e) {
		return function(t) {
			return c([e, t]);
		};
	}
	function c(o) {
		if (r) throw TypeError("Generator is already executing.");
		for (; n;) try {
			if (r = 1, i && (a = o[0] & 2 ? i.return : o[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, o[1])).done) return a;
			switch (i = 0, a && (o = [o[0] & 2, a.value]), o[0]) {
				case 0:
				case 1:
					a = o;
					break;
				case 4: return n.label++, {
					value: o[1],
					done: !1
				};
				case 5:
					n.label++, i = o[1], o = [0];
					continue;
				case 7:
					o = n.ops.pop(), n.trys.pop();
					continue;
				default:
					if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (o[0] === 6 || o[0] === 2)) {
						n = 0;
						continue;
					}
					if (o[0] === 3 && (!a || o[1] > a[0] && o[1] < a[3])) {
						n.label = o[1];
						break;
					}
					if (o[0] === 6 && n.label < a[1]) {
						n.label = a[1], a = o;
						break;
					}
					if (a && n.label < a[2]) {
						n.label = a[2], n.ops.push(o);
						break;
					}
					a[2] && n.ops.pop(), n.trys.pop();
					continue;
			}
			o = t.call(e, n);
		} catch (e) {
			o = [6, e], i = 0;
		} finally {
			r = a = 0;
		}
		if (o[0] & 5) throw o[1];
		return {
			value: o[0] ? o[1] : void 0,
			done: !0
		};
	}
}, en = function(e, t) {
	for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
	return e;
}, tn = function() {
	function e(e) {
		this._appliedMiddleware = [];
		var t = e || {};
		if (typeof t != "object") throw Error("" + We);
		if (t.defaultScope === void 0) t.defaultScope = k.Transient;
		else if (t.defaultScope !== k.Singleton && t.defaultScope !== k.Transient && t.defaultScope !== k.Request) throw Error("" + Ge);
		if (t.autoBindInjectable === void 0) t.autoBindInjectable = !1;
		else if (typeof t.autoBindInjectable != "boolean") throw Error("" + Ke);
		if (t.skipBaseClassChecks === void 0) t.skipBaseClassChecks = !1;
		else if (typeof t.skipBaseClassChecks != "boolean") throw Error("" + qe);
		this.options = {
			autoBindInjectable: t.autoBindInjectable,
			defaultScope: t.defaultScope,
			skipBaseClassChecks: t.skipBaseClassChecks
		}, this.id = we(), this._bindingDictionary = new Zt(), this._snapshots = [], this._middleware = null, this.parent = null, this._metadataReader = new Xe();
	}
	return e.merge = function(t, n) {
		var r = [...arguments].slice(2), i = new e(), a = en([t, n], r).map(function(e) {
			return Et(e);
		}), o = Et(i);
		function s(e, t) {
			e.traverse(function(e, n) {
				n.forEach(function(e) {
					t.add(e.serviceIdentifier, e.clone());
				});
			});
		}
		return a.forEach(function(e) {
			s(e, o);
		}), i;
	}, e.prototype.load = function() {
		for (var e = [...arguments], t = this._getContainerModuleHelpersFactory(), n = 0, r = e; n < r.length; n++) {
			var i = r[n], a = t(i.id);
			i.registry(a.bindFunction, a.unbindFunction, a.isboundFunction, a.rebindFunction);
		}
	}, e.prototype.loadAsync = function() {
		var e = [...arguments];
		return Qt(this, void 0, void 0, function() {
			var t, n, r, i, a;
			return $t(this, function(o) {
				switch (o.label) {
					case 0: t = this._getContainerModuleHelpersFactory(), n = 0, r = e, o.label = 1;
					case 1: return n < r.length ? (i = r[n], a = t(i.id), [4, i.registry(a.bindFunction, a.unbindFunction, a.isboundFunction, a.rebindFunction)]) : [3, 4];
					case 2: o.sent(), o.label = 3;
					case 3: return n++, [3, 1];
					case 4: return [2];
				}
			});
		});
	}, e.prototype.unload = function() {
		for (var e = this, t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
		var r = function(e) {
			return function(t) {
				return t.moduleId === e;
			};
		};
		t.forEach(function(t) {
			var n = r(t.id);
			e._bindingDictionary.removeByCondition(n);
		});
	}, e.prototype.bind = function(e) {
		var t = new Te(e, this.options.defaultScope || k.Transient);
		return this._bindingDictionary.add(e, t), new Yt(t);
	}, e.prototype.rebind = function(e) {
		return this.unbind(e), this.bind(e);
	}, e.prototype.unbind = function(e) {
		try {
			this._bindingDictionary.remove(e);
		} catch {
			throw Error(je + " " + $e(e));
		}
	}, e.prototype.unbindAll = function() {
		this._bindingDictionary = new Zt();
	}, e.prototype.isBound = function(e) {
		var t = this._bindingDictionary.hasKey(e);
		return !t && this.parent && (t = this.parent.isBound(e)), t;
	}, e.prototype.isBoundNamed = function(e, t) {
		return this.isBoundTagged(e, E, t);
	}, e.prototype.isBoundTagged = function(e, t, n) {
		var r = !1;
		if (this._bindingDictionary.hasKey(e)) {
			var i = this._bindingDictionary.get(e), a = Nt(this, e, t, n);
			r = i.some(function(e) {
				return e.constraint(a);
			});
		}
		return !r && this.parent && (r = this.parent.isBoundTagged(e, t, n)), r;
	}, e.prototype.snapshot = function() {
		this._snapshots.push(Xt.of(this._bindingDictionary.clone(), this._middleware));
	}, e.prototype.restore = function() {
		var e = this._snapshots.pop();
		if (e === void 0) throw Error(Re);
		this._bindingDictionary = e.bindings, this._middleware = e.middleware;
	}, e.prototype.createChild = function(t) {
		var n = new e(t || this.options);
		return n.parent = this, n;
	}, e.prototype.applyMiddleware = function() {
		var e = [...arguments];
		this._appliedMiddleware = this._appliedMiddleware.concat(e);
		var t = this._middleware ? this._middleware : this._planAndResolve();
		this._middleware = e.reduce(function(e, t) {
			return t(e);
		}, t);
	}, e.prototype.applyCustomMetadataReader = function(e) {
		this._metadataReader = e;
	}, e.prototype.get = function(e) {
		return this._get(!1, !1, j.Variable, e);
	}, e.prototype.getTagged = function(e, t, n) {
		return this._get(!1, !1, j.Variable, e, t, n);
	}, e.prototype.getNamed = function(e, t) {
		return this.getTagged(e, E, t);
	}, e.prototype.getAll = function(e) {
		return this._get(!0, !0, j.Variable, e);
	}, e.prototype.getAllTagged = function(e, t, n) {
		return this._get(!1, !0, j.Variable, e, t, n);
	}, e.prototype.getAllNamed = function(e, t) {
		return this.getAllTagged(e, E, t);
	}, e.prototype.resolve = function(e) {
		var t = this.createChild();
		return t.bind(e).toSelf(), this._appliedMiddleware.forEach(function(e) {
			t.applyMiddleware(e);
		}), t.get(e);
	}, e.prototype._getContainerModuleHelpersFactory = function() {
		var e = this, t = function(e, t) {
			e._binding.moduleId = t;
		}, n = function(n) {
			return function(r) {
				var i = e.bind.bind(e)(r);
				return t(i, n), i;
			};
		}, r = function(t) {
			return function(t) {
				e.unbind.bind(e)(t);
			};
		}, i = function(t) {
			return function(t) {
				return e.isBound.bind(e)(t);
			};
		}, a = function(n) {
			return function(r) {
				var i = e.rebind.bind(e)(r);
				return t(i, n), i;
			};
		};
		return function(e) {
			return {
				bindFunction: n(e),
				isboundFunction: i(e),
				rebindFunction: a(e),
				unbindFunction: r(e)
			};
		};
	}, e.prototype._get = function(e, t, n, r, i, a) {
		var o = null, s = {
			avoidConstraints: e,
			contextInterceptor: function(e) {
				return e;
			},
			isMultiInject: t,
			key: i,
			serviceIdentifier: r,
			targetType: n,
			value: a
		};
		if (this._middleware) {
			if (o = this._middleware(s), o == null) throw Error(ze);
		} else o = this._planAndResolve()(s);
		return o;
	}, e.prototype._planAndResolve = function() {
		var e = this;
		return function(t) {
			var n = Mt(e._metadataReader, e, t.isMultiInject, t.targetType, t.serviceIdentifier, t.key, t.value, t.avoidConstraints);
			return n = t.contextInterceptor(n), Vt(n);
		};
	}, e;
}(), nn = function() {
	function e(e) {
		this.id = we(), this.registry = e;
	}
	return e;
}();
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/annotation/injectable.js
function rn() {
	return function(e) {
		if (Reflect.hasOwnMetadata("inversify:paramtypes", e)) throw Error(Ee);
		var t = Reflect.getMetadata("design:paramtypes", e) || [];
		return Reflect.defineMetadata(ye, t, e), e;
	};
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/annotation/optional.js
function an() {
	return function(e, t, n) {
		var r = new M(D, !0);
		typeof n == "number" ? ct(e, t, n, r) : lt(e, t, r);
	};
}
// ../../node_modules/.pnpm/inversify@5.1.1/node_modules/inversify/es/annotation/multi_inject.js
function on(e) {
	return function(t, n, r) {
		var i = new M(O, e);
		typeof r == "number" ? ct(t, n, r, i) : lt(t, n, i);
	};
}
// ../../packages/reactant-di/dist/esm/optional.js
function sn(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function cn(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function ln(e, t, n) {
	return t && cn(e.prototype, t), n && cn(e, n), e;
}
var un = Symbol("defaultUndefined"), dn = /*#__PURE__*/ function() {
	function e(t) {
		sn(this, e), this.identifier = t;
	}
	return ln(e, [{
		key: "key",
		get: function() {
			return un;
		}
	}]), e;
}();
// ../../packages/reactant-di/dist/esm/util.js
function fn(e, t) {
	"@swc/helpers - instanceof";
	return t != null && typeof Symbol < "u" && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t;
}
function pn(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
var mn = function(e) {
	return Reflect.getMetadata(e, Reflect) || /* @__PURE__ */ new Map();
}, hn = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : t, r = mn(e);
	r.set(n || t, t), Reflect.defineMetadata(e, r, Reflect);
}, gn, _n = function(e) {
	gn = e;
}, vn = function(e, t, n) {
	if (n === void 0) return t;
	var r = !0, i = !1, a = void 0;
	try {
		for (var o = gn[Symbol.iterator](), s; !(r = (s = o.next()).done); r = !0) {
			var c = s.value;
			if ((c === void 0 ? "undefined" : pn(c)) === "object") {
				var l = c.deps;
				if ((c.provide === e || c.useClass === e) && Array.isArray(l) && l[n] !== void 0) return fn(l[n], dn) ? l[n].key : l[n];
			}
		}
	} catch (e) {
		i = !0, a = e;
	} finally {
		try {
			!r && o.return != null && o.return();
		} finally {
			if (i) throw a;
		}
	}
	return t;
}, yn = function(e) {
	var t = !0, n = !1, r = void 0;
	try {
		for (var i = gn[Symbol.iterator](), a; !(t = (a = i.next()).done); t = !0) {
			var o = a.value, s = o.deps;
			if ((o === void 0 ? "undefined" : pn(o)) === "object" && Array.isArray(s) && (o.useClass || Object.keys(o).length === 2)) return !!s.filter(function(t) {
				return fn(t, dn) && t.identifier === e;
			}).length;
		}
	} catch (e) {
		n = !0, r = e;
	} finally {
		try {
			!t && i.return != null && i.return();
		} finally {
			if (n) throw r;
		}
	}
	return !1;
};
// ../../packages/reactant-di/dist/esm/middlewares/collector.js
function bn(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			bn(e, t, n[t]);
		});
	}
	return e;
}
function Sn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Cn(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Sn(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function wn(e, t) {
	t.has(e.serviceIdentifier) || t.set(e.serviceIdentifier, []);
	var n = e.childRequests.map(function(e) {
		return e.serviceIdentifier;
	});
	t.set(e.serviceIdentifier, n), e.childRequests.length !== 0 && e.childRequests.forEach(function(e) {
		wn(e, t);
	});
}
function Tn(e) {
	return function(t) {
		return function(n) {
			var r = n.contextInterceptor;
			return t(Cn(xn({}, n), { contextInterceptor: function(t) {
				return wn(t.plan.rootRequest, e), r(t);
			} }));
		};
	};
}
// ../../packages/reactant-di/dist/esm/constants.js
var I = {
	optional: "reactant:optional",
	provide: "reactant:provide",
	multiple: "reactant:multiple",
	lazy: "reactant:lazy",
	paramtypes: "design:paramtypes",
	inversifyParamtypes: "inversify:paramtypes",
	inversifyTagged: "inversify:tagged"
}, En = function(e) {
	return new pt(e);
};
// ../../packages/reactant-di/dist/esm/decorators/inject.js
function Dn(e, t) {
	"@swc/helpers - instanceof";
	return t != null && typeof Symbol < "u" && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t;
}
function On(e) {
	return function(t, n, r) {
		var i = Reflect.getMetadata(I.paramtypes, t)[r];
		N(mt(Dn(e, pt) ? e : En(e === void 0 ? function() {
			return vn(t, i, r);
		} : function() {
			return vn(t, e, r);
		})), t, r);
	};
}
// ../../packages/reactant-di/dist/esm/decorators/optional.js
function kn(e) {
	return function(t, n, r) {
		var i = Reflect.getMetadata(I.paramtypes, t);
		hn(I.optional, i[r], e), N(On(e), t, r), N(an(), t, r);
	};
}
// ../../packages/reactant-di/dist/esm/decorators/multiInject.js
function An(e) {
	return function(t, n, r) {
		var i = Reflect.getMetadata(I.paramtypes, t);
		hn(I.multiple, i?.[r], e), N(on(e), t, r);
	};
}
// ../../packages/reactant-di/dist/esm/decorators/multiOptional.js
function jn(e) {
	return function(t, n, r) {
		var i = Reflect.getMetadata(I.paramtypes, t);
		hn(I.optional, i?.[r], e), hn(I.multiple, i?.[r], e), N(An(e), t, r), N(an(), t, r);
	};
}
// ../../packages/reactant-di/dist/esm/decorators/injectable.js
function Mn() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
	return function(t) {
		var n = e.deps;
		return (n === void 0 ? [] : n).forEach(function(e, n) {
			if (typeof e == "function") N(On(e), t, n);
			else if (toString.call(e) === "[object Object]") {
				if (e.provide === void 0 || e.provide === null) throw Error(`@injectable ${e && JSON.stringify(e)} option error, please set a valid value for 'provide'`);
				e.optional && !e.multi ? N(kn(e.provide), t, n) : e.multi && !e.optional ? N(An(e.provide), t, n) : e.multi && e.optional ? N(jn(e.provide), t, n) : N(On(e.provide), t, n);
			} else throw Error(`@injectable ${e?.toString()} option error`);
		}), hn(I.provide, t, t), N(rn(), t), t;
	};
}
// ../../packages/reactant-di/dist/esm/moduleRef.js
function Nn(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Pn(e, t, n) {
	return t = In(t), zn(e, Rn() ? Reflect.construct(t, n || [], In(e).constructor) : t.apply(e, n));
}
function Fn(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function In(e) {
	return In = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, In(e);
}
function Ln(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && Bn(e, t);
}
function Rn() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (Rn = function() {
		return !!e;
	})();
}
function zn(e, t) {
	return t && (Vn(t) === "object" || typeof t == "function") ? t : Nn(e);
}
function Bn(e, t) {
	return Bn = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, Bn(e, t);
}
function Vn(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
var Hn = /*#__PURE__*/ function(e) {
	Ln(t, e);
	function t() {
		return Fn(this, t), Pn(this, t, arguments);
	}
	return t;
}(tn);
// ../../packages/reactant-di/dist/esm/createContainer.js
function Un(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Wn(e) {
	if (Array.isArray(e)) return e;
}
function Gn(e) {
	if (Array.isArray(e)) return Un(e);
}
function Kn(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function qn(e, t, n) {
	return t = Xn(t), rr(e, Qn() ? Reflect.construct(t, n || [], Xn(e).constructor) : t.apply(e, n));
}
function Jn(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Yn(e, t, n) {
	return Yn = typeof Reflect < "u" && Reflect.get ? Reflect.get : function(e, t, n) {
		var r = or(e, t);
		if (r) {
			var i = Object.getOwnPropertyDescriptor(r, t);
			return i.get ? i.get.call(n || e) : i.value;
		}
	}, Yn(e, t, n || e);
}
function Xn(e) {
	return Xn = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, Xn(e);
}
function Zn(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && ir(e, t);
}
function Qn() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (Qn = function() {
		return !!e;
	})();
}
function $n(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function er(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r = [], i = !0, a = !1, o, s;
		try {
			for (n = n.call(e); !(i = (o = n.next()).done) && (r.push(o.value), !(t && r.length === t)); i = !0);
		} catch (e) {
			a = !0, s = e;
		} finally {
			try {
				!i && n.return != null && n.return();
			} finally {
				if (a) throw s;
			}
		}
		return r;
	}
}
function tr() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function nr() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function rr(e, t) {
	return t && (cr(t) === "object" || typeof t == "function") ? t : Kn(e);
}
function ir(e, t) {
	return ir = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, ir(e, t);
}
function ar(e, t) {
	return Wn(e) || er(e, t) || lr(e, t) || tr();
}
function or(e, t) {
	for (; !Object.prototype.hasOwnProperty.call(e, t) && (e = Xn(e), e !== null););
	return e;
}
function sr(e) {
	return Gn(e) || $n(e) || lr(e) || nr();
}
function cr(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
function lr(e, t) {
	if (e) {
		if (typeof e == "string") return Un(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Un(e, t);
	}
}
var ur = /*#__PURE__*/ function(e) {
	Zn(t, e);
	function t() {
		return Jn(this, t), qn(this, t, arguments);
	}
	var n = t.prototype;
	return n.getConstructorMetadata = function(e) {
		return Yn(Xn(t.prototype), "getConstructorMetadata", this).call(this, e);
	}, t;
}(Xe);
function dr() {
	return new nn(function(e, t, n) {
		var r = mn(I.provide), i = mn(I.optional), a = !0, o = !1, s = void 0;
		try {
			for (var c = r[Symbol.iterator](), l; !(a = (l = c.next()).done); a = !0) {
				var u = ar(l.value, 2), d = u[0], f = u[1];
				i.has(d) && !yn(d) || n(d) || e(d).to(f);
			}
		} catch (e) {
			o = !0, s = e;
		} finally {
			try {
				!a && c.return != null && c.return();
			} finally {
				if (o) throw s;
			}
		}
	});
}
function fr(e) {
	return typeof e.useClass == "function";
}
function pr(e) {
	return typeof e.useFactory == "function";
}
function mr(e) {
	Reflect.getMetadata(I.inversifyParamtypes, e).forEach(function(t, n) {
		Reflect.getMetadata(I.inversifyTagged, e) && Reflect.getMetadata(I.inversifyTagged, e)[n] || On()(e, void 0, n);
	});
}
var hr = /*#__PURE__*/ function(e) {
	Zn(t, e);
	function t(e, n) {
		Jn(this, t);
		var r = qn(this, t, [e]);
		return r._serviceIdentifiers = n, r;
	}
	var n = t.prototype;
	return n.got = function(e) {
		try {
			return this._serviceIdentifiers.has(e) ? this.get(e) : void 0;
		} catch {
			return;
		}
	}, n.gotAll = function(e) {
		try {
			return this._serviceIdentifiers.has(e) ? this.getAll(e) : void 0;
		} catch {
			return;
		}
	}, t;
}(tn);
function gr(e, t) {
	var n = mn(I.provide), r = !0, i = !1, a = void 0;
	try {
		for (var o = function() {
			var t = c.value;
			if (typeof t == "function") n.has(t) || N(Mn(), t), mr(t), e.bind(t).toSelf();
			else if ((t === void 0 ? "undefined" : cr(t)) === "object") {
				if (fr(t)) n.has(t.useClass) || N(Mn(), t.useClass), mr(t.useClass), e.bind(t.provide).to(t.useClass);
				else if (Object.hasOwnProperty.call(t, "useValue")) e.bind(t.provide).toConstantValue(t.useValue);
				else if (pr(t)) e.bind(t.provide).toFactory(function(e) {
					var n, r = (t.deps || []).map(function(t) {
						var n = t.provide || t;
						if (!t.optional || e.container.isBound(t.provide)) return e.container.get(n);
					});
					return (n = t).useFactory.apply(n, sr(r));
				});
				else if (typeof t.provide == "function") n.has(t.provide) || N(Mn(), t.provide), mr(t.provide), e.bind(t.provide).toSelf();
				else throw Error(`${t} option error`);
			} else throw Error(`${t} option error`);
		}, s = t[Symbol.iterator](), c; !(r = (c = s.next()).done); r = !0) o();
	} catch (e) {
		i = !0, a = e;
	} finally {
		try {
			!r && s.return != null && s.return();
		} finally {
			if (i) throw a;
		}
	}
	e.load(dr());
}
function _r(e) {
	var t = e.ServiceIdentifiers, n = e.modules, r = n === void 0 ? [] : n, i = e.options;
	_n(r);
	var a = new hr(i, t);
	return a.applyCustomMetadataReader(new ur()), gr(a, r), a.applyMiddleware(Tn(t)), a.isBound(Hn) && a.unbind(Hn), a.bind(Hn).toConstantValue(a), a.bind(un).toConstantValue(void 0), a;
}
// ../../packages/reactant-module/dist/esm/core/view.js
function vr(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function yr(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function br(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
var xr = function e() {
	if (vr(this, e), typeof this.component != "function") throw Error(`'${Object.getPrototypeOf(this).constructor.name}' ViewModule 'component' property should be defined class 'method'.`);
	this.component = this.component.bind(this);
};
xr = yr([
	Mn(),
	br("design:type", Function),
	br("design:paramtypes", [])
], xr);
// ../../packages/reactant-module/dist/esm/constants/reduxKeys.js
var Sr = Symbol("store"), Cr = Symbol("loader"), wr = Symbol("subscriptions"), Tr = Symbol("unsubscriptions"), L = Symbol("state"), Er = Symbol("defaultState"), Dr = Symbol("signalMap"), Or = Symbol("enablePatches"), kr = Symbol("enableAutoComputed"), Ar = Symbol("enableAutoFreeze"), jr = Symbol("strict"), Mr = Symbol("enableInspector"), Nr = Symbol("checkAction"), Pr = "REACTANT_ACTION", Fr = Symbol("container"), Ir = Symbol("identifier"), Lr = Symbol("modules"), Rr = Symbol("name"), zr = Symbol("initState"), Br = Symbol("dynamicModules"), R = {
	Remove: "remove",
	Replace: "replace",
	Add: "add"
}, Vr = Symbol.for("__MUTATIVE_PROXY_DRAFT__"), Hr = Symbol("__MUTATIVE_RAW_RETURN_SYMBOL__"), Ur = Symbol.iterator, Wr = Object.getPrototypeOf(Object.getPrototypeOf([][Ur]())), z = {
	mutable: "mutable",
	immutable: "immutable"
}, Gr = {};
function B(e) {
	return e.copy ?? e.original;
}
function Kr(e) {
	return e.setMap ||= /* @__PURE__ */ new Map();
}
function qr(e, t) {
	let n = e.setMap && e.setMap.get(t);
	return n === void 0 ? t : n;
}
var Jr = Set.prototype.values;
function Yr(e) {
	return V(e) ? e.values() : Jr.call(e);
}
function V(e) {
	return !!H(e);
}
function H(e) {
	return typeof e == "object" ? e?.[Vr] : null;
}
function Xr(e) {
	e.finalities.revoke.length === 0 && H(e.proxy);
}
function Zr(e) {
	let t = H(e);
	return t ? t.operated ? t.copy : t.original : e;
}
function U(e, t) {
	if (!e || typeof e != "object") return !1;
	let n;
	return Object.getPrototypeOf(e) === Object.prototype || Array.isArray(e) || e instanceof Map || e instanceof Set || !!t?.mark && ((n = t.mark(e, z)) === z.immutable || typeof n == "function");
}
function Qr(e, t = []) {
	let n = e.parent;
	if (n) {
		let r = n.copy, i = e.key;
		if (n.type === 3) {
			if (n.assignedMap.size > 0) return null;
			let e = 0;
			for (let t of Yr(n.original)) {
				if (t === i) break;
				e += 1;
			}
			i = e;
		} else if ($r(r, i) !== e.proxy) return null;
		return t.push(i), Qr(n, t);
	}
	return t.reverse(), t;
}
function W(e) {
	return Array.isArray(e) ? 1 : e instanceof Map ? 2 : e instanceof Set ? 3 : 0;
}
function $r(e, t) {
	return W(e) === 2 ? e.get(t) : e[t];
}
function ei(e, t, n) {
	W(e) === 2 ? e.set(t, n) : e[t] = n;
}
function G(e, t) {
	return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function ti(e) {
	let t = e.revoke;
	for (; t.length > 0;) t.pop()();
}
function K(e, t) {
	return t ? e : [""].concat(e).map((e) => {
		let t = `${e}`;
		return t.indexOf("/") === -1 && t.indexOf("~") === -1 ? t : t.replace(/~/g, "~0").replace(/\//g, "~1");
	}).join("/");
}
function ni(e) {
	return Array.isArray(e) ? e : e.split("/").map((e) => e.replace(/~1/g, "/").replace(/~0/g, "~")).slice(1);
}
function ri(e, t) {
	return e instanceof Map ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t);
}
function ii(e, t) {
	if (t in e) {
		let n = Reflect.getPrototypeOf(e);
		for (; n;) {
			let e = Reflect.getOwnPropertyDescriptor(n, t);
			if (e) return e;
			n = Reflect.getPrototypeOf(n);
		}
	}
}
function ai(e) {
	return !Object.prototype.hasOwnProperty.call(e, "constructor") && !Object.prototype.hasOwnProperty.call(e, Symbol.isConcatSpreadable) && Object.getPrototypeOf(e) === Array.prototype;
}
function oi(e) {
	return Object.getPrototypeOf(e) === Set.prototype;
}
function si(e) {
	return Object.getPrototypeOf(e) === Map.prototype;
}
function q(e, ...t) {
	throw Error(`Minified Mutative error #${e}; visit https://mutative.js.org/docs/extra-topics/errors`);
}
function ci(e) {
	let t = Object.create(Object.getPrototypeOf(e));
	return Reflect.ownKeys(e).forEach((n) => {
		let r = Reflect.getOwnPropertyDescriptor(e, n);
		n !== "__proto__" && r.enumerable && r.configurable && r.writable ? t[n] = e[n] : (r.writable || (r.writable = !0, r.configurable = !0), (r.get || r.set) && (r = {
			configurable: !0,
			writable: !0,
			enumerable: r.enumerable,
			value: e[n]
		}), Reflect.defineProperty(t, n, r));
	}), t;
}
var li = Object.prototype.propertyIsEnumerable, ui = 128;
function di(e) {
	let t = Object.keys(e);
	if (t.length <= ui) return { ...e };
	let n = {};
	n.a = 1, n.b = 1, delete n.a, delete n.b;
	for (let r = 0; r < t.length; r += 1) {
		let i = t[r];
		i === "__proto__" ? Object.defineProperty(n, i, {
			value: e[i],
			writable: !0,
			enumerable: !0,
			configurable: !0
		}) : n[i] = e[i];
	}
	let r = Object.getOwnPropertySymbols(e);
	for (let t = 0; t < r.length; t += 1) {
		let i = r[t];
		li.call(e, i) && (n[i] = e[i]);
	}
	return n;
}
function fi(e) {
	let t = Array.prototype.concat.call(e);
	return t.length === 1 && t[0] === e ? Array.prototype.slice.call(e) : t;
}
var pi = Array.prototype[Symbol.iterator], mi = Object.getPrototypeOf(pi.call([])), hi = mi.next;
function gi(e) {
	return ai(e) && !Object.prototype.hasOwnProperty.call(e, Symbol.iterator) && Array.prototype[Symbol.iterator] === pi && mi.next === hi && !Array.prototype.includes.call(e, void 0) ? [...e] : fi(e);
}
function _i(e, t) {
	let n;
	if (Array.isArray(e)) return t?.enableAutoFreeze && !Object.isExtensible(e) ? gi(e) : fi(e);
	if (e instanceof Set) {
		if (!oi(e)) {
			let t = new (Object.getPrototypeOf(e)).constructor(e.values());
			Set.prototype.clear.call(t);
			for (let n of Yr(e)) Set.prototype.add.call(t, n);
			return t;
		}
		return !V(e) && Set.prototype.difference ? Set.prototype.difference.call(e, /* @__PURE__ */ new Set()) : new Set(e.values());
	}
	if (e instanceof Map) return si(e) ? new Map(e) : new (Object.getPrototypeOf(e)).constructor(e);
	if (t?.mark && (n = t.mark(e, z), n !== void 0) && n !== z.mutable) {
		if (n === z.immutable) return ci(e);
		if (typeof n == "function") return n();
		q(9, n);
	} else if (typeof e == "object" && Object.getPrototypeOf(e) === Object.prototype) return di(e);
	else q(10);
}
function J(e) {
	e.copy ||= _i(e.original, e.options);
}
function vi(e) {
	if (!U(e)) return Zr(e);
	if (Array.isArray(e)) return e.map(vi);
	if (e instanceof Map) {
		let t = Array.from(e.entries()).map(([e, t]) => [e, vi(t)]);
		return si(e) ? new Map(t) : new (Object.getPrototypeOf(e)).constructor(t);
	}
	if (e instanceof Set) {
		let t = Array.from(e).map(vi);
		return oi(e) ? new Set(t) : new (Object.getPrototypeOf(e)).constructor(t);
	}
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		typeof n == "object" && n && (t[e] = vi(n));
	}
	let n = Object.getOwnPropertySymbols(t);
	for (let e = 0; e < n.length; e += 1) {
		let r = t[n[e]];
		typeof r == "object" && r && (t[n[e]] = vi(r));
	}
	return t;
}
function Y(e) {
	e.assignedMap = e.assignedMap ?? /* @__PURE__ */ new Map(), e.operated || (e.operated = !0, e.parent && Y(e.parent));
}
function yi() {
	q(11);
}
function bi(e) {
	return e && typeof e == "object" && !Object.isFrozen(e);
}
function xi(e, t, n, r) {
	if (!(Object.isFrozen(e) || V(e))) switch (W(e)) {
		case 2:
			e.set = e.clear = e.delete = yi, Object.freeze(e);
			for (let [t, i] of e) bi(t) && xi(t, t, n, r), bi(i) && xi(i, t, n, r);
			break;
		case 3:
			e.add = e.clear = e.delete = yi, Object.freeze(e);
			for (let t of e) bi(t) && xi(t, t, n, r);
			break;
		case 1:
			Object.freeze(e);
			let t = 0;
			for (let i of e) bi(i) && xi(i, t, n, r), t += 1;
			break;
		default: Object.freeze(e), Object.keys(e).forEach((t) => {
			let i = e[t];
			bi(i) && xi(i, t, n, r);
		});
	}
}
function Si(e, t) {
	let n = W(e);
	if (n === 0) Reflect.ownKeys(e).forEach((n) => {
		t(n, e[n], e);
	});
	else if (n === 1) {
		let n = 0;
		for (let r of e) t(n, r, e), n += 1;
	} else e.forEach((n, r) => t(r, n, e));
}
function Ci(e, t, n) {
	if (V(e) || !U(e, n) || t.has(e) || Object.isFrozen(e)) return;
	let r = e instanceof Set, i = r ? /* @__PURE__ */ new Map() : void 0;
	if (t.add(e), Si(e, (a, o) => {
		if (V(o)) {
			let t = H(o), n = t.assignedMap?.size || t.operated ? t.copy : t.original;
			ei(r ? i : e, a, n);
		} else Ci(o, t, n);
	}), i) {
		let t = e, n = Array.from(t);
		t.clear(), n.forEach((e) => {
			t.add(i.has(e) ? i.get(e) : e);
		});
	}
}
function wi(e, t) {
	let n = e.type === 3 ? e.setMap : e.copy;
	e.finalities.revoke.length > 1 && e.assignedMap.get(t) && n && Ci($r(n, t), e.finalities.handledSet, e.options);
}
function Ti(e, t) {
	let n = e.setMap;
	if (!n || !e.operated) return;
	let r = n.items;
	if (!r) {
		if (t) return;
		let i = e.assignedMap.size === 0;
		if (!i) {
			for (let [e, t] of n) if (Zr(t) !== e) {
				i = !0;
				break;
			}
		}
		if (!i) return;
		r = n.items = Array.from(Yr(e.copy));
	}
	let i = e.copy;
	i.clear(), r.forEach((e) => {
		let t = n.get(e);
		i.add(t === void 0 ? e : Zr(t));
	});
}
function Ei(e, t, n, r) {
	if (e.operated && (e.arrayState !== null && e.arrayState.relocated || e.assignedMap !== void 0 && e.assignedMap.size > 0) && !e.finalized) {
		if (n && r) {
			let i = Qr(e);
			i && t(e, i, n, r);
		}
		e.finalized = !0;
	}
}
function Di(e, t, n, r) {
	let i = e.parent;
	if (Ti(e), i) {
		let a = i.type, o = a === 3 ? i.setMap : i.copy, s = e.key, c = a === 3 || a === 2, l = c ? o.get(s) : o[s], u = l === e.proxy ? e : H(l);
		if (u) {
			let i = u.operated ? u.copy : u.original;
			u === e ? Ei(e, t, n, r) : u.finalities === e.finalities && Ti(u), c ? o.set(s, i) : o[s] = i;
		}
	} else Ei(e, t, n, r);
	let a = e.callbacks;
	if (a) for (let e = 0; e < a.length; e += 1) a[e](n, r);
}
function Oi(e, t, n) {
	let r = H(n);
	r ? (r.callbacks ||= [], r.callbacks.push(() => {
		let i = e.type === 3 ? e.setMap : e.copy;
		if (G($r(i, t), n)) {
			let n = r.operated ? r.copy : r.original;
			r.finalities !== e.finalities && Ti(e, !0), ei(i, t, n);
		}
	}), e.options.enableAutoFreeze && r.finalities !== e.finalities && (e.options.enableAutoFreeze = !1)) : U(n, e.options) && e.finalities.draft.push(() => {
		G($r(e.type === 3 ? e.setMap : e.copy, t), n) && wi(e, t);
	});
}
var ki = (e, t, n = !1) => {
	typeof e == "object" && e && (!U(e, t) || n) && q(8);
}, Ai = (e) => !!e.strict && !0;
function ji(e, t) {
	var n;
	let r = B(e).get(t), i = (n = e.options).mark?.call(n, r, z) === z.mutable;
	if (e.options.strict && ki(r, e.options, i), i || e.finalized || !U(r, e.options) || r !== e.original.get(t)) return r;
	let a = Gr.createDraft(r, e, t, e.finalities, e.options);
	return J(e), e.copy.set(t, a), a;
}
var Mi = {
	get size() {
		return B(H(this)).size;
	},
	has(e) {
		return B(H(this)).has(e);
	},
	set(e, t) {
		let n = H(this), r = B(n);
		return r.has(e) && G(r.get(e), t) || (J(n), Y(n), n.assignedMap.set(e, !0), n.copy.set(e, t), Oi(n, e, t)), this;
	},
	delete(e) {
		if (!this.has(e)) return !1;
		let t = H(this);
		return J(t), Y(t), t.original.has(e) ? t.assignedMap.set(e, !1) : t.assignedMap.delete(e), t.copy.delete(e), !0;
	},
	clear() {
		let e = H(this);
		if (this.size) {
			J(e), Y(e), e.assignedMap = /* @__PURE__ */ new Map();
			for (let [t] of e.original) e.assignedMap.set(t, !1);
			e.copy.clear();
		}
	},
	forEach(e, t) {
		let n = H(this);
		B(n).forEach((r, i) => {
			Xr(n), e.call(t, ji(n, i), i, this);
		});
	},
	get(e) {
		return ji(H(this), e);
	},
	keys() {
		return B(H(this)).keys();
	},
	values() {
		let e = H(this), t = this.keys();
		return {
			__proto__: Wr,
			next: () => {
				let n = t.next();
				return n.done ? n : (Xr(e), {
					done: !1,
					value: ji(e, n.value)
				});
			}
		};
	},
	entries() {
		let e = H(this), t = this.keys();
		return {
			__proto__: Wr,
			next: () => {
				let n = t.next();
				return n.done ? n : (Xr(e), {
					done: !1,
					value: [n.value, ji(e, n.value)]
				});
			}
		};
	},
	[Ur]() {
		return this.entries();
	}
}, Ni = Reflect.ownKeys(Mi), Pi = (e, t, n) => () => {
	var r;
	let i = t.next();
	if (i.done) return i;
	Xr(e);
	let a = i.value, o = qr(e, a), s = H(o), c = (r = e.options).mark?.call(r, o, z) === z.mutable;
	if (e.options.strict && ki(a, e.options, c), !c && !s && o === a && U(a, e.options) && !e.finalized && e.original.has(a)) {
		let t = Gr.createDraft(a, e, a, e.finalities, e.options);
		Kr(e).set(a, t), o = t;
	} else s && (o = s.proxy);
	return {
		done: !1,
		value: n ? o : [o, o]
	};
}, Fi = {
	get size() {
		return B(H(this)).size;
	},
	has(e) {
		let t = B(H(this)), n;
		return t.has(e) || !!(n = H(e)) && t.has(n.original);
	},
	add(e) {
		let t = H(this);
		return this.has(e) || (J(t), Y(t), t.assignedMap.set(e, !0), t.copy.add(e), e && typeof e == "object" && Kr(t).set(e, e), Oi(t, e, e)), this;
	},
	delete(e) {
		if (!this.has(e)) return !1;
		let t = H(this);
		J(t), Y(t);
		let n = t.copy, r = H(e), i = r && n.has(r.original) ? r.original : e;
		return r && i === e ? t.assignedMap.delete(e) : t.assignedMap.set(i, !1), t.setMap && t.setMap.delete(i), n.delete(i);
	},
	clear() {
		if (!this.size) return;
		let e = H(this);
		J(e), Y(e);
		for (let t of e.original) e.assignedMap.set(t, !1);
		e.setMap && e.setMap.clear(), e.copy.clear();
	},
	values() {
		let e = H(this);
		return J(e), {
			__proto__: Wr,
			next: Pi(e, Yr(e.copy), !0)
		};
	},
	entries() {
		let e = H(this);
		return J(e), {
			__proto__: Wr,
			next: Pi(e, Yr(e.copy), !1)
		};
	},
	keys() {
		return this.values();
	},
	[Ur]() {
		return this.values();
	},
	forEach(e, t) {
		let n = this.values(), r = n.next();
		for (; !r.done;) e.call(t, r.value, r.value, this), r = n.next();
	}
};
"difference" in Set.prototype && [
	"intersection",
	"union",
	"difference",
	"symmetricDifference",
	"isSubsetOf",
	"isSupersetOf",
	"isDisjointFrom"
].forEach((e) => {
	Fi[e] = function(t) {
		return Set.prototype[e].call(new Set(this.values()), t);
	};
});
var Ii = Reflect.ownKeys(Fi), X = Array.prototype, Li = X.includes, Ri = Object.prototype.hasOwnProperty, zi = null, Bi = null, Vi = /* @__PURE__ */ new WeakSet();
function Hi(e) {
	let t = e.proxy;
	t !== zi && (Bi !== null && Bi.length > 0 && Vi.add(zi), e.finalities.scoped ? (zi = t, Bi = e.finalities.revoke) : (Vi.add(t), zi = null, Bi = null));
}
function Ui(e) {
	Bi === e && (zi = null, Bi = null);
}
function Wi(e) {
	return typeof e == "object" && !!e || typeof e == "function";
}
function Gi(e) {
	if (e !== zi && !Vi.has(e)) return null;
	let t = e[Vr];
	return !t.finalized && !t.options.mark && ai(t.original) ? t : null;
}
var Ki = (e) => Math.trunc(+e) || 0;
function qi(e, t, n) {
	if (e === void 0) return n;
	let r = Ki(e);
	return r < 0 ? Math.max(t + r, 0) : Math.min(r, t);
}
function Ji(e) {
	return e.arrayState ??= {
		relocated: !1,
		diffStart: 0,
		diffEnd: 0,
		baseRefs: null,
		delta: 0,
		lookups: 0,
		inert: null,
		dense: null
	};
}
function Yi(e) {
	if (!Li.call(e, void 0)) return !1;
	for (let t = 0; t < e.length; t += 1) if (!(t in e)) return !0;
	return !1;
}
function Xi(e) {
	let t = Ji(e), n = t.dense;
	return n === null && (n = t.dense = !Yi(B(e))), n;
}
function Zi(e) {
	let t = Ji(e), n = t.baseRefs;
	if (n === null) {
		n = t.baseRefs = /* @__PURE__ */ new Map();
		let r = e.original;
		for (let e = 0; e < r.length; e += 1) n.set(r[e], e);
	}
	return n;
}
function Qi(e, t, n) {
	let r = Ji(e);
	if (r.baseRefs === null && r.lookups < 8) {
		r.lookups += 1;
		let i = e.original, a = +n + r.delta;
		if (!(a >= 0 && i[a] === t)) return a = X.lastIndexOf.call(i, t), a === -1 ? void 0 : a;
		let o = 1;
		for (let e, n = 0; (e = X.indexOf.call(i, t, a + o)) !== -1;) a = e, ++n > 16 && (o *= 2);
		return o > 1 ? X.lastIndexOf.call(i, t, a + o - 1) : a;
	}
	return Zi(e).get(t);
}
function $i(e, t, n) {
	if (e.original[n] === t) return n;
	let r = e.arrayState;
	if (r === null || !r.relocated || e.assignedMap.get(String(n))) return -1;
	let i = Qi(e, t, n);
	return i === void 0 ? -1 : i;
}
function ea(e, t) {
	return e.child !== null && e.childKey === String(t) ? e.child : e.children?.[t];
}
function ta(e, t, n) {
	e.child === null ? (e.child = n, e.childKey = String(t)) : (e.children ??= [])[t] = n;
}
function na(e, t, n) {
	let r = String(t), i = e.arrayState;
	i !== null && Wi(n) && (i.inert = null);
	let a = e.original;
	Ri.call(a, t) && G(n, a[t]) || (e.assignedMap.set(r, !0), typeof n == "object" && n && Oi(e, r, n));
}
function ra(e) {
	let t = Ji(e), n = t.inert;
	if (n === null) {
		let r = B(e);
		n = !0;
		for (let e = 0; e < r.length; e += 1) if (Wi(r[e])) {
			n = !1;
			break;
		}
		t.inert = n;
	}
	return n;
}
function ia(e, t, n) {
	let r = Ji(e);
	r.diffEnd > r.diffStart ? (r.diffStart = Math.min(r.diffStart, t), r.diffEnd = Math.max(r.diffEnd, n)) : (r.diffStart = t, r.diffEnd = n), r.relocated = !0;
}
function aa(e, t) {
	let n = e.arrayState;
	n !== null && (n.dense = null);
	let r = Math.min(e.copy.length, e.original.length);
	t < r && ia(e, t, r);
}
function oa(e, t, n, r, i) {
	var a;
	ia(e, n, r), e.arrayState.delta = i;
	let o = e.copy, s = [];
	e.child !== null && s.push([Number(e.childKey), e.child]), (a = e.children) == null || a.forEach((e, t) => {
		s.push([t, e]);
	}), e.child = null, e.childKey = null, e.children = void 0;
	for (let n = 0; n < s.length; n += 1) {
		let [r, i] = s[n], a = t(r);
		a >= 0 && (ta(e, a, i), a !== r && Oi(e, String(a), i));
	}
	let c = e.assignedMap, l = [];
	c.forEach((e, t) => {
		t !== "length" && l.push([t, e]);
	});
	for (let e = 0; e < l.length; e += 1) c.delete(l[e][0]);
	for (let n = 0; n < l.length; n += 1) {
		let [r, i] = l[n], a = Number(r), s = t(a);
		s >= 0 && (i && s !== a ? na(e, s, o[s]) : c.set(String(s), i));
	}
}
function sa(e, t) {
	let n = B(e)[t];
	return typeof n != "object" || !n ? -1 : ea(e, t) === n ? n : U(n, e.options) ? $i(e, n, t) : -1;
}
function ca(e, t, n) {
	return typeof n == "number" ? n < 0 ? t : (J(e), Gr.createDraft(t, e, n, e.finalities, e.options)) : n;
}
function la(e) {
	return J(e), Y(e), e.copy;
}
function ua(e, t) {
	let n = X[e];
	return function(...e) {
		let r = Gi(this);
		return r === null || Ai(r.options) && !ra(r) ? n.apply(this, e) : t(r, this, e, n);
	};
}
function da(e, t, n) {
	return ea(e, n) !== t && $i(e, t, n) !== -1;
}
function fa(e, t, n) {
	return typeof t == "object" && !!t && t !== e.original[n] && $i(e, t, n) !== -1;
}
function pa(e) {
	let t = X[e], n = e === "lastIndexOf", r = n ? X.lastIndexOf : X.indexOf;
	return ua(e, (i, a, o, s) => {
		let c = B(i);
		if (c.length === 0) return e !== "includes" && -1;
		if (Wi(o[1])) return s.apply(a, o);
		let l = o[0];
		if (typeof l != "object" || !l) return t.apply(c, o);
		let u = o.length > 1 ? r.call(c, l, o[1]) : r.call(c, l);
		for (; u !== -1;) {
			if (!Ri.call(c, u)) return s.apply(a, o);
			if (!da(i, l, u)) break;
			if (!Xi(i)) return s.apply(a, o);
			if (!U(l, i.options)) break;
			u = n ? u === 0 ? -1 : r.call(c, l, u - 1) : r.call(c, l, u + 1);
		}
		return e === "includes" ? u !== -1 : u;
	});
}
var ma = Object.assign(Object.create(null), {
	indexOf: pa("indexOf"),
	lastIndexOf: pa("lastIndexOf"),
	includes: pa("includes"),
	join: ua("join", (e, t, n) => X.join.call(Wi(n[0]) || !ra(e) ? t : B(e), n[0])),
	shift: ua("shift", (e, t, n, r) => {
		if (B(e).length === 0) return;
		if (!Xi(e)) return r.apply(t, n);
		let i = sa(e, 0), a = la(e), o = X.shift.call(a);
		return oa(e, (e) => e - 1, 0, a.length + 1, 1), ca(e, o, i);
	}),
	unshift: ua("unshift", (e, t, n, r) => {
		let i = n.length;
		if (i === 0) return B(e).length;
		if (!Xi(e)) return r.apply(t, n);
		let a = la(e);
		X.unshift.apply(a, n), oa(e, (e) => e + i, 0, a.length, -i);
		for (let t = 0; t < i; t += 1) na(e, t, n[t]);
		return a.length;
	}),
	splice: ua("splice", (e, t, n, r) => {
		if (Wi(n[0]) || Wi(n[1])) return r.apply(t, n);
		let i = B(e).length, a = qi(n[0], i, 0), o = n.length === 0 ? 0 : n.length === 1 ? i - a : Math.min(Math.max(Ki(n[1]), 0), i - a), s = Math.max(n.length - 2, 0);
		if (o === 0 && s === 0) return r.apply(t, n);
		let c = B(e);
		if (o === s) {
			let i = !0;
			for (let o = 0; i && o < s; o += 1) {
				let s = a + o, l = c[s], u = n[o + 2];
				if (!G(u, l)) {
					if (typeof l != "object" || !l || Ri.call(c, s) && da(e, l, s)) i = !1;
					else if (ea(e, s) === l) i = G(u, H(l).original);
					else return r.apply(t, n);
				}
			}
			if (i) return r.apply(t, n);
		}
		if (!Xi(e)) return r.apply(t, n);
		let l = [];
		for (let t = 0; t < o; t += 1) l.push(sa(e, a + t));
		let u = la(e), d = [a, o];
		for (let e = 2; e < n.length; e += 1) d.push(n[e]);
		let f = X.splice.apply(u, d);
		oa(e, (e) => e < a ? e : e < a + o ? -1 : e - o + s, a, o === s ? a + o : Math.max(i, u.length), o - s);
		for (let t = 0; t < s; t += 1) na(e, a + t, n[t + 2]);
		for (let t = 0; t < f.length; t += 1) f[t] = ca(e, f[t], l[t]);
		return f;
	}),
	sort: ua("sort", (e, t, [n], r) => {
		if (n !== void 0 && typeof n != "function" || !ra(e) || !Xi(e)) return r.call(t, n);
		let i = B(e), a = i.length, o = Array(a);
		for (let e = 0; e < a; e += 1) o[e] = i[e];
		X.sort.call(o, n);
		let s = !1;
		for (let e = 0; e < a; e += 1) if (!G(o[e], i[e])) {
			s = !0;
			break;
		}
		let c = s ? la(e) : e.copy;
		if (c !== null) for (let e = 0; e < a; e += 1) c[e] = o[e];
		return s && ia(e, 0, a), t;
	}),
	reverse: ua("reverse", (e, t, n, r) => {
		let i = B(e), a = i.length;
		if (a < 2) return t;
		if (!Xi(e)) return r.apply(t, n);
		let o = e.assignedMap, s = o !== void 0 && o.size > 0;
		for (let e = 0, t = a - 1; !s && e < t; e += 1, --t) s = !G(i[e], i[t]);
		return s && (X.reverse.call(la(e)), oa(e, (e) => a - 1 - e, 0, a)), t;
	})
});
function ha(e, t, n) {
	let r = !!e?.options.enableAutoFreeze, i = (t, n) => Si(t, (t, a, o) => {
		let s = H(a);
		if (s && e && s.finalities === e.finalities) {
			let e = s.original;
			if (o instanceof Set) {
				let n = Array.from(o);
				o.clear(), n.forEach((n) => o.add(t === n ? e : n));
			} else ei(o, t, e);
		} else typeof a == "object" && a && (r && Object.isFrozen(a) || i(a, n));
	});
	r && Object.isFrozen(t) || i(t);
}
function ga(e, t) {
	let n = H(e), r = n ? n.options : t;
	if (!U(e, r)) return e;
	let i = W(e);
	if (n && !n.operated) return n.original;
	let a = i === 1 && n && !Ai(n.options) ? n : null, o, s = !1;
	function c() {
		o = i === 2 ? si(e) ? new Map(e) : new (Object.getPrototypeOf(e)).constructor(e) : i === 3 ? n ? Array.from(Yr(B(n)), (e) => qr(n, e)) : Array.from(e) : _i(a ? B(a) : e, r);
	}
	if (n) {
		let e = n.finalized;
		n.finalized = !0;
		try {
			c();
		} finally {
			n.finalized = e;
		}
	} else i === 3 ? c() : o = e;
	if (Si(o, (t, i) => {
		if (n && (G($r(n.original, t), i) || a && !V(i) && (typeof i != "object" || !(a.assignedMap.size && a.assignedMap.get(String(t)))))) return;
		let l = ga(i, r);
		l !== i && (s = !0, o === e && c(), ei(o, t, l));
	}), i === 3) {
		if (!n && !s) return e;
		let t = n?.original ?? e;
		return oi(t) ? new Set(o) : new (Object.getPrototypeOf(t)).constructor(o);
	}
	return o;
}
function _a(e) {
	return V(e) || q(7, e), ga(e);
}
function va(e) {
	let t = H(e);
	return t ? t.operated ? _a(e) : t.original : e;
}
var ya = Object.prototype.hasOwnProperty, ba = 65536;
function xa(e, t, n, r, i, a) {
	let o = (t) => i.push({
		op: R.Replace,
		path: K(r.concat([t]), a),
		value: va(e[t])
	});
	if (n !== null) {
		for (let r = 0; r < n.length; r += 1) {
			let i = n[r];
			i >= t && i < e.length && ya.call(e, i) && o(i);
		}
		return;
	}
	let s = t, c = 0;
	for (; s < e.length && c <= ba;) ya.call(e, s) ? o(s) : c += 1, s += 1;
	if (s !== e.length) for (let t of Object.getOwnPropertyNames(e)) {
		let n = Number(t);
		Number.isInteger(n) && n >= s && n < e.length && String(n) === t && o(n);
	}
}
function Sa(e, t, n, r, i, a, o, s) {
	let c = K(i.concat(["length"]), o), l = Math.min(n, t.length);
	if (s) e.length > l && a.push({
		op: R.Replace,
		path: c,
		value: l
	});
	else for (let t = e.length - 1; t >= l; --t) a.push({
		op: R.Remove,
		path: K(i.concat([t]), o)
	});
	t.length <= l || (a.push({
		op: R.Replace,
		path: c,
		value: t.length
	}), xa(t, l, r, i, a, o));
}
function Ca(e, t, n, r, i) {
	let { original: a, assignedMap: o, options: s } = e, c = e.copy, { arrayLengthAssignment: l = !0 } = s.enablePatches, u = c.length < a.length;
	u && ([a, c] = [c, a], [n, r] = [r, n]);
	let d = e.arrayState, f = d === null ? 0 : d.diffStart, p = d === null ? 0 : d.diffEnd, m = [];
	o.forEach((e, t) => {
		if (e && t !== "length") {
			let e = Number(t);
			(e < f || e >= p) && m.push(e);
		}
	}), m.sort((e, t) => e - t);
	let h = [], g = 0;
	for (; g < m.length && m[g] < f; g += 1) h.push(m[g]);
	for (let e = f; e < p; e += 1) h.push(e);
	for (; g < m.length; g += 1) h.push(m[g]);
	let _ = -1, v = -1;
	for (let e = 0; e < h.length; e += 1) {
		let o = h[e];
		if (o >= a.length) break;
		let s = c[o], l = a[o], u = !0, d = !0;
		if ((s === void 0 || l === void 0) && (u = ya.call(c, o), d = ya.call(a, o)), u !== d || !G(s, l)) {
			let e = K(t.concat([o]), i);
			if (_ === -1 && (u ? n.push({
				op: R.Replace,
				path: e,
				value: va(s)
			}) : _ = o), v === -1 && (d ? r.push({
				op: R.Replace,
				path: e,
				value: va(l)
			}) : v = o), _ !== -1 && v !== -1) break;
		}
	}
	if (_ === -1) for (let e = a.length; e < c.length; e += 1) {
		let r = c[e];
		if (r === void 0 && !ya.call(c, e)) {
			_ = e;
			break;
		}
		let a = K(t.concat([e]), i);
		n.push({
			op: R.Add,
			path: a,
			value: va(r)
		});
	}
	if (_ !== -1 && Sa(a, c, _, u || _ < a.length ? null : h, t, n, i, l), v !== -1) Sa(c, a, v, null, t, r, i, l);
	else if (a.length < c.length) {
		if (l) {
			let e = K(t.concat(["length"]), i);
			r.push({
				op: R.Replace,
				path: e,
				value: a.length
			});
		} else for (let e = c.length; a.length < e; --e) {
			let n = K(t.concat([e - 1]), i);
			r.push({
				op: R.Remove,
				path: n
			});
		}
	}
}
function wa({ original: e, copy: t, assignedMap: n }, r, i, a, o) {
	n.forEach((n, s) => {
		let c = $r(e, s), l = va($r(t, s)), u = n ? ri(e, s) ? R.Replace : R.Add : R.Remove;
		if (G(c, l) && u === R.Replace) return;
		let d = K(r.concat([s]), o);
		i.push(u === R.Remove ? {
			op: u,
			path: d
		} : {
			op: u,
			path: d,
			value: l
		}), a.push(u === R.Add ? {
			op: R.Remove,
			path: d
		} : u === R.Remove ? {
			op: R.Add,
			path: d,
			value: c
		} : {
			op: R.Replace,
			path: d,
			value: c
		});
	});
}
function Ta({ original: e, copy: t }, n, r, i, a) {
	let o = 0;
	e.forEach((e) => {
		if (!t.has(e)) {
			let t = K(n.concat([o]), a);
			r.push({
				op: R.Remove,
				path: t,
				value: e
			}), i.unshift({
				op: R.Add,
				path: t,
				value: e
			});
		}
		o += 1;
	}), o = 0, t.forEach((t) => {
		if (!e.has(t)) {
			let e = K(n.concat([o]), a);
			r.push({
				op: R.Add,
				path: e,
				value: t
			}), i.unshift({
				op: R.Remove,
				path: e,
				value: t
			});
		}
		o += 1;
	});
}
function Ea(e, t, n, r) {
	let { pathAsArray: i = !0 } = e.options.enablePatches;
	switch (e.type) {
		case 0:
		case 2: return wa(e, t, n, r, i);
		case 1: return Ca(e, t, n, r, i);
		case 3: return Ta(e, t, n, r, i);
	}
}
function Da(e) {
	if (typeof e == "string" && e.length < 16) {
		let t = 0;
		for (; t < e.length;) {
			let n = e.charCodeAt(t);
			if (n < 48 || n > 57) break;
			t += 1;
		}
		if (t > 0 && t === e.length && (t === 1 || e.charCodeAt(0) !== 48)) return !0;
	}
	let t;
	return Number.isInteger(t = Number(e)) && t >= 0 && (e === 0 || t === 0 || String(t) === String(e));
}
var Oa = Object.prototype.hasOwnProperty;
function ka(e, t, n) {
	if (t === Vr) return e;
	let { options: r, type: i } = e, a = B(e), o;
	if (r.mark) {
		let e = t === "size" && (a instanceof Map || a instanceof Set) ? Reflect.get(a, t) : Reflect.get(a, t, n);
		if (o = r.mark(e, z), o === z.mutable) return r.strict && ki(e, r, !0), e;
	}
	if (i === 2) {
		if (Ni.includes(t)) return t === "size" ? Object.getOwnPropertyDescriptor(Mi, "size").get.call(e.proxy) : Mi[t].bind(e.proxy);
	} else if (i === 3 && Ii.includes(t)) return t === "size" ? Object.getOwnPropertyDescriptor(Fi, "size").get.call(e.proxy) : Fi[t].bind(e.proxy);
	if (i === 2 ? !a.has(t) : !Oa.call(a, t)) {
		if (i === 1 && Object.getPrototypeOf(e.original) === Array.prototype) {
			let n = ma[t];
			if (n !== void 0) return Hi(e), n;
		}
		let n = ii(a, t);
		return n ? "value" in n ? n.value : n.get?.call(e.proxy) : void 0;
	}
	let s = a[t];
	if (r.strict && ki(s, r), e.finalized || typeof s != "object" || !s || s === e.child && t === e.childKey) return s;
	let c = e.children;
	if (c !== void 0 && (i === 1 ? c[t] : c.get(t)) === s || !U(s, r)) return s;
	let l = t;
	if (s !== e.original[t] && (l = $i(e, s, t), l === -1)) return s;
	J(e);
	let u = Ba(s, e, i === 1 ? Number(l) : l, e.finalities, r);
	if (e.copy[t] = u, l !== t && Oi(e, t, u), e.child === null || e.childKey === t ? (e.child = u, e.childKey = t) : i === 1 ? (e.children ??= [])[t] = u : (e.children ??= /* @__PURE__ */ new Map()).set(t, u), typeof o == "function") {
		let e = H(u);
		return J(e), Y(e), e.copy;
	}
	return u;
}
function Aa(e, t, n) {
	(e.type === 3 || e.type === 2) && q(1), e.type === 1 && t !== "length" && !Da(t) && q(2);
	let r = B(e);
	if (!Oa.call(r, t)) {
		let i = ii(r, t);
		if (i?.set) return i.set.call(e.proxy, n), !0;
	}
	let i = r[t], a = H(i), o = e.original;
	if (a && G(a.original, n)) return e.copy[t] = n, e.assignedMap = e.assignedMap ?? /* @__PURE__ */ new Map(), Oa.call(o, t) && G(n, o[t]) ? e.assignedMap.delete(t) : (Y(e), e.assignedMap.set(t, !0), Oi(e, t, n)), !0;
	if (G(n, i) && (n !== void 0 || Oa.call(r, t)) && (e.arrayState === null || !fa(e, n, t))) return !0;
	J(e), Y(e);
	let s = e.arrayState;
	s !== null && (typeof n == "object" && n || typeof n == "function") && (s.inert = null), Oa.call(o, t) && G(n, o[t]) ? e.assignedMap.delete(t) : e.assignedMap.set(t, !0);
	let c = e.type === 1 ? e.copy.length : -1;
	return e.copy[t] = n, c !== -1 && e.copy.length > c + (t === "length" ? 0 : 1) && aa(e, c), Oi(e, t, n), !0;
}
function ja(e, t) {
	return t in B(e);
}
function Ma(e) {
	return Reflect.ownKeys(B(e));
}
function Na(e, t) {
	let n = B(e), r = Reflect.getOwnPropertyDescriptor(n, t);
	return r && {
		writable: !0,
		configurable: e.type !== 1 || t !== "length",
		enumerable: r.enumerable,
		value: n[t]
	};
}
function Pa(e) {
	return Reflect.getPrototypeOf(e.original);
}
function Fa() {
	q(3);
}
function Ia() {
	q(4);
}
function La(e, t) {
	return e.type === 1 ? !Oa.call(B(e), t) && Da(t) ? !0 : Aa(e, t, void 0) : (e.original[t] !== void 0 || t in e.original ? (J(e), Y(e), e.assignedMap.set(t, !1)) : (e.assignedMap = e.assignedMap ?? /* @__PURE__ */ new Map(), e.assignedMap.delete(t)), e.copy && delete e.copy[t], !0);
}
var Ra = {
	get: ka,
	set: Aa,
	has: ja,
	ownKeys: Ma,
	getOwnPropertyDescriptor: Na,
	getPrototypeOf: Pa,
	setPrototypeOf: Fa,
	defineProperty: Ia,
	deleteProperty: La
}, za = {};
Object.keys(Ra).forEach((e) => {
	let t = Ra[e];
	za[e] = (e, n, r) => t(e[0], n, r);
});
function Ba(e, t, n, r, i) {
	let a = W(e), o = {
		type: a,
		finalized: !1,
		operated: !1,
		parent: t,
		key: n,
		original: e,
		copy: null,
		proxy: null,
		finalities: r,
		options: i,
		setMap: void 0,
		assignedMap: void 0,
		callbacks: void 0,
		children: void 0,
		child: null,
		childKey: null,
		arrayState: null
	}, { proxy: s, revoke: c } = a === 1 ? Proxy.revocable([o], za) : Proxy.revocable(o, Ra);
	return r.revoke.push(c), o.proxy = s, r.draft.push(o), s;
}
Gr.createDraft = Ba;
function Va(e, t, n, r, i) {
	let a = H(e), o = a?.original ?? e, s = !!t.length;
	if (a?.operated) {
		let e = a.finalities.draft;
		for (; e.length > 0;) {
			let t = e.pop();
			typeof t == "function" ? t(n, r) : Di(t, Ea, n, r);
		}
	}
	let c = s ? t[0] : a ? a.operated ? a.copy : a.original : e;
	return a && ti(a.finalities), i && xi(c), [
		c,
		n && s ? [{
			op: R.Replace,
			path: [],
			value: t[0]
		}] : n,
		r && s ? [{
			op: R.Replace,
			path: [],
			value: o
		}] : r
	];
}
function Ha(e, t) {
	let n = {
		draft: [],
		revoke: [],
		handledSet: /* @__PURE__ */ new WeakSet(),
		scoped: !0
	}, r, i;
	t.enablePatches && (r = [], i = []);
	let a = t.mark?.call(t, e, z) === z.mutable || !U(e, t) ? e : Ba(e, null, void 0, n, t);
	return [
		a,
		(e = []) => {
			let [n, o, s] = Va(a, e, r, i, t.enableAutoFreeze);
			return t.enablePatches ? [
				n,
				o,
				s
			] : n;
		},
		n
	];
}
var Ua = ((e) => function t(n, r, i) {
	if (typeof n == "function" && typeof r != "function") return function(e, ...i) {
		return t(e, (e) => n.call(this, e, ...i), r);
	};
	let a = n, o = r, s = i;
	typeof r != "function" && (s = r), s = {
		...e,
		...s
	};
	let c = V(a) ? _a(a) : a, l = Array.isArray(s.mark) ? ((e, t) => {
		for (let n of s.mark) {
			let r = n(e, t);
			if (r) return r;
		}
	}) : s.mark, u = s.enablePatches ?? !1, d = s.strict ?? !1, f = {
		enableAutoFreeze: s.enableAutoFreeze ?? !1,
		mark: l,
		strict: d,
		enablePatches: u
	};
	!U(c, f) && typeof c == "object" && c && q(0);
	let [p, m, h] = Ha(c, f);
	if (typeof r != "function") return U(c, f) || q(0), h.scoped = !1, [p, m];
	function g(e) {
		throw ti(h), Ui(h.revoke), e;
	}
	let _;
	try {
		_ = o(p);
	} catch (e) {
		g(e);
	}
	let v = (e) => {
		let t = H(p);
		if (!V(e)) {
			e !== void 0 && !G(e, p) && t?.operated && q(5);
			let n = e?.[Hr];
			if (n) {
				let r = n[0];
				return f.strict && typeof e == "object" && e && ha(t, e, !0), m([r]);
			}
			if (e !== void 0) return typeof e == "object" && e && ha(t, e), m([e]);
		}
		if (e === p || e === void 0) return m([]);
		let n = H(e);
		return f === n.options ? (n.operated && q(6), m([_a(e)])) : m([e]);
	}, y = (e) => {
		try {
			return v(e);
		} catch (e) {
			return g(e);
		} finally {
			Ui(h.revoke);
		}
	};
	try {
		if (_ instanceof Promise) return _.then(y, g);
	} catch (e) {
		return g(e);
	}
	return y(_);
})();
function Wa(e) {
	try {
		let t = H(e);
		if (t) return t.type;
	} catch {}
	return W(e);
}
function Ga(e) {
	return typeof e == "object" || typeof e == "function" ? Reflect.ownKeys({ [e]: 0 })[0] : e;
}
function Ka(e, t, n) {
	let r = n?.mutable, i;
	for (i = t.length - 1; i >= 0; --i) {
		let { value: n, op: a, path: o } = t[i];
		if (!o.length && a === R.Replace || o === "" && a === R.Add) {
			r && n !== e && q(21), e = n;
			break;
		}
	}
	i > -1 && (t = t.slice(i + 1));
	let a = r ? W : Wa, o = (e) => {
		t.forEach((t) => {
			let { path: n, op: r } = t, i = ni(n), o = e;
			for (let e = 0; e < i.length - 1; e += 1) {
				let t = a(o), n = i[e];
				t <= 1 && (n = Ga(n), (n === "__proto__" || n === "constructor" || typeof o == "function" && n === "prototype") && q(13)), t === 3 && (n = Ga(n), o = Array.from(o), typeof n != "number" && !ri(o, n) && q(14, i)), o = t === 2 ? o.get(n) : o[n], typeof o != "object" && q(14, i);
			}
			let s = a(o), c = vi(t.value), l = i[i.length - 1];
			switch (s <= 1 && ((s === 0 || r === R.Replace) && (l = Ga(l)), l === "__proto__" && q(13)), r) {
				case R.Replace: switch (s) {
					case 2: return o.set(l, c);
					case 3: return q(15);
					default: return o[l] = c;
				}
				case R.Add: switch (s) {
					case 1: return l === "-" ? o.push(c) : o.splice(l, 0, c);
					case 2: return o.set(l, c);
					case 3: return o.add(c);
					default: return o[l] = c;
				}
				case R.Remove: switch (s) {
					case 1: return o.splice(l, 1);
					case 2: return o.delete(l);
					case 3: return o.delete(t.value);
					default: return delete o[l];
				}
				default: q(16, r);
			}
		});
	};
	if (r) o(e);
	else return V(e) ? (n !== void 0 && q(17), o(e), e) : Ua(e, o, {
		...n,
		enablePatches: !1
	});
}
Object.prototype.constructor.toString();
// ../../packages/reactant-module/dist/esm/core/getRef.js
var qa = function(e) {
	var t = e;
	return {
		get modules() {
			return t[Lr];
		},
		get identifier() {
			return t[Ir];
		},
		get store() {
			return t[Sr];
		},
		get container() {
			return t[Fr];
		},
		get state() {
			return t[L];
		},
		get initState() {
			return t[zr];
		},
		get enablePatches() {
			return t[Or];
		},
		get enableAutoFreeze() {
			return t[Ar];
		},
		get strict() {
			return t[jr];
		},
		get enableInspector() {
			return t[Mr];
		},
		get checkAction() {
			return t[Nr];
		}
	};
};
// ../../packages/reactant-module/dist/esm/decorators/action.js
function Ja(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Ya(e) {
	if (Array.isArray(e)) return e;
}
function Xa(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Za(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r = [], i = !0, a = !1, o, s;
		try {
			for (n = n.call(e); !(i = (o = n.next()).done) && (r.push(o.value), !(t && r.length === t)); i = !0);
		} catch (e) {
			a = !0, s = e;
		} finally {
			try {
				!i && n.return != null && n.return();
			} finally {
				if (a) throw s;
			}
		}
		return r;
	}
}
function Qa() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function $a(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			Xa(e, t, n[t]);
		});
	}
	return e;
}
function eo(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function to(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : eo(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function no(e, t) {
	return Ya(e) || Za(e, t) || ro(e, t) || Qa();
}
function ro(e, t) {
	if (e) {
		if (typeof e == "string") return Ja(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Ja(e, t);
	}
}
var io, ao = function() {
	return io;
}, oo = function(e, t, n) {
	var r = n.value;
	return to($a({}, n), { value: function() {
		var n = this, i = [...arguments], a = qa(this);
		if (a.store === void 0) throw Error(`'this' in method '${t.toString()}' of class '${e.constructor.name}' decorated by '@action' must be bound to the current class instance.`);
		if (typeof a.checkAction == "function") try {
			a.checkAction({
				target: this,
				ref: a,
				method: t,
				args: i
			});
		} catch (e) {
			console.error(e);
		}
		if (io === void 0) try {
			var o = a.store.getState(), s, c, l;
			if (a.enablePatches) {
				var u = no(Ua(o, function(e) {
					io = e, r.apply(n, i);
				}, {
					enablePatches: !0,
					strict: a.strict,
					enableAutoFreeze: a.enableAutoFreeze
				}), 3);
				s = u[0], c = u[1], l = u[2];
			} else s = Ua(o, function(e) {
				io = e, r.apply(n, i);
			}, {
				strict: a.strict,
				enableAutoFreeze: a.enableAutoFreeze
			});
			io = void 0, a.store.dispatch($a({
				type: a.identifier,
				method: t,
				params: i,
				state: s,
				_reactant: Pr
			}, a.enablePatches ? {
				_patches: c,
				_inversePatches: l
			} : {}));
		} finally {
			io = void 0;
		}
		else r.apply(this, i);
	} });
};
// ../../packages/reactant-module/dist/esm/utils/isEqual.js
function so(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
var co = function(e, t) {
	return e === t ? e !== 0 || t !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}, lo = function(e, t) {
	return typeof e == "function" && typeof t == "function" || co(e, t);
}, uo = function(e, t) {
	if (lo(e, t)) return !0;
	if ((e === void 0 ? "undefined" : so(e)) !== "object" || e === null || (t === void 0 ? "undefined" : so(t)) !== "object" || t === null) return !1;
	var n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (var i = 0; i < n.length; i += 1) if (!Object.prototype.hasOwnProperty.call(t, n[i]) || !lo(e[n[i]], t[n[i]])) return !1;
	return !0;
};
function fo(e, t) {
	if (e === null || t === null || e.length !== t.length) return !1;
	for (var n = e.length, r = 0; r < n; r += 1) if (!co(e[r], t[r])) return !1;
	return !0;
}
// ../../packages/reactant-module/dist/esm/utils/getStageName.js
var po = function(e) {
	return `@@reactant/${e}/${Math.random().toString(36)}`;
}, mo = function(e, t) {
	return e.reduce(function(e, t) {
		return t(e);
	}, t);
};
// ../../node_modules/.pnpm/@babel+runtime@7.22.10/node_modules/@babel/runtime/helpers/esm/typeof.js
function ho(e) {
	"@babel/helpers - typeof";
	return ho = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, ho(e);
}
// ../../node_modules/.pnpm/@babel+runtime@7.22.10/node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function go(e, t) {
	if (ho(e) !== "object" || e === null) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (ho(r) !== "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// ../../node_modules/.pnpm/@babel+runtime@7.22.10/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function _o(e) {
	var t = go(e, "string");
	return ho(t) === "symbol" ? t : String(t);
}
// ../../node_modules/.pnpm/@babel+runtime@7.22.10/node_modules/@babel/runtime/helpers/esm/defineProperty.js
function vo(e, t, n) {
	return t = _o(t), t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// ../../node_modules/.pnpm/@babel+runtime@7.22.10/node_modules/@babel/runtime/helpers/esm/objectSpread2.js
function yo(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function bo(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? yo(Object(n), !0).forEach(function(t) {
			vo(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yo(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
// ../../node_modules/.pnpm/redux@4.1.0/node_modules/redux/es/redux.js
function Z(e) {
	return "Minified Redux error #" + e + "; visit https://redux.js.org/Errors?code=" + e + " for the full message or use the non-minified dev environment for full errors. ";
}
var xo = (function() {
	return typeof Symbol == "function" && Symbol.observable || "@@observable";
})(), So = function() {
	return Math.random().toString(36).substring(7).split("").join(".");
}, Co = {
	INIT: "@@redux/INIT" + So(),
	REPLACE: "@@redux/REPLACE" + So(),
	PROBE_UNKNOWN_ACTION: function() {
		return "@@redux/PROBE_UNKNOWN_ACTION" + So();
	}
};
function wo(e) {
	if (typeof e != "object" || !e) return !1;
	for (var t = e; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function To(e, t, n) {
	var r;
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(Z(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(Z(1));
		return n(To)(e, t);
	}
	if (typeof e != "function") throw Error(Z(2));
	var i = e, a = t, o = [], s = o, c = !1;
	function l() {
		s === o && (s = o.slice());
	}
	function u() {
		if (c) throw Error(Z(3));
		return a;
	}
	function d(e) {
		if (typeof e != "function") throw Error(Z(4));
		if (c) throw Error(Z(5));
		var t = !0;
		return l(), s.push(e), function() {
			if (t) {
				if (c) throw Error(Z(6));
				t = !1, l();
				var n = s.indexOf(e);
				s.splice(n, 1), o = null;
			}
		};
	}
	function f(e) {
		if (!wo(e)) throw Error(Z(7));
		if (e.type === void 0) throw Error(Z(8));
		if (c) throw Error(Z(9));
		try {
			c = !0, a = i(a, e);
		} finally {
			c = !1;
		}
		for (var t = o = s, n = 0; n < t.length; n++) (0, t[n])();
		return e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(Z(10));
		i = e, f({ type: Co.REPLACE });
	}
	function m() {
		var e, t = d;
		return e = { subscribe: function(e) {
			if (typeof e != "object" || !e) throw Error(Z(11));
			function n() {
				e.next && e.next(u());
			}
			return n(), { unsubscribe: t(n) };
		} }, e[xo] = function() {
			return this;
		}, e;
	}
	return f({ type: Co.INIT }), r = {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p
	}, r[xo] = m, r;
}
function Eo(e) {
	Object.keys(e).forEach(function(t) {
		var n = e[t];
		if (n(void 0, { type: Co.INIT }) === void 0) throw Error(Z(12));
		if (n(void 0, { type: Co.PROBE_UNKNOWN_ACTION() }) === void 0) throw Error(Z(13));
	});
}
function Do(e) {
	for (var t = Object.keys(e), n = {}, r = 0; r < t.length; r++) {
		var i = t[r];
		typeof e[i] == "function" && (n[i] = e[i]);
	}
	var a = Object.keys(n), o;
	try {
		Eo(n);
	} catch (e) {
		o = e;
	}
	return function(e, t) {
		if (e === void 0 && (e = {}), o) throw o;
		for (var r = !1, i = {}, s = 0; s < a.length; s++) {
			var c = a[s], l = n[c], u = e[c], d = l(u, t);
			if (d === void 0) throw t && t.type, Error(Z(14));
			i[c] = d, r ||= d !== u;
		}
		return r ||= a.length !== Object.keys(e).length, r ? i : e;
	};
}
function Oo() {
	var e = [...arguments];
	return e.length === 0 ? function(e) {
		return e;
	} : e.length === 1 ? e[0] : e.reduce(function(e, t) {
		return function() {
			return e(t.apply(void 0, arguments));
		};
	});
}
function ko() {
	var e = [...arguments];
	return function(t) {
		return function() {
			var n = t.apply(void 0, arguments), r = function() {
				throw Error(Z(15));
			}, i = {
				getState: n.getState,
				dispatch: function() {
					return r.apply(void 0, arguments);
				}
			}, a = e.map(function(e) {
				return e(i);
			});
			return r = Oo.apply(void 0, a)(n.dispatch), bo(bo({}, n), {}, { dispatch: r });
		};
	};
}
// ../../packages/reactant-module/dist/esm/utils/reduxDevToolsCompose.js
function Ao(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function jo(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			Ao(e, t, n[t]);
		});
	}
	return e;
}
function Mo(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function No(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Mo(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
var Po = function(e, t) {
	try {
		var n = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__;
		return typeof n == "function" && e ? n(jo({
			serialize: !0,
			actionSanitizer: function(e) {
				return e._reactant === "REACTANT_ACTION" ? No(jo({}, e), { type: `@@reactant/${e.type}/${e.method}` }) : e;
			}
		}, t)) : Oo;
	} catch {
		return Oo;
	}
};
// ../../packages/reactant-module/dist/esm/decorators/state.js
function Fo(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Io(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			Fo(e, t, n[t]);
		});
	}
	return e;
}
function Lo(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ro(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Lo(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function zo(e, t, n) {
	Object.assign(e, Fo({}, L, Ro(Io({}, e[L]), Fo({}, t, void 0))));
}
// ../../packages/reactant-module/dist/esm/core/signal.js
function Bo(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Vo(e, t, n) {
	return t = Go(t), Yo(e, Jo() ? Reflect.construct(t, n || [], Go(e).constructor) : t.apply(e, n));
}
function Ho(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Uo(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function Wo(e, t, n) {
	return t && Uo(e.prototype, t), n && Uo(e, n), e;
}
function Go(e) {
	return Go = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, Go(e);
}
function Ko(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && Xo(e, t);
}
function qo(e, t) {
	"@swc/helpers - instanceof";
	return t != null && typeof Symbol < "u" && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t;
}
function Jo() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (Jo = function() {
		return !!e;
	})();
}
function Yo(e, t) {
	return t && (Zo(t) === "object" || typeof t == "function") ? t : Bo(e);
}
function Xo(e, t) {
	return Xo = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, Xo(e, t);
}
function Zo(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
var Q, Qo = 0, $o = /*#__PURE__*/ function() {
	function e(t) {
		Ho(this, e), this._version = 0, this._value = t;
	}
	var t = e.prototype;
	return t._refresh = function() {
		return !0;
	}, t.addDependency = function() {
		if (Q !== void 0) {
			var e = this._node;
			if (e === void 0 || e._target !== Q) return e = {
				_version: 0,
				_source: this,
				_prevSource: Q._sources,
				_nextSource: void 0,
				_target: Q,
				_prevTarget: void 0,
				_nextTarget: void 0,
				_rollbackNode: e
			}, Q._sources !== void 0 && (Q._sources._nextSource = e), Q._sources = e, this._node = e, e;
			if (e._version === -1) return e._version = 0, e._nextSource !== void 0 && (e._nextSource._prevSource = e._prevSource, e._prevSource !== void 0 && (e._prevSource._nextSource = e._nextSource), e._prevSource = Q._sources, e._nextSource = void 0, Q._sources._nextSource = e, Q._sources = e), e;
		}
	}, Wo(e, [{
		key: "value",
		get: function() {
			var e = this.addDependency();
			return e !== void 0 && (e._version = this._version), this._value;
		},
		set: function(e) {
			if (qo(Q, ts)) throw Error("Computed cannot have side-effects");
			e !== this._value && (this._value = e, this._version += 1, Qo += 1);
		}
	}]), e;
}(), es = function(e) {
	return new $o(e);
}, ts = /*#__PURE__*/ function(e) {
	Ko(t, e);
	function t(e) {
		Ho(this, t);
		var n = Vo(this, t, [void 0]);
		return n._globalVersion = Qo - 1, n._flags = /* @__PURE__ */ new Set([2]), n._compute = e, n;
	}
	var n = t.prototype;
	return n._refresh = function() {
		if (this._flags.delete(1), this._flags.has(0)) return !1;
		if (!this._flags.has(2) && this._flags.has(4) || (this._flags.delete(2), this._globalVersion === Qo)) return !0;
		if (this._globalVersion = Qo, this._flags.add(0), this._version > 0 && !this.needsToRecompute()) return this._flags.delete(0), !0;
		var e = Q;
		try {
			this.prepareSources(), Q = this;
			var t = this._compute();
			(this._flags.has(3) || this._value !== t || this._version === 0) && (this._value = t, this._flags.delete(3), this._version += 1);
		} catch (e) {
			this._value = e, this._flags.add(3), this._version += 1;
		}
		return Q = e, this.cleanupSources(), this._flags.delete(0), !0;
	}, n.needsToRecompute = function() {
		for (var e = this._sources; e !== void 0; e = e._nextSource) if (e._source._version !== e._version || !e._source._refresh() || e._source._version !== e._version) return !0;
		return !1;
	}, n.prepareSources = function() {
		for (var e = this._sources; e !== void 0; e = e._nextSource) {
			var t = e._source._node;
			if (t !== void 0 && (e._rollbackNode = t), e._source._node = e, e._version = -1, e._nextSource === void 0) {
				this._sources = e;
				break;
			}
		}
	}, n.cleanupSources = function() {
		for (var e = this._sources, t; e !== void 0;) {
			var n = e._prevSource;
			e._version === -1 ? (n !== void 0 && (n._nextSource = e._nextSource), e._nextSource !== void 0 && (e._nextSource._prevSource = n)) : t = e, e._source._node = e._rollbackNode, e._rollbackNode !== void 0 && (e._rollbackNode = void 0), e = n;
		}
		this._sources = t;
	}, Wo(t, [{
		key: "value",
		get: function() {
			if (this._flags.has(0)) throw Error("Cycle detected");
			var e = this.addDependency();
			if (this._refresh(), e !== void 0 && (e._version = this._version), this._flags.has(3)) throw this._value;
			return this._value;
		}
	}]), t;
}($o), ns = function(e) {
	return new ts(e);
};
// ../../packages/reactant-module/dist/esm/decorators/injectable.js
function rs() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = Mn(e);
	return function(n) {
		var r = e.name;
		return typeof r == "string" && Object.defineProperty(n.prototype, Rr, {
			enumerable: !1,
			configurable: !1,
			writable: !1,
			value: r
		}), t(n);
	};
}
// ../../packages/reactant-module/dist/esm/core/plugin.js
function is(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function as(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
var os = function e() {
	is(this, e);
};
os = as([Mn()], os);
// ../../packages/reactant-module/dist/esm/core/handlePlugin.js
function ss(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function cs(e) {
	if (Array.isArray(e)) return ss(e);
}
function ls(e, t) {
	"@swc/helpers - instanceof";
	return t != null && typeof Symbol < "u" && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t;
}
function us(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ds() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function fs(e) {
	return cs(e) || us(e) || ps(e) || ds();
}
function ps(e, t) {
	if (e) {
		if (typeof e == "string") return ss(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return ss(e, t);
	}
}
var ms = function() {
	return {
		middleware: [],
		beforeCombineRootReducers: [],
		afterCombineRootReducers: [],
		enhancer: [],
		preloadedStateHandler: [],
		afterCreateStore: [],
		provider: []
	};
}, hs = function(e, t, n) {
	Object.keys(e).forEach(function(r) {
		var i, a = t[r].filter(Boolean), o = n[r];
		(i = e[r]).push.apply(i, fs(a).concat(fs(o)));
	});
}, gs = function(e, t, n) {
	ls(e, os) && typeof n == "number" && (typeof e.beforeCombineRootReducers == "function" && (t.beforeCombineRootReducers[n] = function(t) {
		return e.beforeCombineRootReducers(t);
	}), typeof e.afterCombineRootReducers == "function" && (t.afterCombineRootReducers[n] = function(t) {
		return e.afterCombineRootReducers(t);
	}), typeof e.preloadedStateHandler == "function" && (t.preloadedStateHandler[n] = function(t) {
		return e.preloadedStateHandler(t);
	}), typeof e.enhancer == "function" && (t.enhancer[n] = e.enhancer.bind(e)), typeof e.middleware == "function" && (t.middleware[n] = e.middleware.bind(e)), typeof e.afterCreateStore == "function" && (t.afterCreateStore[n] = e.afterCreateStore.bind(e)), typeof e.provider == "function" && (t.provider[n] = e.provider.bind(e)));
}, _s = function(e, t) {
	ls(e, os) && (typeof e.beforeCombineRootReducers == "function" && t.beforeCombineRootReducers.push(function(t) {
		return e.beforeCombineRootReducers(t);
	}), typeof e.afterCombineRootReducers == "function" && t.afterCombineRootReducers.push(function(t) {
		return e.afterCombineRootReducers(t);
	}), typeof e.preloadedStateHandler == "function" && t.preloadedStateHandler.push(function(t) {
		return e.preloadedStateHandler(t);
	}), typeof e.enhancer == "function" && t.enhancer.push(e.enhancer.bind(e)), typeof e.middleware == "function" && t.middleware.push(e.middleware.bind(e)), typeof e.afterCreateStore == "function" && t.afterCreateStore.push(e.afterCreateStore.bind(e)), typeof e.provider == "function" && t.provider.push(e.provider.bind(e)));
};
// ../../packages/reactant-module/dist/esm/core/createStore.js
function vs(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ys(e) {
	if (Array.isArray(e)) return e;
}
function bs(e) {
	if (Array.isArray(e)) return vs(e);
}
function $(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xs(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ss(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r = [], i = !0, a = !1, o, s;
		try {
			for (n = n.call(e); !(i = (o = n.next()).done) && (r.push(o.value), !(t && r.length === t)); i = !0);
		} catch (e) {
			a = !0, s = e;
		} finally {
			try {
				!i && n.return != null && n.return();
			} finally {
				if (a) throw s;
			}
		}
		return r;
	}
}
function Cs() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ws() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Ts(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			$(e, t, n[t]);
		});
	}
	return e;
}
function Es(e, t) {
	return ys(e) || Ss(e, t) || ks(e, t) || Cs();
}
function Ds(e) {
	return bs(e) || xs(e) || ks(e) || ws();
}
function Os(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
function ks(e, t) {
	if (e) {
		if (typeof e == "string") return vs(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return vs(e, t);
	}
}
function As(e) {
	var t = e.modules, n = e.container, r = e.ServiceIdentifiers, i = e.loadedModules, a = e.load, o = e.dynamicModules, s = e.pluginHooks, c = e.preloadedState, l = e.devOptions, u = l === void 0 ? {} : l, d = e.originalStore, f = e.beforeReplaceReducer, p = e.modulesMap, m = p === void 0 ? {} : p, h = !1, g = d, _ = {}, v = [], y = u.autoFreeze ?? !1, b = u.autoComputed ?? !1, ee = u.reduxDevTools ?? !1, te = u.enablePatches ?? !1, ne = u.enableInspector ?? !1, re = u.strict ?? !1, ie = u.checkAction, ae = ms(), oe = ms();
	o.forEach(function(e, t) {
		try {
			var r = n.getAll(t);
			e.value = e.multiple ? r : r[0];
		} catch {}
	});
	var x = !0, se = !1, ce = void 0;
	try {
		for (var S = t[Symbol.iterator](), le; !(x = (le = S.next()).done); x = !0) {
			var ue = le.value, de = typeof ue == "function" ? ue : ue.provide;
			r.has(de) || r.set(de, []);
		}
	} catch (e) {
		se = !0, ce = e;
	} finally {
		try {
			!x && S.return != null && S.return();
		} finally {
			if (se) throw ce;
		}
	}
	var C = mn(I.multiple), w = Array.from(r), fe = Array.from(r.keys());
	w.sort(function(e, t) {
		var n = Es(e, 1)[0], r = Es(t, 1)[0], i = [];
		try {
			i = Reflect.getMetadata(I.paramtypes, n) ?? [];
		} catch {}
		var a = [];
		try {
			a = Reflect.getMetadata(I.paramtypes, r) ?? [];
		} catch {}
		return i.length - a.length;
	}), r.clear(), w.forEach(function(e) {
		var t = Es(e, 2), n = t[0], i = t[1];
		r.set(n, i);
	});
	var T = !0, pe = !1, E = void 0;
	try {
		for (var me = function() {
			var e = Es(D.value, 1)[0], t = C.has(e);
			if (n.isBound(e) && (t || !t && !i.has(e))) {
				var r = n.getAll(e);
				i.add(e), r.forEach(function(i, s) {
					var c = fe.indexOf(e);
					c === -1 ? _s(i, ae) : gs(i, oe, c);
					var l = e.name, u = typeof e == "string" ? e : i[Rr];
					if (u ??= po(l ?? String(e)), typeof u != "string") throw Error(`'${l}' module 'options.name' property in '@injectable(options)' should be defined as a valid 'string'.`);
					if (r.length > 1 && (u += `:${s}`), m[u]) throw Error(`Unexpected multiple instances, provider: '${l ?? e}' module '${u}' property and other module conflicts. Please check the token for dependency injection.`);
					if (Object.assign(m, $({}, u, i)), !((i === void 0 ? "undefined" : Os(i)) !== "object" || i === null || i[Lr] && t)) {
						if (toString.call(i[L]) === "[object Object]") {
							var d = {};
							if (Object.keys(i[L]).length !== 0) {
								var f = function(e) {
									var t = Object.getOwnPropertyDescriptor(i, e);
									if (t === void 0) return "continue";
									Object.assign(i[L], $({}, e, t.value)), p[e] = {
										enumerable: !0,
										configurable: !0,
										get: function() {
											var t = this[L][e];
											if (!b) return t;
											if (!ao() && d[e] && !co(d[e].value, t)) try {
												d[e].value = t;
											} catch {
												JSON.stringify(d[e].value) !== JSON.stringify(t) && console.error(`[Reactant] The '${e}' state value of the module '${l}' has been changed outside the common reducer, which may cause the state to be out of sync. Please check middleware to update the state value without signal updating.`);
											}
											return t;
										},
										set: function(t) {
											this[L][e] = t;
										}
									};
								}, p = $({}, Dr, {
									enumerable: !1,
									configurable: !1,
									writable: !1,
									value: d
								});
								for (var ee in i[L]) f(ee);
								var x = y ? Ua(Ts({}, i[L]), function() {}, { enableAutoFreeze: y }) : i[L];
								Object.assign(p, $({}, zr, {
									enumerable: !1,
									configurable: !1,
									writable: !1,
									value: x
								}));
								var se = Object.keys(x).reduce(function(e, t) {
									var n = i[Er] && Object.hasOwnProperty.call(i[Er], t) ? i[Er][t] : x[t];
									if (typeof n == "function") {
										var r = n, a = r(void 0, {});
										return Object.assign(e, $({}, t, function() {
											var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : a, n = arguments.length > 1 ? arguments[1] : void 0;
											return n._reactant === "REACTANT_ACTION" && n.state[u] ? n.state[u][t] : r(e, n);
										}));
									}
									d[t] = es(n);
									var o = d[t];
									return Object.assign(e, $({}, t, function() {
										var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : n, r = arguments.length > 1 ? arguments[1] : void 0;
										if (r._reactant === "REACTANT_ACTION" && r.state[u]) {
											var i = r.state[u][t];
											return b && !co(i, e) && (o.value = i), i;
										}
										return e;
									}));
								}, {});
								h = !0;
								var ce = Do(se);
								Object.assign(_, $({}, u, ce)), Object.defineProperties(i, p), Object.defineProperties(i, $({}, L, {
									enumerable: !1,
									configurable: !1,
									get: function() {
										var e = ao();
										if (e) return e[u];
										if (!g) return x;
										var t = g.getState()[u];
										return y && !Object.isFrozen(t) ? Object.freeze(t) : t;
									}
								}));
							} else throw Error(`
            '${l}' class property 'state' must have at least one state key.
          `);
						}
						Array.isArray(i[wr]) || Object.assign(i, $({}, wr, [])), v.push(i[wr]);
						try {
							var S;
							Object.defineProperties(i, (S = {}, $(S, Lr, {
								enumerable: !1,
								configurable: !1,
								writable: !1,
								value: m
							}), $(S, Ir, {
								enumerable: !1,
								configurable: !1,
								writable: !1,
								value: u
							}), $(S, Sr, {
								enumerable: !1,
								configurable: !1,
								get: function() {
									return g;
								}
							}), $(S, Fr, {
								enumerable: !1,
								configurable: !1,
								get: function() {
									return n;
								}
							}), $(S, Br, {
								enumerable: !1,
								configurable: !1,
								value: o
							}), $(S, Cr, {
								enumerable: !1,
								configurable: !1,
								value: function() {
									var e = [...arguments];
									a.apply(void 0, Ds(e));
								}
							}), $(S, jr, {
								enumerable: !1,
								configurable: !1,
								value: re
							}), $(S, Ar, {
								enumerable: !1,
								configurable: !1,
								value: y
							}), $(S, Or, {
								enumerable: !1,
								configurable: !1,
								value: te
							}), $(S, kr, {
								enumerable: !1,
								configurable: !1,
								value: b
							}), $(S, Mr, {
								enumerable: !1,
								configurable: !1,
								value: ne
							}), $(S, Nr, {
								enumerable: !1,
								configurable: !1,
								value: ie
							}), S));
						} catch (t) {
							throw console.error(`provide: '${e.toString()}' has unexpected errors.`), t;
						}
					}
				});
			}
		}, he = r[Symbol.iterator](), D; !(T = (D = he.next()).done); T = !0) me();
	} catch (e) {
		pe = !0, E = e;
	} finally {
		try {
			!T && he.return != null && he.return();
		} finally {
			if (pe) throw E;
		}
	}
	if (hs(s, oe, ae), g === void 0) {
		var ge = h ? Do(_ = mo(s.beforeCombineRootReducers, _)) : function() {
			return null;
		}, O = Po(ee, u.reduxDevToolsOptions);
		g = To(mo(s.afterCombineRootReducers, ge), mo(s.preloadedStateHandler, c && Object.entries(c).reduce(function(e, t) {
			var n = Es(t, 2), r = n[0], i = n[1];
			return m[r] ? Object.assign(e, $({}, r, i)) : e;
		}, {})), O.apply(void 0, [ko.apply(void 0, Ds(s.middleware))].concat(Ds(s.enhancer)))), h && Object.assign(g, { reducers: _ }), mo(s.afterCreateStore, g);
	} else if (h) {
		g.reducers = Ts({}, g.reducers, mo(s.beforeCombineRootReducers, _));
		var _e = Do(g.reducers), ve = mo(s.afterCombineRootReducers, _e);
		typeof f == "function" && f(), g.replaceReducer(ve);
	} else typeof f == "function" && f();
	return mo(Array.prototype.concat.apply([], v)), g;
}
// ../../packages/reactant/dist/esm/createApp.js
function js(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Ms(e) {
	if (Array.isArray(e)) return js(e);
}
function Ns(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ps(e, t) {
	"@swc/helpers - instanceof";
	return t != null && typeof Symbol < "u" && t[Symbol.hasInstance] ? !!t[Symbol.hasInstance](e) : e instanceof t;
}
function Fs(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Is() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Ls(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			Ns(e, t, n[t]);
		});
	}
	return e;
}
function Rs(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function zs(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Rs(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function Bs(e) {
	return Ms(e) || Fs(e) || Hs(e) || Is();
}
function Vs(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
function Hs(e, t) {
	if (e) {
		if (typeof e == "string") return js(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return js(e, t);
	}
}
var Us = /*#__PURE__*/ c.createContext(null);
function Ws(e) {
	var t = e.main, n = e.render, r = e.modules, i = r === void 0 ? [] : r, a = e.containerOptions, o = e.preloadedState, s = e.devOptions, l = Bs(i).concat([t]), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = {}, p = _r({
		ServiceIdentifiers: u,
		modules: l,
		options: zs(Ls({ defaultScope: "Singleton" }, a), { skipBaseClassChecks: !0 })
	}), m = {
		middleware: [],
		beforeCombineRootReducers: [],
		afterCombineRootReducers: [],
		enhancer: [],
		preloadedStateHandler: [],
		afterCreateStore: [],
		provider: []
	}, h = /* @__PURE__ */ new Set(), g = function(e, t) {
		var n = mn(I.multiple), r = e.filter(function(e) {
			var t = typeof e == "function" ? e : (e === void 0 ? "undefined" : Vs(e)) === "object" ? e.provide : void 0;
			return !t || n.has(t) || !n.has(t) && !p.isBound(t);
		});
		gr(p, r), As({
			modules: r,
			container: p,
			ServiceIdentifiers: u,
			loadedModules: h,
			load: g,
			dynamicModules: d,
			pluginHooks: m,
			preloadedState: void 0,
			devOptions: s,
			originalStore: _,
			beforeReplaceReducer: function() {
				t?.(p);
			},
			modulesMap: f
		});
	}, _ = As({
		modules: l,
		container: p,
		ServiceIdentifiers: u,
		loadedModules: h,
		load: g,
		dynamicModules: d,
		pluginHooks: m,
		preloadedState: o,
		devOptions: s,
		modulesMap: f
	}), v = _.getState() === null, y = p.get((t === void 0 ? "undefined" : Vs(t)) === "object" ? t.provide : t);
	return {
		instance: y,
		container: p,
		store: v ? null : _,
		modules: y[Lr],
		destroy: function() {
			var e = y[Lr];
			Object.keys(e).forEach(function(t) {
				var n = e[t]?.[Tr];
				if (n) {
					var r = !0, i = !1, a = void 0;
					try {
						for (var o = n[Symbol.iterator](), s; !(r = (s = o.next()).done); r = !0) (0, s.value)();
					} catch (e) {
						i = !0, a = e;
					} finally {
						try {
							!r && o.return != null && o.return();
						} finally {
							if (i) throw a;
						}
					}
				}
			});
		},
		bootstrap: function() {
			var e = [...arguments];
			if (!Ps(y, xr)) throw Error("Main module should be a 'ViewModule'.");
			var t = e[0], r = typeof t == "function" ? t(y.component) : /*#__PURE__*/ c.createElement(y.component, null), i = m.provider.reverse().reduce(function(e, t) {
				return /*#__PURE__*/ c.createElement(t, null, e);
			}, r), a = v ? /*#__PURE__*/ c.createElement(Us.Provider, { value: p }, i) : /*#__PURE__*/ c.createElement(Us.Provider, { value: p }, /*#__PURE__*/ c.createElement(w, { store: _ }, i));
			return n.apply(void 0, [s?.strict ? /*#__PURE__*/ c.createElement(c.StrictMode, null, a) : a].concat(Bs(e)));
		}
	};
}
// ../../packages/reactant/dist/esm/hooks/useConnector.js
function Gs(e, t) {
	try {
		var n = (0, c.useContext)(Us);
		return ae(function() {
			return e(n);
		}, t || uo);
	} catch (e) {
		try {
			T();
		} catch {
			throw console.error("No class with a field decorated by '@state' is injected."), e;
		}
		throw e;
	}
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorate.js
function Ks(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// \0@oxc-project+runtime@0.160.0/helpers/esm/decorateMetadata.js
function qs(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
export { xr as C, On as E, Sr as S, kn as T, Lr as _, os as a, Dr as b, zo as c, oo as d, ao as f, Ir as g, Fr as h, Ws as i, To as l, Ka as m, Ks as n, rs as o, qa as p, Gs as r, ns as s, qs as t, fo as u, Pr as v, Hn as w, L as x, kr as y };
