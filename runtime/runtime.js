import { i as e, n as t, t as n } from "./jsx-runtime-CFil0Yeo.js";
// src/index.tsx
var r = (/* @__PURE__ */ e(((e) => {
	var n = t();
	e.createRoot = n.createRoot, e.hydrateRoot = n.hydrateRoot;
})))(), i = n(), a = {
	counter: () => import("./counter-tykTzBmc.js"),
	cart: () => import("./cart-BdrhoPCg.js"),
	shared: () => import("./shared-LT2UwIWt.js")
}, o = class extends HTMLElement {
	connectedCallback() {
		let e = this.dataset.demo;
		if (!Object.hasOwn(a, e)) return;
		let t = document.createElement("div");
		this.append(t);
		let n = (0, r.createRoot)(t), o = !1, s, c = (e) => {
			o || n.render(e);
		};
		this.dispose = () => {
			o = !0;
			try {
				s?.();
			} finally {
				queueMicrotask(() => {
					try {
						n.unmount();
					} finally {
						t.remove();
					}
				});
			}
		}, a[e]().then(({ mount: e }) => {
			if (!o) return e(c);
		}).then((e) => {
			o ? e?.() : (s = e ?? void 0, this.dataset.ready = "");
		}).catch((e) => {
			o || (console.error("Could not start the Reactant example", e), this.dataset.ready = "", c(/* @__PURE__ */ (0, i.jsx)("p", {
				role: "status",
				children: "This example could not start in this tab."
			})));
		});
	}
	disconnectedCallback() {
		let e = this.dispose;
		this.dispose = void 0, delete this.dataset.ready, e?.();
	}
};
customElements.get("reactant-example") || customElements.define("reactant-example", o);
