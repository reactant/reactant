import { C as e, c as t, d as n, i as r, n as i, o as a, r as o, t as s } from "./decorateMetadata-BAyvE87S.js";
import { t as c } from "./jsx-runtime-CFil0Yeo.js";
// src/counter.tsx
var l = c(), u = class {
	constructor() {
		this.count = 0;
	}
	add(e) {
		this.count += e;
	}
	reset() {
		this.count = 0;
	}
};
i([t, s("design:type", Object)], u.prototype, "count", void 0), i([
	n,
	s("design:type", Function),
	s("design:paramtypes", [Number]),
	s("design:returntype", void 0)
], u.prototype, "add", null), i([
	n,
	s("design:type", Function),
	s("design:paramtypes", []),
	s("design:returntype", void 0)
], u.prototype, "reset", null), u = i([a({ name: "counter" })], u);
var d = class extends e {
	constructor(e) {
		super(), this.counter = e;
	}
	component() {
		let e = o(() => this.counter.count);
		return /* @__PURE__ */ (0, l.jsxs)("div", {
			className: "counter-demo",
			children: [
				/* @__PURE__ */ (0, l.jsxs)("div", {
					className: "counter-readout",
					children: [/* @__PURE__ */ (0, l.jsx)("span", {
						className: "runtime-label",
						id: "counter-value-label",
						children: "Counter"
					}), /* @__PURE__ */ (0, l.jsx)("output", {
						"aria-labelledby": "counter-value-label",
						children: e
					})]
				}),
				/* @__PURE__ */ (0, l.jsxs)("div", {
					className: "runtime-controls",
					"aria-label": "Counter controls",
					role: "group",
					children: [
						/* @__PURE__ */ (0, l.jsx)("button", {
							type: "button",
							"aria-label": "Decrease count",
							onClick: () => this.counter.add(-1),
							children: "−"
						}),
						/* @__PURE__ */ (0, l.jsx)("button", {
							type: "button",
							className: "runtime-primary",
							"aria-label": "Increase count",
							onClick: () => this.counter.add(1),
							children: "+"
						}),
						/* @__PURE__ */ (0, l.jsx)("button", {
							type: "button",
							className: "runtime-clear",
							onClick: () => this.counter.reset(),
							children: "Reset"
						})
					]
				}),
				/* @__PURE__ */ (0, l.jsxs)("code", {
					className: "runtime-snapshot",
					children: ["state ", /* @__PURE__ */ (0, l.jsx)("span", { children: `{ count: ${e} }` })]
				})
			]
		});
	}
};
d = i([a(), s("design:paramtypes", [u === void 0 ? Object : u])], d);
function f(e) {
	let t = r({
		main: d,
		render: e
	});
	return t.bootstrap(), () => t.destroy();
}
export { f as mount };
