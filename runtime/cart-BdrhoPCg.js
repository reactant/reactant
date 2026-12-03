import { C as e, S as t, c as n, d as r, f as i, i as a, n as o, o as s, r as c, s as l, t as u, u as d, y as f } from "./decorateMetadata-BAyvE87S.js";
import { t as p } from "./jsx-runtime-CFil0Yeo.js";
// ../../packages/reactant-module/dist/esm/utils/selector.js
function m(e) {
	var t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	return function() {
		return d(t.get(this) ?? [], arguments) || n.set(this, e.apply(this, arguments)), t.set(this, arguments), n.get(this);
	};
}
var h = function() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : m;
	return function(t, n) {
		var r = e(function() {
			return n.apply(this, arguments);
		});
		return function() {
			return r.apply(this, t.apply(null, [this]));
		};
	};
}();
// ../../packages/reactant-module/dist/esm/decorators/computed.js
function g(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			g(e, t, n[t]);
		});
	}
	return e;
}
function v(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function y(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : v(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function b() {
	var e = [...arguments];
	if (e.length === 1 && typeof e[0] == "function") return function(n, r, a) {
		var o = e[0], s = h(function(e) {
			return [e[t]?.getState()];
		}, function() {
			return o(this);
		}), c = h(function(e) {
			var t = i();
			return e[f] && !t && o(e), s.call(e);
		}, a.get);
		return y(_({}, a), { get: function() {
			return c.call(this);
		} });
	};
	var n = e[2], r = /* @__PURE__ */ new WeakMap();
	return y(_({}, n), { get: function() {
		if (!this[f]) return n.get.call(this);
		var e = i();
		if (!this[t]) return n.get.call(this);
		var a = r.get(this);
		if (e) return a?.storeState === this[t].getState() ? a.value : n.get.call(this);
		a || (a = { instance: l(n.get.bind(this)) }, r.set(this, a));
		var o = a.instance.value;
		return a.value = o, a.storeState = this[t].getState(), o;
	} });
}
// src/cart.tsx
var x = p(), S = class {
	constructor() {
		this.unitPrice = 24;
	}
};
S = o([s()], S);
var C = class {
	constructor(e) {
		this.pricing = e, this.quantity = 1;
	}
	get total() {
		return this.quantity * this.pricing.unitPrice;
	}
	add(e) {
		this.quantity = Math.max(0, this.quantity + e);
	}
};
o([n, u("design:type", Object)], C.prototype, "quantity", void 0), o([
	b,
	u("design:type", Object),
	u("design:paramtypes", [])
], C.prototype, "total", null), o([
	r,
	u("design:type", Function),
	u("design:paramtypes", [Number]),
	u("design:returntype", void 0)
], C.prototype, "add", null), C = o([s({ name: "cart" }), u("design:paramtypes", [S === void 0 ? Object : S])], C);
var w = class extends e {
	constructor(e) {
		super(), this.cart = e;
	}
	component() {
		let e = c(() => this.cart.quantity), t = c(() => this.cart.total);
		return /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "counter-demo",
			children: [
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "counter-readout",
					children: [/* @__PURE__ */ (0, x.jsx)("span", {
						className: "runtime-label",
						id: "cart-total-label",
						children: "Order total"
					}), /* @__PURE__ */ (0, x.jsxs)("output", {
						"aria-labelledby": "cart-total-label",
						children: ["$", t]
					})]
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "runtime-controls",
					"aria-label": "Cart controls",
					role: "group",
					children: [
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => this.cart.add(-1),
							disabled: e === 0,
							"aria-label": "Remove item",
							children: "−"
						}),
						/* @__PURE__ */ (0, x.jsxs)("span", {
							className: "cart-quantity",
							children: [
								e,
								" ",
								e === 1 ? "item" : "items"
							]
						}),
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "runtime-primary",
							onClick: () => this.cart.add(1),
							"aria-label": "Add item",
							children: "+"
						})
					]
				}),
				/* @__PURE__ */ (0, x.jsxs)("code", {
					className: "runtime-snapshot",
					children: [
						"total",
						" ",
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [
							e,
							" × $",
							this.cart.pricing.unitPrice
						] })
					]
				})
			]
		});
	}
};
w = o([s(), u("design:paramtypes", [C === void 0 ? Object : C])], w);
function T(e) {
	let t = a({
		main: w,
		render: e
	});
	return t.bootstrap(), () => t.destroy();
}
export { T as mount };
