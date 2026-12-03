import { C as e, E as t, S as n, T as r, _ as i, a, b as o, c as s, d as c, g as l, h as u, i as d, l as f, m as p, n as m, o as h, p as g, r as _, t as v, v as y, w as ee, x as te, y as ne } from "./decorateMetadata-BAyvE87S.js";
import { a as re, i as ie, r as ae, t as oe } from "./jsx-runtime-CFil0Yeo.js";
// ../../packages/reactant-share/dist/esm/constants.js
var se = "@@reactant:proxyClient", ce = "@@reactant:isClient", le = "@@reactant:loadFullState", ue = "@@reactant:syncClientIdToServer", de = "@@reactant:removeClientIdToServer", fe = "@@reactant:proxyServer", pe = "@@reactant:lastAction", me = "@@reactant:syncToClients", he = "@@reactant:syncClientIdsFromClients", ge = Symbol("SharedAppOptions"), _e = "Storage", ve = Symbol("proxyExecutor"), ye = Symbol("listener"), be = Symbol("listen"), xe = Symbol("sender"), b = Symbol("requestsMap"), x = Symbol("listensMap"), S = Symbol("serializer"), C = Symbol("log"), Se = Symbol("verbose"), w = Symbol("originalListensMap"), T = Symbol("callback"), Ce = Symbol("timeout"), E = Symbol("prefix"), we = Symbol("produce"), D = Symbol("beforeEmit"), O = Symbol("beforeEmitResolve"), k = "__DATA_TRANSPORT_UUID__", Te = {
	request: "request",
	response: "response"
}, Ee = function(e, t) {
	return Ee = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
	}, Ee(e, t);
};
function A(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
	Ee(e, t);
	function n() {
		this.constructor = e;
	}
	e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
}
var j = function() {
	return j = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, j.apply(this, arguments);
};
function M(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function N(e, t, n, r) {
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
}
function P(e, t) {
	var n = {
		label: 0,
		sent: function() {
			if (a[0] & 1) throw a[1];
			return a[1];
		},
		trys: [],
		ops: []
	}, r, i, a, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
	return o.next = s(0), o.throw = s(1), o.return = s(2), typeof Symbol == "function" && (o[Symbol.iterator] = function() {
		return this;
	}), o;
	function s(e) {
		return function(t) {
			return c([e, t]);
		};
	}
	function c(s) {
		if (r) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (n = 0)), n;) try {
			if (r = 1, i && (a = s[0] & 2 ? i.return : s[0] ? i.throw || ((a = i.return) && a.call(i), 0) : i.next) && !(a = a.call(i, s[1])).done) return a;
			switch (i = 0, a && (s = [s[0] & 2, a.value]), s[0]) {
				case 0:
				case 1:
					a = s;
					break;
				case 4: return n.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					n.label++, i = s[1], s = [0];
					continue;
				case 7:
					s = n.ops.pop(), n.trys.pop();
					continue;
				default:
					if (a = n.trys, !(a = a.length > 0 && a[a.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						n = 0;
						continue;
					}
					if (s[0] === 3 && (!a || s[1] > a[0] && s[1] < a[3])) {
						n.label = s[1];
						break;
					}
					if (s[0] === 6 && n.label < a[1]) {
						n.label = a[1], a = s;
						break;
					}
					if (a && n.label < a[2]) {
						n.label = a[2], n.ops.push(s);
						break;
					}
					a[2] && n.ops.pop(), n.trys.pop();
					continue;
			}
			s = t.call(e, n);
		} catch (e) {
			s = [6, e], i = 0;
		} finally {
			r = a = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
function De(e) {
	var t = typeof Symbol == "function" && Symbol.iterator, n = t && e[t], r = 0;
	if (n) return n.call(e);
	if (e && typeof e.length == "number") return { next: function() {
		return e && r >= e.length && (e = void 0), {
			value: e && e[r++],
			done: !e
		};
	} };
	throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function Oe(e, t) {
	var n = typeof Symbol == "function" && e[Symbol.iterator];
	if (!n) return e;
	var r = n.call(e), i, a = [], o;
	try {
		for (; (t === void 0 || t-- > 0) && !(i = r.next()).done;) a.push(i.value);
	} catch (e) {
		o = { error: e };
	} finally {
		try {
			i && !i.done && (n = r.return) && n.call(r);
		} finally {
			if (o) throw o.error;
		}
	}
	return a;
}
var ke, Ae = /* @__PURE__ */ new Uint8Array(16);
function je() {
	if (!ke && (ke = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !ke)) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
	return ke(Ae);
}
var F = [];
for (let e = 0; e < 256; ++e) F.push((e + 256).toString(16).slice(1));
function Me(e, t = 0) {
	return (F[e[t + 0]] + F[e[t + 1]] + F[e[t + 2]] + F[e[t + 3]] + "-" + F[e[t + 4]] + F[e[t + 5]] + "-" + F[e[t + 6]] + F[e[t + 7]] + "-" + F[e[t + 8]] + F[e[t + 9]] + "-" + F[e[t + 10]] + F[e[t + 11]] + F[e[t + 12]] + F[e[t + 13]] + F[e[t + 14]] + F[e[t + 15]]).toLowerCase();
}
var Ne = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
function Pe(e, t, n) {
	if (Ne.randomUUID && !e) return Ne.randomUUID();
	e ||= {};
	let r = e.random || (e.rng || je)();
	return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, Me(r);
}
var Fe = function() {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}, Ie = function() {
	return Pe({ rng: function() {
		for (var e = Array(16), t, n = 0; n < 16; n++) n & 3 || (t = Math.random() * 4294967296), e[n] = t >>> ((n & 3) << 3) & 255;
		return e;
	} });
}, Le, Re = 6e4, ze = !0, Be = !1, Ve = "DataTransport", I = function(e, t) {
	return `${e}-${t.toString()}`;
}, He = function(e, t) {
	return t.replace(RegExp(`^${e}-`), "");
}, L = function() {
	function e(e) {
		var t = e.listener, n = e.sender, r = e.timeout, i = r === void 0 ? Re : r, a = e.verbose, o = a !== void 0 && a, s = e.prefix, c = s === void 0 ? Ve : s, l = e.listenKeys, u = l === void 0 ? [] : l, d = e.checkListen, f = d === void 0 || d, p = e.serializer, m = e.logger, h = this;
		this[Le] = /* @__PURE__ */ new Map(), this.id = Ie(), this[x] = this[x] ?? /* @__PURE__ */ new Map(), this[w] = this[w] ?? /* @__PURE__ */ new Map(), this[ye] = t.bind(this), this[xe] = n.bind(this), this[Ce] = i, this[E] = c, this[S] = p, this[Se] = o, this[C] = m, new Set(u).forEach(function(e) {
			var t, n = h[e];
			typeof n != "function" && console.warn(`'${e}' is NOT a methods or function.`), h[w].set(e, n), Object.assign(h, (t = {}, t[e] = function() {
				throw Error(`The method '${e}' is a listen function that can NOT be actively called.`);
			}, t));
		}), this[w].forEach(function(e, t) {
			h[we](t, e);
		}), this[be] = function(e) {
			if (h[Se] && (typeof h[C] == "function" && e ? h[C](e) : console.info("DataTransport Receive: ", e)), e?.[k]) {
				var t = He(h[E], e.action), n = typeof h[t] == "function";
				if (e.type === Te.response) {
					var r = h[b].get(e[k]);
					if (r) {
						var i = e.response;
						r(typeof i == "string" && h[S]?.parse ? h[S].parse(i) : i);
					} else n && f && console.warn(`The type '${e.action}' event '${e[k]}' has been resolved. Please check for a duplicate response.`);
				} else if (e.type === Te.request) {
					var a = h[x].get(e.action);
					if (typeof a == "function") {
						var o = e.request;
						a(typeof o == "string" && h[S]?.parse ? h[S].parse(o) : o, j(j({}, e), {
							transportId: e[k],
							hasRespond: e.hasRespond
						}));
					} else n && f && console.error(`The listen method or function '${t}' is NOT decorated by decorator '@listen' or be added 'listenKeys' list.`);
				}
			}
		};
		var g = this[ye](this[be]);
		this.dispose = function() {
			if (typeof g == "function") return h[b].clear(), h[x].clear(), h[w].clear(), g();
			console.warn(`The return value of the the '${h.constructor.name}' transport's listener should be a 'dispose' function for removing the listener`);
		};
	}
	return e.prototype[Le = b, we] = function(e, t) {
		var n = this, r = I(this[E], e);
		this[x].set(r, function(i, a) {
			return N(n, void 0, void 0, function() {
				var n, o, s, c = a.hasRespond, l = a.transportId;
				a.request;
				var u = M(a, [
					"hasRespond",
					"transportId",
					"request"
				]);
				return P(this, function(a) {
					switch (a.label) {
						case 0: return typeof t == "function" ? [4, t.apply(this, i)] : [3, 2];
						case 1: return n = a.sent(), c ? (o = j(j({}, u), (s = {
							action: r,
							response: n !== void 0 && this[S]?.stringify ? this[S].stringify(n) : n,
							hasRespond: c
						}, s[k] = l, s.type = Te.response, s.responseId = this.id, s)), this[xe](o), [3, 3]) : [2];
						case 2: throw Error(`The listener for event ${e} should be a function.`);
						case 3: return [2];
					}
				});
			});
		});
	}, e.prototype.listen = function(e, t) {
		var n = this;
		if (typeof e == "string") {
			if (this[w].get(e)) throw Error(`Failed to listen to the event "${e}", the event "${e}" is already listened to.`);
			if (typeof t == "function") this[w].set(e, t), this[we](e, t);
			else throw Error(`The listener for event ${e} should be a function.`);
		} else throw Error(`The event name "${e.toString()}" is not a string, it should be a string.`);
		return function() {
			n[w].delete(e);
			var t = I(n[E], e);
			n[x].delete(t);
		};
	}, e.prototype.emit = function(e) {
		var t = [...arguments].slice(1);
		return N(this, void 0, void 0, function() {
			var n, r, i, a, o, s, c, l, u, d, f, p = this;
			return P(this, function(m) {
				switch (m.label) {
					case 0:
						if (n = typeof e == "object" ? e : {}, r = n.respond ?? ze, i = n.silent ?? Be, a = n.timeout ?? this[Ce], o = n.name ?? e, s = Ie(), !o || typeof o != "string") throw Error("The event name should be a string, and it's required.");
						return c = I(this[E], o), l = j(j({}, n._extra ? { _extra: n._extra } : {}), (f = {
							type: Te.request,
							action: c,
							request: t !== void 0 && this[S]?.stringify ? this[S].stringify(t) : t,
							hasRespond: r
						}, f[k] = s, f.requestId = this.id, f)), this[Se] && (typeof this[C] == "function" ? this[C](l) : console.info("DataTransport Send: ", l)), r ? [3, 3] : !this[D] || n.skipBeforeEmit ? [3, 2] : [4, this[D]];
					case 1: m.sent(), m.label = 2;
					case 2: return this[xe](l), [2, Promise.resolve(void 0)];
					case 3: return d = Promise.race([new Promise(function(e) {
						return N(p, void 0, void 0, function() {
							return P(this, function(t) {
								switch (t.label) {
									case 0: return !this[D] || n.skipBeforeEmit ? [3, 2] : [4, this[D]];
									case 1: t.sent(), t.label = 2;
									case 2: return this[b].set(s, e), this[xe](l), [2];
								}
							});
						});
					}), new Promise(function(e, t) {
						u = setTimeout(function() {
							t();
						}, a);
					})]), [2, d.then(function(e) {
						return clearTimeout(u), p[b].delete(s), e;
					}).catch(function(e) {
						if (clearTimeout(u), p[b].delete(s), e === void 0) {
							if (i) return;
							console.warn(`The event '${c}' timed out for ${a} seconds...`, l);
						} else throw e;
					})];
				}
			});
		});
	}, e;
}(), Ue = "iframe-connect", We = {
	Main: function(e) {
		A(t, e);
		function t(t) {
			var n = this, r = t.iframe, i = r === void 0 ? document.querySelector("iframe") : r, a = t.targetOrigin, o = a === void 0 ? "*" : a, s = t.listener, c = s === void 0 ? function(e) {
				var t = function(t) {
					var n = t.data, r = t.source, a = i.contentWindow;
					if (a && a === r) return e(n);
				};
				return window.addEventListener("message", t), function() {
					window.removeEventListener("message", t);
				};
			} : s, l = t.sender, u = l === void 0 ? function(e) {
				i ? i.contentWindow.postMessage(e, o) : window.frames[0] ? window.frames[0].postMessage(e, o) : console.error("The current page does not have any iframe elements");
			} : l, d = t.skipConnectionCheck, f = M(t, [
				"iframe",
				"targetOrigin",
				"listener",
				"sender",
				"skipConnectionCheck"
			]);
			if (n = e.call(this, j(j({}, f), {
				listener: c,
				sender: u
			})) || this, !d) {
				var p = function() {
					n.emit({
						name: Ue,
						silent: !0,
						skipBeforeEmit: !0
					}).then(function(e) {
						e && n[O]();
					});
				};
				p(), n[D] = new Promise(function(e) {
					n[O] = e;
				}), n.listen(Ue, function() {
					return N(n, void 0, void 0, function() {
						return P(this, function(e) {
							return this[O](), [2, !0];
						});
					});
				}), i?.addEventListener("load", function() {
					n[D] = new Promise(function(e) {
						n[O] = e;
					}), p();
				});
			}
			return n;
		}
		return t;
	}(L),
	IFrame: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = this, r = t.targetOrigin, i = r === void 0 ? "*" : r, a = t.listener, o = a === void 0 ? function(e) {
				var t = function(t) {
					return e(t.data);
				};
				return window.addEventListener("message", t), function() {
					window.removeEventListener("message", t);
				};
			} : a, s = t.sender, c = s === void 0 ? function(e) {
				return window.parent.postMessage(e, i);
			} : s, l = t.skipConnectionCheck, u = M(t, [
				"targetOrigin",
				"listener",
				"sender",
				"skipConnectionCheck"
			]);
			return n = e.call(this, j(j({}, u), {
				listener: o,
				sender: c
			})) || this, l || (n.emit({
				name: Ue,
				silent: !0
			}).then(function(e) {
				e && n[O]();
			}), n[D] = new Promise(function(e) {
				n[O] = e;
			}), n.listen(Ue, function() {
				return N(n, void 0, void 0, function() {
					return P(this, function(e) {
						return this[O](), [2, !0];
					});
				});
			})), n;
		}
		return t;
	}(L)
}, Ge = "worker-connect", Ke = {
	Main: function(e) {
		A(t, e);
		function t(t) {
			var n = this, r = t.worker, i = t.listener, a = i === void 0 ? function(e) {
				var t = function(t) {
					e(t.data);
				};
				return r.addEventListener("message", t), function() {
					r.removeEventListener("message", t);
				};
			} : i, o = t.sender, s = o === void 0 ? function(e) {
				var t = e.transfer ?? [];
				delete e.transfer, r.postMessage(e, t);
			} : o, c = M(t, [
				"worker",
				"listener",
				"sender"
			]);
			return n = e.call(this, j(j({}, c), {
				listener: a,
				sender: s
			})) || this, n._connected = !1, n._handleConnectCallbacks = function() {
				return N(n, void 0, void 0, function() {
					return P(this, function(e) {
						return this._connected || (this._connected = !0, this._onConnectCallback.forEach(function(e) {
							e();
						}), this._onConnectCallback.clear()), [2];
					});
				});
			}, n._onConnectCallback = /* @__PURE__ */ new Set(), n.emit({
				name: Ge,
				respond: !0,
				silent: !0
			}).then(n._handleConnectCallbacks), n.listen(Ge, n._handleConnectCallbacks), n;
		}
		return t.prototype.onConnect = function(e) {
			var t = this;
			return this._connected ? e() : (this._onConnectCallback.add(e), function() {
				t._onConnectCallback.delete(e);
			});
		}, t;
	}(L),
	Worker: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = this, r = t.listener, i = r === void 0 ? function(e) {
				var t = (function(t) {
					e(t.data);
				});
				return self.addEventListener("message", t), function() {
					self.removeEventListener("message", t);
				};
			} : r, a = t.sender, o = a === void 0 ? function(e) {
				var t = e.transfer ?? [];
				delete e.transfer, postMessage(e, t);
			} : a, s = M(t, ["listener", "sender"]);
			return n = e.call(this, j(j({}, s), {
				listener: i,
				sender: o
			})) || this, n._handleConnectCallbacks = function() {
				return N(n, void 0, void 0, function() {
					return P(this, function(e) {
						return this._connected || (this._connected = !0, this._onConnectCallback.forEach(function(e) {
							e();
						}), this._onConnectCallback.clear()), [2];
					});
				});
			}, n._connected = !1, n._onConnectCallback = /* @__PURE__ */ new Set(), n.emit({
				name: Ge,
				respond: !0,
				silent: !0
			}).then(n._handleConnectCallbacks), n.listen(Ge, n._handleConnectCallbacks), n;
		}
		return t.prototype.onConnect = function(e) {
			var t = this;
			return this._connected ? e() : (this._onConnectCallback.add(e), function() {
				t._onConnectCallback.delete(e);
			});
		}, t;
	}(L)
}, R = "sharedworker-connect", qe = "sharedworker-disconnect", Je = {
	Client: function(e) {
		A(t, e);
		function t(t) {
			var n = this, r = t.worker, i = t.listener, a = i === void 0 ? function(e) {
				var t = function(t) {
					e(t.data);
				};
				return r.port.addEventListener("message", t), r.port.start(), function() {
					r.port.removeEventListener("message", t);
				};
			} : i, o = t.sender, s = o === void 0 ? function(e) {
				var t = e.transfer ?? [];
				delete e.transfer, r.port.postMessage(e, t);
			} : o, c = M(t, [
				"worker",
				"listener",
				"sender"
			]);
			return n = e.call(this, j(j({}, c), {
				listener: a,
				sender: s
			})) || this, n._connected = !1, n._onConnectCallback = /* @__PURE__ */ new Set(), window.addEventListener("pagehide", function() {
				n.emit({
					name: qe,
					respond: !1
				}, n.id);
			}), n.listen(R, function() {
				return N(n, void 0, void 0, function() {
					var e = this;
					return P(this, function(t) {
						return Promise.resolve().then(function() {
							e._handleConnect();
						}), [2, this.id];
					});
				});
			}), n.emit({
				name: R,
				respond: !1,
				silent: !0
			}), n;
		}
		return t.prototype._handleConnect = function() {
			this._connected || (this._connected = !0, this._onConnectCallback.forEach(function(e) {
				e();
			}));
		}, t.prototype.onConnect = function(e) {
			var t = this;
			return this._onConnectCallback.add(e), function() {
				t._onConnectCallback.delete(e);
			};
		}, t;
	}(L),
	Worker: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = this, r = t.listener, i = r === void 0 ? function(e) {
				var t = this;
				return this[T] = e, function() {
					t.ports.forEach(function(e) {
						e._handler && e.removeEventListener("message", e._handler), delete e._handler;
					}), self.close();
				};
			} : r, a = t.sender, o = a === void 0 ? function(e) {
				var t = e.transfer ?? [];
				delete e.transfer;
				var r = e._extra?._port;
				r ? (delete e._extra._port, r.postMessage(e, t)) : e.type === "response" && n.ports.has(e.requestId) ? n.ports.get(e.requestId).postMessage(e, t) : (n.ports.forEach(function(n) {
					try {
						n.postMessage(e, t);
					} catch (e) {
						console.error(e);
					}
				}), n.tempPorts.forEach(function(n) {
					try {
						n.postMessage(e, t);
					} catch (e) {
						console.error(e);
					}
				}));
			} : a, s = M(t, ["listener", "sender"]);
			n = e.call(this, j(j({}, s), {
				listener: i,
				sender: o
			})) || this, n.ports = /* @__PURE__ */ new Map(), n.tempPorts = /* @__PURE__ */ new Set(), n._onConnectCallback = /* @__PURE__ */ new Set(), n._onDisconnectCallback = /* @__PURE__ */ new Set();
			var c = I(n[E], qe), l = I(n[E], R);
			return self.addEventListener("connect", function(e) {
				return N(n, void 0, void 0, function() {
					var t, n, r, i = this;
					return P(this, function(a) {
						switch (a.label) {
							case 0: t = e.ports[0], t._handler = function(e) {
								var n = e.data;
								n.hasRespond && (n._extra = n._extra ?? {}, n._extra._port = t), n.action === c && i.ports.has(n.requestId) && (i.ports.delete(n.requestId), i._onDisconnectCallback.forEach(function(e) {
									e(n.requestId);
								})), n.type === "request" && n.action === l && (i.emit({
									name: R,
									_extra: { _port: t },
									silent: !0,
									respond: !1
								}), i._handleConnect(n.requestId, t)), i[T](n);
							}, t.addEventListener("message", t._handler), t.start(), this.tempPorts.add(t), a.label = 1;
							case 1: return a.trys.push([
								1,
								3,
								,
								4
							]), [4, this.emit({
								name: R,
								_extra: { _port: t },
								silent: !0
							})];
							case 2: return n = a.sent(), this._handleConnect(n, t), [3, 4];
							case 3: return r = a.sent(), this.tempPorts.delete(t), console.error(r), [3, 4];
							case 4: return [2];
						}
					});
				});
			}), n;
		}
		return t.prototype.onConnect = function(e) {
			var t = this;
			return this._onConnectCallback.add(e), function() {
				t._onConnectCallback.delete(e);
			};
		}, t.prototype._handleConnect = function(e, t) {
			e && !this.ports.has(e) && (this.ports.set(e, t), this.tempPorts.delete(t), this._onConnectCallback.forEach(function(t) {
				t(e);
			}));
		}, t.prototype.onDisconnect = function(e) {
			var t = this;
			return this._onDisconnectCallback.add(e), function() {
				t._onDisconnectCallback.delete(e);
			};
		}, t;
	}(L)
}, Ye = !0, Xe = function(e, t) {
	try {
		return t && Fe() ? JSON.stringify(e) : e;
	} catch (t) {
		throw console.error("Failed to stringify:", e), t;
	}
}, Ze = function(e, t) {
	try {
		return typeof e == "string" && t && Fe() ? JSON.parse(e) : e;
	} catch {
		console.error("Failed to parse:", e);
	}
	return e;
}, Qe = {
	Client: function(e) {
		A(t, e);
		function t(t) {
			var n = t.worker, r = t.useOnSafari, i = r === void 0 ? Ye : r, a = t.listener, o = a === void 0 ? function(e) {
				var t = function(t) {
					e(Ze(t.data, i));
				};
				return navigator.serviceWorker.addEventListener("message", t), function() {
					navigator.serviceWorker.removeEventListener("message", t);
				};
			} : a, s = t.sender, c = s === void 0 ? function(e) {
				var t = e.transfer ?? [];
				delete e.transfer, n.postMessage(e, t);
			} : s, l = M(t, [
				"worker",
				"useOnSafari",
				"listener",
				"sender"
			]);
			return e.call(this, j(j({}, l), {
				listener: o,
				sender: c
			})) || this;
		}
		return t;
	}(L),
	Service: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = this, r = t.useOnSafari, i = r === void 0 ? Ye : r, a = t.listener, o = a === void 0 ? function(e) {
				var t = function(t) {
					var n = t.data;
					n._clientId = t.source.id, e(n);
				};
				return self.addEventListener("message", t), function() {
					return self.removeEventListener("message", t);
				};
			} : a, s = t.sender, c = s === void 0 ? function(e) {
				return N(n, void 0, void 0, function() {
					var t, n, r, a;
					return P(this, function(o) {
						switch (o.label) {
							case 0: return t = e.transfer || [], delete e.transfer, n = Xe(e, i), e._clientId ? [4, self.clients.get(e._clientId)] : [3, 2];
							case 1: return r = o.sent(), r ? (delete e._clientId, r.postMessage(n, t), [2]) : (console.warn(`The client "${e._clientId}" is closed.`), [2]);
							case 2: return a = e._extra?._client, a ? (delete e._extra._client, a.postMessage(n, t), [2]) : (self.clients.matchAll().then(function(e) {
								return e.map(function(e) {
									return e.postMessage(n, t);
								});
							}), [2]);
						}
					});
				});
			} : s, l = M(t, [
				"useOnSafari",
				"listener",
				"sender"
			]);
			return n = e.call(this, j(j({}, l), {
				listener: o,
				sender: c
			})) || this, self.addEventListener("activate", function(e) {
				e.waitUntil(self.clients.claim());
			}), n;
		}
		return t;
	}(L)
}, $e = "$$BroadcastChannel_Transport$$", et = function(e) {
	A(t, e);
	function t(t) {
		t === void 0 && (t = {});
		var n = t.channel, r = n === void 0 ? $e : n, i = t.broadcastChannel, a = i === void 0 ? new BroadcastChannel(r) : i, o = t.listener, s = o === void 0 ? function(e) {
			var t = function(t) {
				e(t.data);
			};
			return a.addEventListener("message", t), function() {
				a.removeEventListener("message", t);
			};
		} : o, c = t.sender, l = c === void 0 ? function(e) {
			return a.postMessage(e);
		} : c, u = M(t, [
			"channel",
			"broadcastChannel",
			"listener",
			"sender"
		]);
		return e.call(this, j(j({}, u), {
			listener: s,
			sender: l
		})) || this;
	}
	return t;
}(L), tt = "$$Electron_Transport$$", nt = {
	Main: function(e) {
		A(t, e);
		function t(t) {
			var n = t.ipcMain, r = t.browserWindow, i = t.channel, a = i === void 0 ? tt : i, o = t.listener, s = o === void 0 ? function(e) {
				var t = function(t, n) {
					e(n);
				};
				return n.on(a, t), function() {
					n.off(a, t);
				};
			} : o, c = t.sender, l = c === void 0 ? function(e) {
				return r.webContents.send(a, e);
			} : c, u = M(t, [
				"ipcMain",
				"browserWindow",
				"channel",
				"listener",
				"sender"
			]);
			return e.call(this, j(j({}, u), {
				listener: s,
				sender: l
			})) || this;
		}
		return t;
	}(L),
	Renderer: function(e) {
		A(t, e);
		function t(t) {
			var n = t.ipcRenderer, r = t.channel, i = r === void 0 ? tt : r, a = t.listener, o = a === void 0 ? function(e) {
				var t = function(t, n) {
					e(n);
				};
				return n.on(i, t), function() {
					n.off(i, t);
				};
			} : a, s = t.sender, c = s === void 0 ? function(e) {
				return n.send(i, e);
			} : s, l = M(t, [
				"ipcRenderer",
				"channel",
				"listener",
				"sender"
			]);
			return e.call(this, j(j({}, l), {
				listener: o,
				sender: c
			})) || this;
		}
		return t;
	}(L)
}, z = function() {
	return typeof window < "u" ? window : z === void 0 ? typeof self < "u" ? self : {} : z;
}(), rt = "__DATA_TRANSPORT_BROWSER_EXTENSIONS__", it = function(e) {
	A(t, e);
	function t(t) {
		t === void 0 && (t = {});
		var n = t.browser, r = n === void 0 ? z.browser ?? z.chrome : n, i = t.listener, a = i === void 0 ? function(e) {
			this[T] = e;
			var t = function(t, n, r) {
				return t._sendResponse = r, e(t), !0;
			};
			return r.runtime.onMessage.addListener(t), function() {
				r.runtime.onMessage.removeListener(t);
			};
		} : i, o = t.sender, s = o === void 0 ? function(e) {
			if (e._sendResponse) {
				var t = e._sendResponse;
				delete e._sendResponse, t(e);
			} else r.runtime.sendMessage(e, {}, this[T]);
		} : o, c = M(t, [
			"browser",
			"listener",
			"sender"
		]);
		return e.call(this, j(j({}, c), {
			listener: a,
			sender: s
		})) || this;
	}
	return t;
}(L), at = "sharedworker-connect", ot = {
	Main: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = this, r = t.browser, i = r === void 0 ? z.browser ?? z.chrome : r, a = t.listener, o = a === void 0 ? function(e) {
				var t = this;
				return this[T] = e, function() {
					t.ports.forEach(function(e) {
						e.disconnect();
					});
				};
			} : a, s = t.sender, c = s === void 0 ? function(e) {
				var t = e._extra?._port;
				t ? (delete e._port, t.postMessage(e)) : e.type === "response" && this.ports.has(e.requestId) ? this.ports.get(e.requestId).postMessage(e) : this.ports.forEach(function(t) {
					try {
						t.postMessage(e);
					} catch (e) {
						console.error(e);
					}
				});
			} : s, l = M(t, [
				"browser",
				"listener",
				"sender"
			]);
			return n = e.call(this, j(j({}, l), {
				listener: o,
				sender: c
			})) || this, n.ports = /* @__PURE__ */ new Map(), n._onConnectCallback = /* @__PURE__ */ new Set(), n._onDisconnectCallback = /* @__PURE__ */ new Set(), i.runtime.onConnect.addListener(function(e) {
				return N(n, void 0, void 0, function() {
					var t, n, r = this;
					return P(this, function(i) {
						switch (i.label) {
							case 0: return e.name === rt ? (t = function(t) {
								t._extra = t._extra ?? {}, t._extra._port = e, r[T](t);
							}, e.onMessage.addListener(t), e.onDisconnect.addListener(function() {
								e.onMessage.removeListener(t), r.ports.forEach(function(t, n) {
									t === e && r.ports.delete(n);
								}), r._onDisconnectCallback.forEach(function(e) {
									e(n);
								});
							}), [4, this.emit({
								name: at,
								_extra: { _port: e }
							})]) : [3, 2];
							case 1: n = i.sent(), this.ports.set(n, e), this._onConnectCallback.forEach(function(e) {
								e(n);
							}), i.label = 2;
							case 2: return [2];
						}
					});
				});
			}), n;
		}
		return t.prototype.onConnect = function(e) {
			var t = this;
			return this._onConnectCallback.add(e), function() {
				t._onConnectCallback.delete(e);
			};
		}, t.prototype.onDisconnect = function(e) {
			var t = this;
			return this._onDisconnectCallback.add(e), function() {
				t._onDisconnectCallback.delete(e);
			};
		}, t;
	}(L),
	Client: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = this, r = t.browser, i = r === void 0 ? z.browser ?? z.chrome : r, a = t.port, o = a === void 0 ? i.runtime.connect({ name: rt }) : a, s = t.listener, c = s === void 0 ? function(e) {
				var t = function(t) {
					e(t);
				};
				return o.onMessage.addListener(t), function() {
					o.onMessage.removeListener(t);
				};
			} : s, l = t.sender, u = l === void 0 ? function(e) {
				o.postMessage(e);
			} : l, d = M(t, [
				"browser",
				"port",
				"listener",
				"sender"
			]);
			return n = e.call(this, j(j({}, d), {
				listener: c,
				sender: u
			})) || this, n._onConnectCallback = /* @__PURE__ */ new Set(), n.listen(at, function() {
				return N(n, void 0, void 0, function() {
					var e = this;
					return P(this, function(t) {
						return Promise.resolve().then(function() {
							e._onConnectCallback.forEach(function(e) {
								e();
							});
						}), [2, this.id];
					});
				});
			}), n;
		}
		return t.prototype.onConnect = function(e) {
			var t = this;
			return this._onConnectCallback.add(e), function() {
				t._onConnectCallback.delete(e);
			};
		}, t;
	}(L)
}, st = 61440, ct = 65536, lt = 6e4, ut = function(e) {
	A(t, e);
	function t(t) {
		var n = this, r = t.peer, i = t.listener, a = i === void 0 ? function(e) {
			var t = function(t) {
				var r, i, a = JSON.parse(t), o = Object.prototype.hasOwnProperty.call(a, "request") ? "request" : "response", s = n.receiveBuffer.get(a.__DATA_TRANSPORT_UUID__) ?? {
					data: [],
					timestamp: Date.now()
				};
				if (n.receiveBuffer.set(a.__DATA_TRANSPORT_UUID__, s), s.data[a.chunkId] = a[o], s.data.length = a.length, s.timestamp = Date.now(), s.data.filter(function(e) {
					return e;
				}).length === a.length) {
					var c = JSON.parse(s.data.join(""));
					a[o] = o === "request" ? c : c[0], delete a.length, e(a), n.receiveBuffer.delete(a.__DATA_TRANSPORT_UUID__);
					try {
						for (var l = De(n.receiveBuffer), u = l.next(); !u.done; u = l.next()) {
							var d = Oe(u.value, 2), f = d[0], p = d[1];
							Date.now() - p.timestamp > lt && n.receiveBuffer.delete(f);
						}
					} catch (e) {
						r = { error: e };
					} finally {
						try {
							u && !u.done && (i = l.return) && i.call(l);
						} finally {
							if (r) throw r.error;
						}
					}
				}
			};
			return r.on("data", t), function() {
				r.off("data", t);
			};
		} : i, o = t.sender, s = o === void 0 ? function(e) {
			var t, n = Object.prototype.hasOwnProperty.call(e, "request") ? "request" : "response";
			e[n] = JSON.stringify(n === "request" ? e.request : e.response === void 0 ? [] : [e.response]);
			for (var i = 0, a = Math.ceil(e[n].length / st); e[n].length > 0;) {
				var o = j(j({}, e), (t = {}, t[n] = e[n].slice(0, st), t.chunkId = i, t.length = a, t));
				r.send(JSON.stringify(o)), e[n] = e[n].slice(st), i += 1;
			}
		} : o, c = M(t, [
			"peer",
			"listener",
			"sender"
		]);
		if (n = e.call(this, j(j({}, c), {
			listener: a,
			sender: s
		})) || this, n.receiveBuffer = /* @__PURE__ */ new Map(), r) {
			var l = !1, u = [], d = r.send.bind(r), f = function() {
				l = !1;
				for (var e = u.shift(), t = function() {
					if (r._channel.bufferedAmount && r._channel.bufferedAmount > ct) {
						l = !0, u.unshift(e);
						var t = function() {
							r._channel.removeEventListener("bufferedamountlow", t), f();
						};
						return r._channel.addEventListener("bufferedamountlow", t), { value: void 0 };
					}
					try {
						d(e), e = u.shift();
					} catch (e) {
						throw Error(`Error send message to peer: ${e.message}`);
					}
				}; e;) {
					var n = t();
					if (typeof n == "object") return n.value;
				}
			};
			r.send = function(e) {
				u.push(e), l || f();
			};
		}
		return n;
	}
	return t;
}(L), dt = function(e) {
	A(t, e);
	function t(t) {
		var n = t.targetOrigin, r = n === void 0 ? "*" : n, i = t.listener, a = i === void 0 ? function(e) {
			var t = function(t) {
				return e(t.data);
			};
			return window.addEventListener("message", t), function() {
				window.removeEventListener("message", t);
			};
		} : i, o = t.sender, s = o === void 0 ? function(e) {
			window.postMessage(e, r);
		} : o, c = M(t, [
			"targetOrigin",
			"listener",
			"sender"
		]);
		return e.call(this, j(j({}, c), {
			listener: a,
			sender: s
		})) || this;
	}
	return t;
}(L), ft = {
	Main: function(e) {
		A(t, e);
		function t(t) {
			var n = t.child, r = t.listener, i = r === void 0 ? function(e) {
				var t = function(t) {
					e(t);
				};
				return n.on("message", t), function() {
					n.off("message", t);
				};
			} : r, a = t.sender, o = a === void 0 ? function(e) {
				n.send(e);
			} : a, s = M(t, [
				"child",
				"listener",
				"sender"
			]);
			return e.call(this, j(j({}, s), {
				listener: i,
				sender: o
			})) || this;
		}
		return t;
	}(L),
	Child: function(e) {
		A(t, e);
		function t(t) {
			t === void 0 && (t = {});
			var n = t.listener, r = n === void 0 ? function(e) {
				var t = function(t) {
					e(t);
				};
				return process.on("message", t), function() {
					process.off("message", t);
				};
			} : n, i = t.sender, a = i === void 0 ? function(e) {
				process.send(e);
			} : i, o = M(t, ["listener", "sender"]);
			return e.call(this, j(j({}, o), {
				listener: r,
				sender: a
			})) || this;
		}
		return t;
	}(L)
}, pt = {
	Base: L,
	MessageTransport: dt,
	IFrameMain: We.Main,
	IFrameInternal: We.IFrame,
	BrowserExtensions: it,
	BrowserExtensionsMain: ot.Main,
	BrowserExtensionsClient: ot.Client,
	ElectronMain: nt.Main,
	ElectronRenderer: nt.Renderer,
	ServiceWorkerClient: Qe.Client,
	ServiceWorkerService: Qe.Service,
	WebWorkerClient: Ke.Main,
	WebWorkerInternal: Ke.Worker,
	WebRTC: ut,
	Broadcast: et,
	SharedWorkerClient: Je.Client,
	SharedWorkerInternal: Je.Worker,
	MainProcess: ft.Main,
	ChildProcess: ft.Child
}, B = function(e, t) {
	return new pt[e](t);
}, mt = Symbol("LastActionOptions");
// ../../packages/reactant-last-action/dist/esm/lastAction.js
function ht(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function gt(e) {
	if (Array.isArray(e)) return e;
}
function _t(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function vt(e, t, n) {
	return t = Ct(t), Pt(e, Tt() ? Reflect.construct(t, n || [], Ct(e).constructor) : t.apply(e, n));
}
function yt(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function bt(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function xt(e, t, n) {
	return t && bt(e.prototype, t), n && bt(e, n), e;
}
function St(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ct(e) {
	return Ct = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, Ct(e);
}
function wt(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && Ft(e, t);
}
function Tt() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (Tt = function() {
		return !!e;
	})();
}
function Et(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Dt(e, t) {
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
function Ot() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function kt(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			St(e, t, n[t]);
		});
	}
	return e;
}
function At(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function jt(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : At(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function Mt(e, t) {
	if (e == null) return {};
	var n = {}, r, i, a;
	if (typeof Reflect < "u" && Reflect.ownKeys) {
		for (r = Reflect.ownKeys(Object(e)), a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
		return n;
	}
	if (n = Nt(e, t), Object.getOwnPropertySymbols) for (r = Object.getOwnPropertySymbols(e), a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
	return n;
}
function Nt(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.getOwnPropertyNames(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
	return n;
}
function Pt(e, t) {
	return t && (Vt(t) === "object" || typeof t == "function") ? t : _t(e);
}
function Ft(e, t) {
	return Ft = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, Ft(e, t);
}
function It(e, t) {
	return gt(e) || Dt(e, t) || Ht(e, t) || Ot();
}
function Lt(e) {
	return gt(e) || Et(e) || Ht(e) || Ot();
}
function Rt(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function zt(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
function Bt(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
function Vt(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
function Ht(e, t) {
	if (e) {
		if (typeof e == "string") return ht(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return ht(e, t);
	}
}
var V = /*#__PURE__*/ function(e) {
	wt(t, e);
	function t(e) {
		yt(this, t);
		var n = vt(this, t);
		return n.options = e, n.stateKey = n.options?.stateKey ?? "lastAction", n;
	}
	var r = t.prototype;
	return r.beforeCombineRootReducers = function(e) {
		var t = this;
		if (Object.prototype.hasOwnProperty.call(e, this.stateKey)) throw Error(`The identifier '${this.stateKey}' has a duplicate name, please reset the option 'stateKey' of 'LastAction' module.`);
		return Object.assign(e, St({}, this.stateKey, function() {
			var e = Lt([arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : void 0, arguments.length > 1 ? arguments[1] : void 0]), n = e[0], r = n === void 0 ? null : n, i = It(e.slice(1), 1)[0], a = i._inversePatches, o = i.state, s = i.rehydrate, c = i.register, l = Mt(i, [
				"_inversePatches",
				"state",
				"rehydrate",
				"register"
			]), u, d = typeof s == "function" || s == null ? {} : { rehydrate: s }, f = typeof c == "function" || c == null ? {} : { register: c }, p = l._reactant === "REACTANT_ACTION" ? {} : {
				state: o,
				_inversePatches: a
			}, m = r?._sequence ?? 0, h = (u = t.options)?.ignoreAction?.call(u, l);
			return jt(kt({}, l, d, f, p), { _sequence: h ? m : m + 1 });
		}));
	}, xt(t, [{
		key: "sequence",
		get: function() {
			return this._sequence ?? this.action?._sequence ?? 0;
		},
		set: function(e) {
			this._sequence = e;
		}
	}, {
		key: "action",
		get: function() {
			return this[n]?.getState()[this.stateKey] ?? null;
		}
	}]), t;
}(a);
V = Rt([
	h(),
	Bt(0, r(mt)),
	zt("design:type", Function),
	zt("design:paramtypes", [typeof ILastActionOptions > "u" ? Object : ILastActionOptions])
], V);
var Ut = function() {
	return Math.random().toString(36).slice(2);
}, Wt = !!globalThis.SharedWorkerGlobalScope;
// ../../packages/reactant-share/dist/esm/modules/portDetector.js
function Gt(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function Kt(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				Gt(a, r, i, o, s, "next", e);
			}
			function s(e) {
				Gt(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
function qt(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Jt(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function Yt(e, t, n) {
	return t && Jt(e.prototype, t), n && Jt(e, n), e;
}
function Xt(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Zt(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			Xt(e, t, n[t]);
		});
	}
	return e;
}
function Qt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function $t(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Qt(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function en(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function tn(e, t) {
	var n, r, i, a = {
		label: 0,
		sent: function() {
			if (i[0] & 1) throw i[1];
			return i[1];
		},
		trys: [],
		ops: []
	}, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype), s = Object.defineProperty;
	return s(o, "next", { value: c(0) }), s(o, "throw", { value: c(1) }), s(o, "return", { value: c(2) }), typeof Symbol == "function" && s(o, Symbol.iterator, { value: function() {
		return this;
	} }), o;
	function c(e) {
		return function(t) {
			return l([e, t]);
		};
	}
	function l(s) {
		if (n) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (a = 0)), a;) try {
			if (n = 1, r && (i = s[0] & 2 ? r.return : s[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, s[1])).done) return i;
			switch (r = 0, i && (s = [s[0] & 2, i.value]), s[0]) {
				case 0:
				case 1:
					i = s;
					break;
				case 4: return a.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					a.label++, r = s[1], s = [0];
					continue;
				case 7:
					s = a.ops.pop(), a.trys.pop();
					continue;
				default:
					if (i = a.trys, !(i = i.length > 0 && i[i.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						a = 0;
						continue;
					}
					if (s[0] === 3 && (!i || s[1] > i[0] && s[1] < i[3])) {
						a.label = s[1];
						break;
					}
					if (s[0] === 6 && a.label < i[1]) {
						a.label = i[1], i = s;
						break;
					}
					if (i && a.label < i[2]) {
						a.label = i[2], a.ops.push(s);
						break;
					}
					i[2] && a.ops.pop(), a.trys.pop();
					continue;
			}
			s = t.call(e, a);
		} catch (e) {
			s = [6, e], r = 0;
		} finally {
			n = i = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
function nn(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
function rn(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
var H = /*#__PURE__*/ function() {
	function e(t, r) {
		var i = this;
		qt(this, e), this.sharedAppOptions = t, this.lastAction = r, this.serverCallbacks = /* @__PURE__ */ new Set(), this.clientCallbacks = /* @__PURE__ */ new Set(), this.clientDestroyCallbacks = /* @__PURE__ */ new Set(), this.clientId = null, this.allowDisableSync = function() {
			return !0;
		}, this.clientIds = [], this.serverHooks = {}, this.isolatedModules = [], this.onServer = function(e) {
			if (typeof e != "function") throw Error("'onServer' argument should be a function.");
			if (i.serverCallbacks.add(e), i.lastHooks && i.lastHooks.size > 0 && i.isServer && i.transport) try {
				var t = e(i.transport);
				i.lastHooks.add(t);
			} catch (e) {
				console.error(e);
			}
			return function() {
				i.serverCallbacks.delete(e);
			};
		}, this.onClient = function(e) {
			if (typeof e != "function") throw Error("'onClient' argument should be a function.");
			if (i.clientCallbacks.add(e), i.lastHooks && i.lastHooks.size > 0 && i.isClient && i.transport) try {
				var t = e(i.transport);
				i.lastHooks.add(t);
			} catch (e) {
				console.error(e);
			}
			return function() {
				i.clientCallbacks.delete(e);
			};
		}, this.onClientDestroy = function(e) {
			if (typeof e != "function") throw Error("'onClientDestroy' argument should be a function.");
			return i.clientDestroyCallbacks.add(e), function() {
				i.clientDestroyCallbacks.delete(e);
			};
		}, this.onClient(function(e) {
			i.clientId = Ut(), i.clientIds = [], i.syncFullState({ forceSync: !1 });
			var t = e.listen(me, function(e) {
				return Kt(function() {
					var t;
					return tn(this, function(r) {
						return e && (t = this[n], t.dispatch({
							type: `${y}_${le}`,
							state: this.getNextState(e),
							_reactant: y
						}), this.lastAction.sequence = e[this.lastAction.stateKey]._sequence), [2];
					});
				}).call(i);
			});
			e.emit({
				name: ue,
				respond: !1
			}, i.clientId);
			var r = e.listen(he, function() {
				return Kt(function() {
					return tn(this, function(t) {
						return this.clientId && e.emit({
							name: ue,
							respond: !1
						}, this.clientId), [2];
					});
				}).call(i);
			}), a = function() {
				e.emit({
					name: de,
					respond: !1
				}, i.clientId);
			};
			return window.addEventListener("pagehide", a), function() {
				i.previousPort = "client", t?.(), r?.(), window.removeEventListener("pagehide", a);
			};
		}), this.onServer(function(e) {
			i.clientId = null, e.emit({
				name: he,
				respond: !1
			});
			var t = e.listen(ue, function(e) {
				i.clientIds.includes(e) || i.clientIds.push(e);
			}), n = e.listen(de, function(e) {
				var t = i.clientIds.findIndex(function(t) {
					return t === e;
				});
				if (t !== -1) {
					i.clientIds.splice(t, 1);
					var n = i.clientDestroyCallbacks, r = !0, a = !1, o = void 0;
					try {
						for (var s = n[Symbol.iterator](), c; !(r = (c = s.next()).done); r = !0) {
							var l = c.value;
							try {
								l(e);
							} catch (e) {
								console.error(e);
							}
						}
					} catch (e) {
						a = !0, o = e;
					} finally {
						try {
							!r && s.return != null && s.return();
						} finally {
							if (a) throw o;
						}
					}
				}
			});
			return function() {
				i.previousPort = "server", t?.(), n?.();
			};
		});
	}
	var t = e.prototype;
	return t.disableShare = function(e) {
		this.isolatedModules = this.isolatedModules.concat(e);
	}, t.hasIsolatedState = function(e) {
		return this.isolatedInstanceKeys.includes(e);
	}, t.detectPort = function(e) {
		return this.portApp?.[e];
	}, t.setPort = function(e, t) {
		if (this.transport = t, this.lastHooks) {
			var n = !0, r = !1, i = void 0;
			try {
				for (var a = this.lastHooks[Symbol.iterator](), o; !(n = (o = a.next()).done); n = !0) {
					var s = o.value;
					try {
						s?.();
					} catch (e) {
						console.error(e);
					}
				}
			} catch (e) {
				r = !0, i = e;
			} finally {
				try {
					!n && a.return != null && a.return();
				} finally {
					if (r) throw i;
				}
			}
		}
		this.lastHooks = /* @__PURE__ */ new Set(), this.portApp = e;
		var c = this.isClient ? this.clientCallbacks : this.serverCallbacks, l = !0, u = !1, d = void 0;
		try {
			for (var f = c[Symbol.iterator](), p; !(l = (p = f.next()).done); l = !0) {
				var m = p.value;
				try {
					var h = m(t);
					this.lastHooks.add(h);
				} catch (e) {
					console.error(e);
				}
			}
		} catch (e) {
			u = !0, d = e;
		} finally {
			try {
				!l && f.return != null && f.return();
			} finally {
				if (u) throw d;
			}
		}
	}, t.syncToClients = function() {
		var e = this[n];
		if (this.transports.server) {
			var t;
			(t = this.transports.server) == null || t.emit({
				name: "@@reactant:syncToClients",
				respond: !1
			}, e.getState());
		} else throw Error("Failed to 'syncToClients()', 'transports.server' does not exist.");
	}, t.syncFullState = function() {
		return Kt(function() {
			var e, t, r, i, a, o = arguments;
			return tn(this, function(s) {
				switch (s.label) {
					case 0: return e = o.length > 0 && o[0] !== void 0 ? o[0] : {}, t = e.forceSync, r = t === void 0 || t, r && (this.syncFullStatePromise = void 0), this.syncFullStatePromise ? [4, this.syncFullStatePromise] : [3, 2];
					case 1: return s.sent(), [2];
					case 2:
						if (this.transports.client === void 0) throw Error("The current client transport does not exist.");
						return this.syncFullStatePromise = this.transports.client.emit(le, r ? -1 : this.lastAction.sequence), [4, this.syncFullStatePromise];
					case 3:
						if (i = s.sent(), this.syncFullStatePromise = void 0, i === void 0) throw Error("Failed to sync full state from server port.");
						return i === null || !r && this.lastAction.sequence > i[this.lastAction.stateKey]._sequence || (a = this[n], a.dispatch({
							type: `${y}_${le}`,
							state: this.getNextState(i),
							_reactant: y
						}), this.lastAction.sequence = i[this.lastAction.stateKey]._sequence), [2];
				}
			});
		}).apply(this, arguments);
	}, t.getNextState = function(e) {
		var t = this[n].getState(), r = $t(Zt({}, e), { router: t.router });
		return this.isolatedInstanceKeys.length && this.isolatedInstanceKeys.forEach(function(e) {
			e && (r[e] = t[e]);
		}), r;
	}, t.transform = function(e, t) {
		if (e !== "server" && e !== "client") throw Error(`The port '${e}' is not supported.`);
		this.sharedAppOptions.transports[e] = t ?? this.sharedAppOptions.transports[e], this.sharedAppOptions.transform(e);
	}, Yt(e, [
		{
			key: "isolatedInstanceKeys",
			get: function() {
				return this.lastIsolatedInstances !== this.isolatedModules && (this.lastIsolatedInstanceKeys = this.isolatedModules.map(function(e) {
					return e[l];
				})), this.lastIsolatedInstanceKeys ?? [];
			}
		},
		{
			key: "id",
			get: function() {
				return this.clientId ?? "__SERVER__";
			}
		},
		{
			key: "shared",
			get: function() {
				return !!(this.sharedAppOptions.port && this.sharedAppOptions.type);
			}
		},
		{
			key: "name",
			get: function() {
				return this.sharedAppOptions.portName ?? "default";
			}
		},
		{
			key: "disableSyncClient",
			get: function() {
				return document.visibilityState === "hidden" && !this.sharedAppOptions.forcedSyncClient && this.allowDisableSync();
			}
		},
		{
			key: "isWorkerMode",
			get: function() {
				return this.sharedAppOptions.type === "SharedWorker";
			}
		},
		{
			key: "isServerWorker",
			get: function() {
				return this.isWorkerMode && this.isServer;
			}
		},
		{
			key: "isServer",
			get: function() {
				return !!this.detectPort("server");
			}
		},
		{
			key: "isClient",
			get: function() {
				return !!this.detectPort("client");
			}
		},
		{
			key: "transports",
			get: function() {
				return this.sharedAppOptions.transports ?? {};
			}
		}
	]), e;
}();
H = en([
	h(),
	rn(0, t(ge)),
	nn("design:type", Function),
	nn("design:paramtypes", [typeof ISharedAppOptions > "u" ? Object : ISharedAppOptions, V === void 0 ? Object : V])
], H);
// ../../packages/reactant-storage/dist/esm/getRehydrated.js
var an = function(e) {
	return e[te]?._persist?.rehydrated;
}, on = "persist:", sn = "persist/FLUSH", cn = "persist/REHYDRATE", ln = "persist/PAUSE", un = "persist/PERSIST", dn = "persist/PURGE", fn = "persist/REGISTER";
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/es/stateReconciler/autoMergeLevel1.js
function pn(e) {
	return pn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, pn(e);
}
function mn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function hn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? mn(n, !0).forEach(function(t) {
			gn(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : mn(n).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function gn(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _n(e, t, n, r) {
	r.debug;
	var i = hn({}, n);
	return e && pn(e) === "object" && Object.keys(e).forEach(function(r) {
		r !== "_persist" && t[r] === n[r] && (i[r] = e[r]);
	}), i;
}
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/es/createPersistoid.js
function vn(e) {
	var t = e.blacklist || null, n = e.whitelist || null, r = e.transforms || [], i = e.throttle || 0, a = `${e.keyPrefix === void 0 ? on : e.keyPrefix}${e.key}`, o = e.storage, s = e.serialize === !1 ? function(e) {
		return e;
	} : typeof e.serialize == "function" ? e.serialize : yn, c = e.writeFailHandler || null, l = {}, u = {}, d = [], f = null, p = null, m = function(e) {
		Object.keys(e).forEach(function(t) {
			_(t) && l[t] !== e[t] && d.indexOf(t) === -1 && d.push(t);
		}), Object.keys(l).forEach(function(t) {
			e[t] === void 0 && _(t) && d.indexOf(t) === -1 && l[t] !== void 0 && d.push(t);
		}), f === null && (f = setInterval(h, i)), l = e;
	};
	function h() {
		if (d.length === 0) f && clearInterval(f), f = null;
		else {
			var e = d.shift(), t = r.reduce(function(t, n) {
				return n.in(t, e, l);
			}, l[e]);
			if (t !== void 0) try {
				u[e] = s(t);
			} catch (e) {
				console.error("redux-persist/createPersistoid: error serializing state", e);
			}
			else delete u[e];
			d.length === 0 && g();
		}
	}
	function g() {
		Object.keys(u).forEach(function(e) {
			l[e] === void 0 && delete u[e];
		}), p = o.setItem(a, s(u)).catch(v);
	}
	function _(e) {
		return !(n && n.indexOf(e) === -1 && e !== "_persist" || t && t.indexOf(e) !== -1);
	}
	function v(e) {
		c && c(e);
	}
	return {
		update: m,
		flush: function() {
			for (; d.length !== 0;) h();
			return p || Promise.resolve();
		}
	};
}
function yn(e) {
	return JSON.stringify(e);
}
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/es/getStoredState.js
function bn(e) {
	var t = e.transforms || [], n = `${e.keyPrefix === void 0 ? on : e.keyPrefix}${e.key}`, r = e.storage;
	e.debug;
	var i = e.deserialize === !1 ? function(e) {
		return e;
	} : typeof e.deserialize == "function" ? e.deserialize : xn;
	return r.getItem(n).then(function(e) {
		if (e) try {
			var n = {}, r = i(e);
			return Object.keys(r).forEach(function(e) {
				n[e] = t.reduceRight(function(t, n) {
					return n.out(t, e, r);
				}, i(r[e]));
			}), n;
		} catch (e) {
			throw e;
		}
	});
}
function xn(e) {
	return JSON.parse(e);
}
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/es/purgeStoredState.js
function Sn(e) {
	var t = e.storage, n = `${e.keyPrefix === void 0 ? on : e.keyPrefix}${e.key}`;
	return t.removeItem(n, Cn);
}
function Cn(e) {}
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/es/persistReducer.js
function wn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function U(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? wn(n, !0).forEach(function(t) {
			Tn(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : wn(n).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Tn(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function En(e, t) {
	if (e == null) return {};
	var n = Dn(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], t.indexOf(r) >= 0 || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
function Dn(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
var On = 5e3;
function kn(e, t) {
	var n = e.version === void 0 ? -1 : e.version;
	e.debug;
	var r = e.stateReconciler === void 0 ? _n : e.stateReconciler, i = e.getStoredState || bn, a = e.timeout === void 0 ? On : e.timeout, o = null, s = !1, c = !0, l = function(e) {
		return e._persist.rehydrated && o && !c && o.update(e), e;
	};
	return function(u, d) {
		var f = u || {}, p = f._persist, m = En(f, ["_persist"]);
		if (d.type === "persist/PERSIST") {
			var h = !1, g = function(t, n) {
				h ||= (d.rehydrate(e.key, t, n), !0);
			};
			if (a && setTimeout(function() {
				!h && g(void 0, /* @__PURE__ */ Error(`redux-persist: persist timed out for persist key "${e.key}"`));
			}, a), c = !1, o ||= vn(e), p) return U({}, t(m, d), { _persist: p });
			if (typeof d.rehydrate != "function" || typeof d.register != "function") throw Error("redux-persist: either rehydrate or register is not a function on the PERSIST action. This can happen if the action is being replayed. This is an unexplored use case, please open an issue and we will figure out a resolution.");
			return d.register(e.key), i(e).then(function(t) {
				(e.migrate || function(e, t) {
					return Promise.resolve(e);
				})(t, n).then(function(e) {
					g(e);
				}, function(e) {
					g(void 0, e);
				});
			}, function(e) {
				g(void 0, e);
			}), U({}, t(m, d), { _persist: {
				version: n,
				rehydrated: !1
			} });
		}
		if (d.type === "persist/PURGE") return s = !0, d.result(Sn(e)), U({}, t(m, d), { _persist: p });
		if (d.type === "persist/FLUSH") return d.result(o && o.flush()), U({}, t(m, d), { _persist: p });
		if (d.type === "persist/PAUSE") c = !0;
		else if (d.type === "persist/REHYDRATE") {
			if (s) return U({}, m, { _persist: U({}, p, { rehydrated: !0 }) });
			if (d.key === e.key) {
				var _ = t(m, d), v = d.payload;
				return l(U({}, r !== !1 && v !== void 0 ? r(v, u, _, e) : _, { _persist: U({}, p, { rehydrated: !0 }) }));
			}
		}
		if (!p) return t(u, d);
		var y = t(m, d);
		return y === m ? u : l(U({}, y, { _persist: p }));
	};
}
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/es/persistStore.js
function An(e) {
	return Nn(e) || Mn(e) || jn();
}
function jn() {
	throw TypeError("Invalid attempt to spread non-iterable instance");
}
function Mn(e) {
	if (Symbol.iterator in Object(e) || Object.prototype.toString.call(e) === "[object Arguments]") return Array.from(e);
}
function Nn(e) {
	if (Array.isArray(e)) {
		for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
		return n;
	}
}
function Pn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Fn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Pn(n, !0).forEach(function(t) {
			In(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Pn(n).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function In(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var Ln = {
	registry: [],
	bootstrapped: !1
}, Rn = function() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ln, t = arguments.length > 1 ? arguments[1] : void 0;
	switch (t.type) {
		case fn: return Fn({}, e, { registry: [].concat(An(e.registry), [t.key]) });
		case cn:
			var n = e.registry.indexOf(t.key), r = An(e.registry);
			return r.splice(n, 1), Fn({}, e, {
				registry: r,
				bootstrapped: r.length === 0
			});
		default: return e;
	}
};
function zn(e, t, n) {
	var r = n || !1, i = f(Rn, Ln, t && t.enhancer ? t.enhancer : void 0), a = function(e) {
		i.dispatch({
			type: fn,
			key: e
		});
	}, o = function(t, n, a) {
		var o = {
			type: cn,
			payload: n,
			err: a,
			key: t
		};
		e.dispatch(o), i.dispatch(o), r && s.getState().bootstrapped && (r(), r = !1);
	}, s = Fn({}, i, {
		purge: function() {
			var t = [];
			return e.dispatch({
				type: dn,
				result: function(e) {
					t.push(e);
				}
			}), Promise.all(t);
		},
		flush: function() {
			var t = [];
			return e.dispatch({
				type: sn,
				result: function(e) {
					t.push(e);
				}
			}), Promise.all(t);
		},
		pause: function() {
			e.dispatch({ type: ln });
		},
		persist: function() {
			e.dispatch({
				type: un,
				register: a,
				rehydrate: o
			});
		}
	});
	return t && t.manualPersist || s.persist(), s;
}
// ../../node_modules/.pnpm/redux-persist@6.0.0_react@18.3.1_redux@4.1.0/node_modules/redux-persist/lib/integration/react.js
var Bn = /* @__PURE__ */ ie(((e) => {
	e.__esModule = !0, e.PersistGate = void 0;
	var t = n(ae());
	function n(e) {
		if (e && e.__esModule) return e;
		var t = {};
		if (e != null) {
			for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
				var r = Object.defineProperty && Object.getOwnPropertyDescriptor ? Object.getOwnPropertyDescriptor(e, n) : {};
				r.get || r.set ? Object.defineProperty(t, n, r) : t[n] = e[n];
			}
		}
		return t.default = e, t;
	}
	function r(e) {
		return r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
			return typeof e;
		} : function(e) {
			return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
		}, r(e);
	}
	function i(e, t) {
		if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
	}
	function a(e, t) {
		for (var n = 0; n < t.length; n++) {
			var r = t[n];
			r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
		}
	}
	function o(e, t, n) {
		return t && a(e.prototype, t), n && a(e, n), e;
	}
	function s(e, t) {
		return t && (r(t) === "object" || typeof t == "function") ? t : l(e);
	}
	function c(e) {
		return c = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
			return e.__proto__ || Object.getPrototypeOf(e);
		}, c(e);
	}
	function l(e) {
		if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
		return e;
	}
	function u(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
		e.prototype = Object.create(t && t.prototype, { constructor: {
			value: e,
			writable: !0,
			configurable: !0
		} }), t && d(e, t);
	}
	function d(e, t) {
		return d = Object.setPrototypeOf || function(e, t) {
			return e.__proto__ = t, e;
		}, d(e, t);
	}
	function f(e, t, n) {
		return t in e ? Object.defineProperty(e, t, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[t] = n, e;
	}
	var p = /*#__PURE__*/ function(e) {
		u(t, e);
		function t() {
			var e, n;
			i(this, t);
			var r = [...arguments];
			return n = s(this, (e = c(t)).call.apply(e, [this].concat(r))), f(l(n), "state", { bootstrapped: !1 }), f(l(n), "_unsubscribe", void 0), f(l(n), "handlePersistorState", function() {
				n.props.persistor.getState().bootstrapped && (n.props.onBeforeLift ? Promise.resolve(n.props.onBeforeLift()).finally(function() {
					return n.setState({ bootstrapped: !0 });
				}) : n.setState({ bootstrapped: !0 }), n._unsubscribe && n._unsubscribe());
			}), n;
		}
		return o(t, [
			{
				key: "componentDidMount",
				value: function() {
					this._unsubscribe = this.props.persistor.subscribe(this.handlePersistorState), this.handlePersistorState();
				}
			},
			{
				key: "componentWillUnmount",
				value: function() {
					this._unsubscribe && this._unsubscribe();
				}
			},
			{
				key: "render",
				value: function() {
					return typeof this.props.children == "function" ? this.props.children(this.state.bootstrapped) : this.state.bootstrapped ? this.props.children : this.props.loading;
				}
			}
		]), t;
	}(t.PureComponent);
	e.PersistGate = p, f(p, "defaultProps", {
		children: null,
		loading: null
	});
})), W = /* @__PURE__ */ re(ae(), 1), Vn = Bn();
function Hn(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Un(e) {
	if (Array.isArray(e)) return e;
}
function Wn(e) {
	if (Array.isArray(e)) return Hn(e);
}
function Gn(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Kn(e, t, n) {
	return t = Zn(t), sr(e, $n() ? Reflect.construct(t, n || [], Zn(e).constructor) : t.apply(e, n));
}
function qn(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function Jn(e, t) {
	for (var n = 0; n < t.length; n++) {
		var r = t[n];
		r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
	}
}
function Yn(e, t, n) {
	return t && Jn(e.prototype, t), n && Jn(e, n), e;
}
function Xn(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Zn(e) {
	return Zn = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, Zn(e);
}
function Qn(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && cr(e, t);
}
function $n() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return ($n = function() {
		return !!e;
	})();
}
function er(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function tr(e, t) {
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
function nr() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function rr() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ir(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			Xn(e, t, n[t]);
		});
	}
	return e;
}
function ar(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function or(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ar(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function sr(e, t) {
	return t && (mr(t) === "object" || typeof t == "function") ? t : Gn(e);
}
function cr(e, t) {
	return cr = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, cr(e, t);
}
function lr(e, t) {
	return Un(e) || tr(e, t) || hr(e, t) || nr();
}
function ur(e) {
	return Wn(e) || er(e) || hr(e) || rr();
}
function dr(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function fr(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
function pr(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
function mr(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
function hr(e, t) {
	if (e) {
		if (typeof e == "string") return Hn(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Hn(e, t);
	}
}
var gr = Symbol("StorageOptions"), _r = /*#__PURE__*/ function(e) {
	Qn(t, e);
	function t(e) {
		qn(this, t);
		var n = Kn(this, t);
		return n.blacklist = ["router", "lastAction"], n.rehydrated = !1, n.persistConfig = {}, n.storageSettingMap = /* @__PURE__ */ new Map(), n.middleware = function() {
			return function(e) {
				return function(t) {
					if (n[ne] && t.type === "persist/REHYDRATE" && t.key !== "root") {
						var r = g(n).modules[t.key];
						(Object.keys(t.payload ?? {}) ?? []).forEach(function(e) {
							e !== "_persist" && r[o]?.[e] && (r[o][e].value = t.payload[e]);
						});
					}
					return e(t);
				};
			};
		}, n.manualPersist = !1, n.paused = !1, n.rehydrateCallbackSet = /* @__PURE__ */ new Set(), n.provider = function(e) {
			var t;
			return (t = n.store) != null && t.getState()._persist?.rehydrated ? /*#__PURE__*/ W.createElement(W.Fragment, null, e.children) : /*#__PURE__*/ W.createElement(Vn.PersistGate, {
				loading: n.options.loading || null,
				persistor: n.persistor
			}, e.children);
		}, n.options = or(ir({}, e), { whitelist: e.whitelist ?? [] }), n.persistRootConfig = ir({
			key: "root",
			timeout: null
		}, n.options), n;
	}
	var r = t.prototype;
	return r.setStorage = function(e, t) {
		var n = this, r = e;
		this.storageSettingMap.set(r, function() {
			var e = or(ir({ storage: n.options.storage }, t), { key: r[l] });
			Object.assign(n.persistConfig, Xn({}, r[l], e));
		});
	}, r.getRehydrated = function(e) {
		if (!this.storageSettingMap.has(e)) throw Error(`Module '${e.constructor.name}' is not set to storage persistent.`);
		return an(e);
	}, r.beforeCombineRootReducers = function(e) {
		var t = this, n, r;
		(n = (r = this).beforeCombinePersistReducer) == null || n.call(r);
		var i = !0, a = !1, o = void 0;
		try {
			for (var s = this.storageSettingMap[Symbol.iterator](), c; !(i = (c = s.next()).done); i = !0) {
				var l = lr(c.value, 2);
				l[0], (0, l[1])();
			}
		} catch (e) {
			a = !0, o = e;
		} finally {
			try {
				!i && s.return != null && s.return();
			} finally {
				if (a) throw o;
			}
		}
		return Object.keys(e).forEach(function(n) {
			/^@@reactant\//.test(n) && t.blacklist.push(n);
			var r = t.persistConfig[n];
			if (r) {
				var i = kn(r, e[n]);
				Object.assign(e, Xn({}, n, i));
			} else t.persistRootConfig.blacklist;
		}), e;
	}, r.afterCombineRootReducers = function(e) {
		return kn(ir({ blacklist: ur(Object.keys(this.persistConfig)).concat(ur(this.blacklist)) }, this.persistRootConfig), e);
	}, r.afterCreateStore = function(e) {
		var t = this;
		this.paused = this.manualPersist;
		var n = e.replaceReducer;
		return e.replaceReducer = function(r) {
			t.rehydrated = !1, n(r), t.persistor = zn(e, { manualPersist: t.manualPersist }, function() {
				var e, n;
				t.rehydrated = !0, (e = (n = t)._onRehydrated) == null || e.call(n);
			}), t._enhancePersistor();
		}, this.persistor = zn(e, { manualPersist: this.manualPersist }, function() {
			var e, n;
			t.rehydrated = !0, (e = (n = t)._onRehydrated) == null || e.call(n);
		}), this._enhancePersistor(), e;
	}, r._enhancePersistor = function() {
		var e = this;
		if (!this.persistor) throw Error("Persistor is not created yet.");
		var t = this.persistor, n = t.pause, r = t.persist;
		this.persistor.pause = function() {
			e.paused || (e.paused = !0, n());
		}, this.persistor.persist = function() {
			e.paused && (e.paused = !1, r());
		};
	}, r.pause = function() {
		return this.persistor?.pause();
	}, r.persist = function() {
		return this.persistor?.persist();
	}, r.flush = function() {
		return this.persistor?.flush();
	}, r.purge = function() {
		return this.persistor?.purge();
	}, r._onRehydrated = function() {
		if (this.rehydrateCallbackSet.size) {
			var e = Array.from(this.rehydrateCallbackSet);
			this.rehydrateCallbackSet.clear();
			var t = !0, n = !1, r = void 0;
			try {
				for (var i = e[Symbol.iterator](), a; !(t = (a = i.next()).done); t = !0) (0, a.value)();
			} catch (e) {
				n = !0, r = e;
			} finally {
				try {
					!t && i.return != null && i.return();
				} finally {
					if (n) throw r;
				}
			}
		}
	}, r.onRehydrated = function(e) {
		this.rehydrated ? e() : this.rehydrateCallbackSet.add(e);
	}, Yn(t, [{
		key: "store",
		get: function() {
			return this[n];
		}
	}]), t;
}(a);
_r = dr([
	h(),
	pr(0, t(gr)),
	fr("design:type", Function),
	fr("design:paramtypes", [typeof IStorageOptions > "u" ? Object : IStorageOptions])
], _r);
// ../../packages/reactant-share/dist/esm/modules/storage.js
function vr(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function yr(e, t, n) {
	return t = G(t), Or(e, wr() ? Reflect.construct(t, n || [], G(e).constructor) : t.apply(e, n));
}
function br(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function xr(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Sr(e, t, n) {
	return Sr = typeof Reflect < "u" && Reflect.get ? Reflect.get : function(e, t, n) {
		var r = Ar(e, t);
		if (r) {
			var i = Object.getOwnPropertyDescriptor(r, t);
			return i.get ? i.get.call(n || e) : i.value;
		}
	}, Sr(e, t, n || e);
}
function G(e) {
	return G = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, G(e);
}
function Cr(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && kr(e, t);
}
function wr() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (wr = function() {
		return !!e;
	})();
}
function Tr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			xr(e, t, n[t]);
		});
	}
	return e;
}
function Er(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Dr(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : Er(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function Or(e, t) {
	return t && (Pr(t) === "object" || typeof t == "function") ? t : vr(e);
}
function kr(e, t) {
	return kr = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, kr(e, t);
}
function Ar(e, t) {
	for (; !Object.prototype.hasOwnProperty.call(e, t) && (e = G(e), e !== null););
	return e;
}
function jr(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function Mr(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
function Nr(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
function Pr(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
var Fr = /*#__PURE__*/ function(e) {
	Cr(t, e);
	function t(e, n) {
		br(this, t);
		var r = yr(this, t, [n]);
		return r.portDetector = e, r.options = n, r.onRehydrated(function() {
			r.portDetector.onServer(function() {
				r.persist();
			}), r.portDetector.onClient(function() {
				r.pause();
			}), r.portDetector.isServer && r.portDetector.syncToClients();
		}), r;
	}
	var n = t.prototype;
	return n.setStorage = function(e, n) {
		return Sr(G(t.prototype), "setStorage", this).call(this, e, this.options.disableClientRehydrated && this.portDetector.isClient ? Dr(Tr({}, n), {
			blacklist: [],
			whitelist: []
		}) : n);
	}, t;
}(_r);
Fr = jr([
	h({ name: _e }),
	Nr(1, t(gr)),
	Mr("design:type", Function),
	Mr("design:paramtypes", [H === void 0 ? Object : H, typeof IStorageOptions > "u" ? Object : IStorageOptions])
], Fr);
// ../../packages/reactant-share/dist/esm/modules/patchesChecker.js
function Ir(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function Lr(e, t, n) {
	return t = zr(t), Hr(e, Vr() ? Reflect.construct(t, n || [], zr(e).constructor) : t.apply(e, n));
}
function Rr(e, t) {
	if (!(e instanceof t)) throw TypeError("Cannot call a class as a function");
}
function zr(e) {
	return zr = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
		return e.__proto__ || Object.getPrototypeOf(e);
	}, zr(e);
}
function Br(e, t) {
	if (typeof t != "function" && t !== null) throw TypeError("Super expression must either be null or a function");
	e.prototype = Object.create(t && t.prototype, { constructor: {
		value: e,
		writable: !0,
		configurable: !0
	} }), t && Ur(e, t);
}
function Vr() {
	try {
		var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch {}
	return (Vr = function() {
		return !!e;
	})();
}
function Hr(e, t) {
	return t && (qr(t) === "object" || typeof t == "function") ? t : Ir(e);
}
function Ur(e, t) {
	return Ur = Object.setPrototypeOf || function(e, t) {
		return e.__proto__ = t, e;
	}, Ur(e, t);
}
function Wr(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
function Gr(e, t) {
	if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e, t);
}
function Kr(e, t) {
	return function(n, r) {
		t(n, r, e);
	};
}
function qr(e) {
	"@swc/helpers - typeof";
	return e && typeof Symbol < "u" && e.constructor === Symbol ? "symbol" : typeof e;
}
var Jr = /*#__PURE__*/ function(e) {
	Br(t, e);
	function t(e, n) {
		Rr(this, t);
		var r = Lr(this, t);
		return r.portDetector = e, r.storage = n, r.middleware = function() {
			return function(e) {
				return function(t) {
					var n = t._patches, i = t.type, a = t.method, o;
					return n?.forEach(function(e, t) {
						var n = e.path, s = r.portDetector.hasIsolatedState(`${n[0]}`);
						if (!t) o = s;
						else if (o !== s) {
							var c = `${i}.${a}`;
							throw Error(`Update state error: Mixed update of shared state and isolated state is not supported, please check method '${c}'.`);
						}
					}), e(t);
				};
			};
		}, r;
	}
	var n = t.prototype;
	return n.checkPatches = function(e, t) {
		t._patches.forEach(function(n) {
			var r = n.op, i = n.path, a = n.value;
			if (r === "replace" && (toString.call(a) === "[object Object]" || Array.isArray(a))) {
				var o = i.reduce(function(e, t) {
					return e?.[t];
				}, e);
				if (o && (o === void 0 ? "undefined" : qr(o)) === "object" && i[0] !== "Router") {
					var s = i.join(".");
					console.warn(`The state '${s}' operation in the method '${t.method}' of the module '${String(t.type)}'  is a replacement update operation, be sure to check the state '${s}' update operation and use mutation updates to ensure the minimum set of update patches.`);
				}
			}
		});
	}, t;
}(a);
Jr = Wr([
	h(),
	Kr(1, r()),
	Gr("design:type", Function),
	Gr("design:paramtypes", [H === void 0 ? Object : H, Fr === void 0 ? Object : Fr])
], Jr);
// ../../packages/reactant-share/dist/esm/applyMethod.js
var Yr = function(e, t) {
	var n = e.instance[i][t.module];
	if (!n) throw Error(`The module '${t.module}' is not a multiple instances injected module, and it does not exist.`);
	var r = n[t.method];
	if (typeof r != "function") throw Error(`The '${t.method}' method for module '${t.module}' does not exist.`);
	return n[ve] ? n[ve](t) : r.apply(n, t.args);
};
// ../../packages/reactant-share/dist/esm/server.js
function Xr(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function Zr(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				Xr(a, r, i, o, s, "next", e);
			}
			function s(e) {
				Xr(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
function Qr(e, t) {
	var n, r, i, a = {
		label: 0,
		sent: function() {
			if (i[0] & 1) throw i[1];
			return i[1];
		},
		trys: [],
		ops: []
	}, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype), s = Object.defineProperty;
	return s(o, "next", { value: c(0) }), s(o, "throw", { value: c(1) }), s(o, "return", { value: c(2) }), typeof Symbol == "function" && s(o, Symbol.iterator, { value: function() {
		return this;
	} }), o;
	function c(e) {
		return function(t) {
			return l([e, t]);
		};
	}
	function l(s) {
		if (n) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (a = 0)), a;) try {
			if (n = 1, r && (i = s[0] & 2 ? r.return : s[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, s[1])).done) return i;
			switch (r = 0, i && (s = [s[0] & 2, i.value]), s[0]) {
				case 0:
				case 1:
					i = s;
					break;
				case 4: return a.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					a.label++, r = s[1], s = [0];
					continue;
				case 7:
					s = a.ops.pop(), a.trys.pop();
					continue;
				default:
					if (i = a.trys, !(i = i.length > 0 && i[i.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						a = 0;
						continue;
					}
					if (s[0] === 3 && (!i || s[1] > i[0] && s[1] < i[3])) {
						a.label = s[1];
						break;
					}
					if (s[0] === 6 && a.label < i[1]) {
						a.label = i[1], i = s;
						break;
					}
					if (i && a.label < i[2]) {
						a.label = i[2], a.ops.push(s);
						break;
					}
					i[2] && a.ops.pop(), a.trys.pop();
					continue;
			}
			s = t.call(e, a);
		} catch (e) {
			s = [6, e], r = 0;
		} finally {
			n = i = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
var $r = function(e) {
	var t = e.app, n = e.transport, r = e.disposeServer, i = e.disposeClient, a = e.enablePatchesChecker;
	if (!n) throw Error("The server transport does not exist.");
	r?.(), i?.();
	var o = t.instance[u], s = o.get(V), c = o.get(H);
	if (a && o.get(Jr), Wt) {
		var l = !1;
		globalThis.addEventListener("connect", function() {
			l || (l = !0, c.setPort({ server: t }, n));
		});
	} else c.setPort({ server: t }, n);
	var d = [];
	return d.push(n.listen(ce, function() {
		return Zr(function() {
			return Qr(this, function(e) {
				return [2, !0];
			});
		})();
	})), d.push(n.listen(le, function(e) {
		return Zr(function() {
			return Qr(this, function(n) {
				return [2, s.sequence > e ? t.store?.getState() : null];
			});
		})();
	})), d.push(n.listen(se, function(e) {
		return Zr(function() {
			var n, r, i, a, o;
			return Qr(this, function(s) {
				switch (s.label) {
					case 0: return !e.hook || (n = c.serverHooks[e.hook], typeof n != "function") ? [3, 2] : [4, n(e)];
					case 1: return r = s.sent(), i = c.lastAction.sequence, [2, [i, r]];
					case 2: return [4, Yr(t, e)];
					case 3: return a = s.sent(), o = c.lastAction.sequence, [2, [o, a]];
				}
			});
		})();
	})), d.push(function() {
		return n.dispose();
	}), d.push(t.store?.subscribe(function() {
		try {
			if (s.action) {
				var e, t = s.action;
				(e = c.lastAction.options) != null && e.ignoreAction?.call(e, t) || n.emit({
					name: pe,
					respond: !1
				}, t);
			}
		} finally {}
	})), c.previousPort === "client" && c.syncToClients(), function() {
		var e = !0, t = !1, n = void 0;
		try {
			for (var r = d[Symbol.iterator](), i; !(e = (i = r.next()).done); e = !0) (0, i.value)?.();
		} catch (e) {
			t = !0, n = e;
		} finally {
			try {
				!e && r.return != null && r.return();
			} finally {
				if (t) throw n;
			}
		}
	};
};
// ../../packages/reactant-share/dist/esm/client.js
function ei(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function ti(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				ei(a, r, i, o, s, "next", e);
			}
			function s(e) {
				ei(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
function ni(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ri(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			ni(e, t, n[t]);
		});
	}
	return e;
}
function ii(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ai(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ii(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function oi(e, t) {
	if (e == null) return {};
	var n = {}, r, i, a;
	if (typeof Reflect < "u" && Reflect.ownKeys) {
		for (r = Reflect.ownKeys(Object(e)), a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
		return n;
	}
	if (n = si(e, t), Object.getOwnPropertySymbols) for (r = Object.getOwnPropertySymbols(e), a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
	return n;
}
function si(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.getOwnPropertyNames(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
	return n;
}
function ci(e, t) {
	var n, r, i, a = {
		label: 0,
		sent: function() {
			if (i[0] & 1) throw i[1];
			return i[1];
		},
		trys: [],
		ops: []
	}, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype), s = Object.defineProperty;
	return s(o, "next", { value: c(0) }), s(o, "throw", { value: c(1) }), s(o, "return", { value: c(2) }), typeof Symbol == "function" && s(o, Symbol.iterator, { value: function() {
		return this;
	} }), o;
	function c(e) {
		return function(t) {
			return l([e, t]);
		};
	}
	function l(s) {
		if (n) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (a = 0)), a;) try {
			if (n = 1, r && (i = s[0] & 2 ? r.return : s[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, s[1])).done) return i;
			switch (r = 0, i && (s = [s[0] & 2, i.value]), s[0]) {
				case 0:
				case 1:
					i = s;
					break;
				case 4: return a.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					a.label++, r = s[1], s = [0];
					continue;
				case 7:
					s = a.ops.pop(), a.trys.pop();
					continue;
				default:
					if (i = a.trys, !(i = i.length > 0 && i[i.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						a = 0;
						continue;
					}
					if (s[0] === 3 && (!i || s[1] > i[0] && s[1] < i[3])) {
						a.label = s[1];
						break;
					}
					if (s[0] === 6 && a.label < i[1]) {
						a.label = i[1], i = s;
						break;
					}
					if (i && a.label < i[2]) {
						a.label = i[2], a.ops.push(s);
						break;
					}
					i[2] && a.ops.pop(), a.trys.pop();
					continue;
			}
			s = t.call(e, a);
		} catch (e) {
			s = [6, e], r = 0;
		} finally {
			n = i = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
var li = function(e) {
	var t = e.app, n = e.transport, r = e.disposeServer, i = e.disposeClient, a = e.enablePatchesFilter, o = e.preloadedState;
	if (!n) throw Error("The client transport does not exist.");
	r?.(), i?.();
	var s = t.instance[u], c = s.get(V), l = s.get(H);
	l.setPort({ client: t }, n);
	var d = [];
	return o && (c.sequence = o[c.stateKey]._sequence), d.push(n.listen(pe, function(e) {
		return ti(function() {
			var n, r, i, o;
			return ci(this, function(s) {
				return l.disableSyncClient || (e._sequence && e._sequence === c.sequence + 1 ? (e._reactant === "REACTANT_ACTION" ? (n = t.store.getState(), r = e._patches ?? [], i = a ? r.filter(function(e) {
					return n[e.path[0]];
				}) : r, o = p(n, i), t.store.dispatch(ai(ri({}, e), { state: o }))) : t.store.dispatch(e), c.sequence = e._sequence) : l.syncFullState({ forceSync: !1 })), [2];
			});
		})();
	})), d.push(n.listen(fe, function(e) {
		return ti(function() {
			var n, r, i, a;
			return ci(this, function(o) {
				switch (o.label) {
					case 0: return n = e.clientIds, r = e.portName, i = oi(e, ["clientIds", "portName"]), Array.isArray(n) && l.clientId && !n.includes(l.clientId) || r && r !== l.name ? [2, new Promise(function() {})] : [4, Yr(t, i)];
					case 1: return a = o.sent(), [2, a];
				}
			});
		})();
	})), d.push(function() {
		return n.dispose();
	}), function() {
		var e = !0, t = !1, n = void 0;
		try {
			for (var r = d[Symbol.iterator](), i; !(e = (i = r.next()).done); e = !0) (0, i.value)?.();
		} catch (e) {
			t = !0, n = e;
		} finally {
			try {
				!e && r.return != null && r.return();
			} finally {
				if (t) throw n;
			}
		}
	};
};
// ../../node_modules/.pnpm/broadcast-channel@5.3.0/node_modules/broadcast-channel/dist/esbrowser/util.js
function ui(e) {
	return e && typeof e.then == "function";
}
Promise.resolve(!1), Promise.resolve(!0);
var K = Promise.resolve();
function di(e, t) {
	return e ||= 0, new Promise(function(n) {
		return setTimeout(function() {
			return n(t);
		}, e);
	});
}
function fi(e, t) {
	return Math.floor(Math.random() * (t - e + 1) + e);
}
function pi() {
	return Math.random().toString(36).substring(2);
}
var mi = 0, hi = 0;
function gi() {
	var e = (/* @__PURE__ */ new Date()).getTime();
	return e === mi ? (hi++, e * 1e3 + hi) : (mi = e, hi = 0, e * 1e3);
}
// ../../node_modules/.pnpm/broadcast-channel@5.3.0/node_modules/broadcast-channel/dist/esbrowser/methods/native.js
var _i = gi, vi = "native";
function yi(e) {
	var t = {
		messagesCallback: null,
		bc: new BroadcastChannel(e),
		subFns: []
	};
	return t.bc.onmessage = function(e) {
		t.messagesCallback && t.messagesCallback(e.data);
	}, t;
}
function bi(e) {
	e.bc.close(), e.subFns = [];
}
function xi(e, t) {
	try {
		return e.bc.postMessage(t, !1), K;
	} catch (e) {
		return Promise.reject(e);
	}
}
function Si(e, t) {
	e.messagesCallback = t;
}
function Ci() {
	if ((typeof window < "u" || typeof self < "u") && typeof BroadcastChannel == "function") {
		if (BroadcastChannel._pubkey) throw Error("BroadcastChannel: Do not overwrite window.BroadcastChannel with this module, this is not a polyfill");
		return !0;
	}
	return !1;
}
function wi() {
	return 150;
}
var Ti = {
	create: yi,
	close: bi,
	onMessage: Si,
	postMessage: xi,
	canBeUsed: Ci,
	type: vi,
	averageResponseTime: wi,
	microSeconds: _i
}, Ei = function() {
	function e(e) {
		this.ttl = e, this.map = /* @__PURE__ */ new Map(), this._to = !1;
	}
	return e.prototype.has = function(e) {
		return this.map.has(e);
	}, e.prototype.add = function(e) {
		var t = this;
		this.map.set(e, Oi()), this._to || (this._to = !0, setTimeout(function() {
			t._to = !1, Di(t);
		}, 0));
	}, e.prototype.clear = function() {
		this.map.clear();
	}, e;
}();
function Di(e) {
	for (var t = Oi() - e.ttl, n = e.map[Symbol.iterator]();;) {
		var r = n.next().value;
		if (!r) return;
		var i = r[0];
		if (r[1] < t) e.map.delete(i);
		else return;
	}
}
function Oi() {
	return (/* @__PURE__ */ new Date()).getTime();
}
// ../../node_modules/.pnpm/broadcast-channel@5.3.0/node_modules/broadcast-channel/dist/esbrowser/options.js
function ki() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = JSON.parse(JSON.stringify(e));
	return t.webWorkerSupport === void 0 && (t.webWorkerSupport = !0), t.idb ||= {}, t.idb.ttl || (t.idb.ttl = 45e3), t.idb.fallbackInterval || (t.idb.fallbackInterval = 150), e.idb && typeof e.idb.onclose == "function" && (t.idb.onclose = e.idb.onclose), t.localstorage ||= {}, t.localstorage.removeTimeout || (t.localstorage.removeTimeout = 6e4), e.methods && (t.methods = e.methods), t.node ||= {}, t.node.ttl || (t.node.ttl = 12e4), t.node.maxParallelWrites || (t.node.maxParallelWrites = 2048), t.node.useFastPath === void 0 && (t.node.useFastPath = !0), t;
}
// ../../node_modules/.pnpm/broadcast-channel@5.3.0/node_modules/broadcast-channel/dist/esbrowser/methods/indexed-db.js
var Ai = gi, ji = "pubkey.broadcast-channel-0-", q = "messages", Mi = { durability: "relaxed" };
function Ni() {
	if (typeof indexedDB < "u") return indexedDB;
	if (typeof window < "u") {
		if (window.mozIndexedDB !== void 0) return window.mozIndexedDB;
		if (window.webkitIndexedDB !== void 0) return window.webkitIndexedDB;
		if (window.msIndexedDB !== void 0) return window.msIndexedDB;
	}
	return !1;
}
function Pi(e) {
	e.commit && e.commit();
}
function Fi(e) {
	var t = Ni(), n = ji + e, r = t.open(n);
	return r.onupgradeneeded = function(e) {
		e.target.result.createObjectStore(q, {
			keyPath: "id",
			autoIncrement: !0
		});
	}, new Promise(function(e, t) {
		r.onerror = function(e) {
			return t(e);
		}, r.onsuccess = function() {
			e(r.result);
		};
	});
}
function Ii(e, t, n) {
	var r = {
		uuid: t,
		time: (/* @__PURE__ */ new Date()).getTime(),
		data: n
	}, i = e.transaction([q], "readwrite", Mi);
	return new Promise(function(e, t) {
		i.oncomplete = function() {
			return e();
		}, i.onerror = function(e) {
			return t(e);
		}, i.objectStore(q).add(r), Pi(i);
	});
}
function Li(e, t) {
	var n = e.transaction(q, "readonly", Mi), r = n.objectStore(q), i = [], a = IDBKeyRange.bound(t + 1, 1e400);
	if (r.getAll) {
		var o = r.getAll(a);
		return new Promise(function(e, t) {
			o.onerror = function(e) {
				return t(e);
			}, o.onsuccess = function(t) {
				e(t.target.result);
			};
		});
	}
	function s() {
		try {
			return a = IDBKeyRange.bound(t + 1, 1e400), r.openCursor(a);
		} catch {
			return r.openCursor();
		}
	}
	return new Promise(function(e, r) {
		var a = s();
		a.onerror = function(e) {
			return r(e);
		}, a.onsuccess = function(r) {
			var a = r.target.result;
			a ? a.value.id < t + 1 ? a.continue(t + 1) : (i.push(a.value), a.continue()) : (Pi(n), e(i));
		};
	});
}
function Ri(e, t) {
	if (e.closed) return Promise.resolve([]);
	var n = e.db.transaction(q, "readwrite", Mi).objectStore(q);
	return Promise.all(t.map(function(e) {
		var t = n.delete(e);
		return new Promise(function(e) {
			t.onsuccess = function() {
				return e();
			};
		});
	}));
}
function zi(e, t) {
	var n = (/* @__PURE__ */ new Date()).getTime() - t, r = e.transaction(q, "readonly", Mi), i = r.objectStore(q), a = [];
	return new Promise(function(e) {
		i.openCursor().onsuccess = function(t) {
			var i = t.target.result;
			if (i) {
				var o = i.value;
				o.time < n ? (a.push(o), i.continue()) : (Pi(r), e(a));
			} else e(a);
		};
	});
}
function Bi(e) {
	return zi(e.db, e.options.idb.ttl).then(function(t) {
		return Ri(e, t.map(function(e) {
			return e.id;
		}));
	});
}
function Vi(e, t) {
	return t = ki(t), Fi(e).then(function(n) {
		var r = {
			closed: !1,
			lastCursorId: 0,
			channelName: e,
			options: t,
			uuid: pi(),
			eMIs: new Ei(t.idb.ttl * 2),
			writeBlockPromise: K,
			messagesCallback: null,
			readQueuePromises: [],
			db: n
		};
		return n.onclose = function() {
			r.closed = !0, t.idb.onclose && t.idb.onclose();
		}, Hi(r), r;
	});
}
function Hi(e) {
	e.closed || Wi(e).then(function() {
		return di(e.options.idb.fallbackInterval);
	}).then(function() {
		return Hi(e);
	});
}
function Ui(e, t) {
	return !(e.uuid === t.uuid || t.eMIs.has(e.id) || e.data.time < t.messagesCallbackTime);
}
function Wi(e) {
	return e.closed || !e.messagesCallback ? K : Li(e.db, e.lastCursorId).then(function(t) {
		return t.filter(function(e) {
			return !!e;
		}).map(function(t) {
			return t.id > e.lastCursorId && (e.lastCursorId = t.id), t;
		}).filter(function(t) {
			return Ui(t, e);
		}).sort(function(e, t) {
			return e.time - t.time;
		}).forEach(function(t) {
			e.messagesCallback && (e.eMIs.add(t.id), e.messagesCallback(t.data));
		}), K;
	});
}
function Gi(e) {
	e.closed = !0, e.db.close();
}
function Ki(e, t) {
	return e.writeBlockPromise = e.writeBlockPromise.then(function() {
		return Ii(e.db, e.uuid, t);
	}).then(function() {
		fi(0, 10) === 0 && Bi(e);
	}), e.writeBlockPromise;
}
function qi(e, t, n) {
	e.messagesCallbackTime = n, e.messagesCallback = t, Wi(e);
}
function Ji() {
	return !!Ni();
}
function Yi(e) {
	return e.idb.fallbackInterval * 2;
}
var Xi = {
	create: Vi,
	close: Gi,
	onMessage: qi,
	postMessage: Ki,
	canBeUsed: Ji,
	type: "idb",
	averageResponseTime: Yi,
	microSeconds: Ai
}, Zi = gi, Qi = "pubkey.broadcastChannel-", $i = "localstorage";
function ea() {
	var e;
	if (typeof window > "u") return null;
	try {
		e = window.localStorage, e = window["ie8-eventlistener/storage"] || window.localStorage;
	} catch {}
	return e;
}
function ta(e) {
	return Qi + e;
}
function na(e, t) {
	return new Promise(function(n) {
		di().then(function() {
			var r = ta(e.channelName), i = {
				token: pi(),
				time: (/* @__PURE__ */ new Date()).getTime(),
				data: t,
				uuid: e.uuid
			}, a = JSON.stringify(i);
			ea().setItem(r, a);
			var o = document.createEvent("Event");
			o.initEvent("storage", !0, !0), o.key = r, o.newValue = a, window.dispatchEvent(o), n();
		});
	});
}
function ra(e, t) {
	var n = ta(e), r = function(e) {
		e.key === n && t(JSON.parse(e.newValue));
	};
	return window.addEventListener("storage", r), r;
}
function ia(e) {
	window.removeEventListener("storage", e);
}
function aa(e, t) {
	if (t = ki(t), !ca()) throw Error("BroadcastChannel: localstorage cannot be used");
	var n = pi(), r = new Ei(t.localstorage.removeTimeout), i = {
		channelName: e,
		uuid: n,
		eMIs: r
	};
	return i.listener = ra(e, function(e) {
		i.messagesCallback && e.uuid !== n && e.token && !r.has(e.token) && (e.data.time && e.data.time < i.messagesCallbackTime || (r.add(e.token), i.messagesCallback(e.data)));
	}), i;
}
function oa(e) {
	ia(e.listener);
}
function sa(e, t, n) {
	e.messagesCallbackTime = n, e.messagesCallback = t;
}
function ca() {
	var e = ea();
	if (!e) return !1;
	try {
		var t = "__broadcastchannel_check";
		e.setItem(t, "works"), e.removeItem(t);
	} catch {
		return !1;
	}
	return !0;
}
function la() {
	var e = 120, t = navigator.userAgent.toLowerCase();
	return t.includes("safari") && !t.includes("chrome") ? e * 2 : e;
}
var ua = {
	create: aa,
	close: oa,
	onMessage: sa,
	postMessage: na,
	canBeUsed: ca,
	type: $i,
	averageResponseTime: la,
	microSeconds: Zi
}, da = gi, fa = "simulate", pa = /* @__PURE__ */ new Set();
function ma(e) {
	var t = {
		name: e,
		messagesCallback: null
	};
	return pa.add(t), t;
}
function ha(e) {
	pa.delete(e);
}
function ga(e, t) {
	return new Promise(function(n) {
		return setTimeout(function() {
			Array.from(pa).filter(function(t) {
				return t.name === e.name;
			}).filter(function(t) {
				return t !== e;
			}).filter(function(e) {
				return !!e.messagesCallback;
			}).forEach(function(e) {
				return e.messagesCallback(t);
			}), n();
		}, 5);
	});
}
function _a(e, t) {
	e.messagesCallback = t;
}
function va() {
	return !0;
}
function ya() {
	return 5;
}
var ba = {
	create: ma,
	close: ha,
	onMessage: _a,
	postMessage: ga,
	canBeUsed: va,
	type: fa,
	averageResponseTime: ya,
	microSeconds: da
}, xa = [
	Ti,
	Xi,
	ua
];
function Sa(e) {
	var t = [].concat(e.methods, xa).filter(Boolean);
	if (e.type) {
		if (e.type === "simulate") return ba;
		var n = t.find(function(t) {
			return t.type === e.type;
		});
		if (n) return n;
		throw Error("method-type " + e.type + " not found");
	}
	e.webWorkerSupport || (t = t.filter(function(e) {
		return e.type !== "idb";
	}));
	var r = t.find(function(e) {
		return e.canBeUsed();
	});
	if (r) return r;
	throw Error("No usable method found in " + JSON.stringify(xa.map(function(e) {
		return e.type;
	})));
}
// ../../node_modules/.pnpm/broadcast-channel@5.3.0/node_modules/broadcast-channel/dist/esbrowser/broadcast-channel.js
var Ca = /* @__PURE__ */ new Set(), wa = 0, Ta = function(e, t) {
	this.id = wa++, Ca.add(this), this.name = e, Ea && (t = Ea), this.options = ki(t), this.method = Sa(this.options), this._iL = !1, this._onML = null, this._addEL = {
		message: [],
		internal: []
	}, this._uMP = /* @__PURE__ */ new Set(), this._befC = [], this._prepP = null, Oa(this);
};
Ta._pubkey = !0;
var Ea;
Ta.prototype = {
	postMessage: function(e) {
		if (this.closed) throw Error("BroadcastChannel.postMessage(): Cannot post message after channel has closed " + JSON.stringify(e));
		return Da(this, "message", e);
	},
	postInternal: function(e) {
		return Da(this, "internal", e);
	},
	set onmessage(e) {
		var t = {
			time: this.method.microSeconds(),
			fn: e
		};
		ja(this, "message", this._onML), e && typeof e == "function" ? (this._onML = t, Aa(this, "message", t)) : this._onML = null;
	},
	addEventListener: function(e, t) {
		var n = {
			time: this.method.microSeconds(),
			fn: t
		};
		Aa(this, e, n);
	},
	removeEventListener: function(e, t) {
		var n = this._addEL[e].find(function(e) {
			return e.fn === t;
		});
		ja(this, e, n);
	},
	close: function() {
		var e = this;
		if (!this.closed) {
			Ca.delete(this), this.closed = !0;
			var t = this._prepP ? this._prepP : K;
			return this._onML = null, this._addEL.message = [], t.then(function() {
				return Promise.all(Array.from(e._uMP));
			}).then(function() {
				return Promise.all(e._befC.map(function(e) {
					return e();
				}));
			}).then(function() {
				return e.method.close(e._state);
			});
		}
	},
	get type() {
		return this.method.type;
	},
	get isClosed() {
		return this.closed;
	}
};
function Da(e, t, n) {
	var r = {
		time: e.method.microSeconds(),
		type: t,
		data: n
	};
	return (e._prepP ? e._prepP : K).then(function() {
		var t = e.method.postMessage(e._state, r);
		return e._uMP.add(t), t.catch().then(function() {
			return e._uMP.delete(t);
		}), t;
	});
}
function Oa(e) {
	var t = e.method.create(e.name, e.options);
	ui(t) ? (e._prepP = t, t.then(function(t) {
		e._state = t;
	})) : e._state = t;
}
function ka(e) {
	return e._addEL.message.length > 0 || e._addEL.internal.length > 0;
}
function Aa(e, t, n) {
	e._addEL[t].push(n), Ma(e);
}
function ja(e, t, n) {
	e._addEL[t] = e._addEL[t].filter(function(e) {
		return e !== n;
	}), Na(e);
}
function Ma(e) {
	if (!e._iL && ka(e)) {
		var t = function(t) {
			e._addEL[t.type].forEach(function(e) {
				var n = e.time - 1e5;
				t.time >= n && e.fn(t.data);
			});
		}, n = e.method.microSeconds();
		e._prepP ? e._prepP.then(function() {
			e._iL = !0, e.method.onMessage(e._state, t, n);
		}) : (e._iL = !0, e.method.onMessage(e._state, t, n));
	}
}
function Na(e) {
	if (e._iL && !ka(e)) {
		e._iL = !1;
		var t = e.method.microSeconds();
		e.method.onMessage(e._state, null, t);
	}
}
// ../../packages/reactant-share/dist/esm/createTransport.js
var Pa = function(e, t, n) {
	var r = new Ta(`reactant-share-channel:${e}`);
	return B("Base", {
		listener: function(e) {
			return r.onmessage = function(t) {
				e(JSON.parse(t));
			}, function() {
				return r.onmessage = null, r.close();
			};
		},
		sender: function(e) {
			return r.postMessage(JSON.stringify(e));
		},
		prefix: `reactant-share:${e}`,
		verbose: t,
		logger: n
	});
};
// ../../packages/reactant-share/dist/esm/lock.js
function Fa(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Ia(e) {
	if (Array.isArray(e)) return e;
}
function La(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function Ra(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				La(a, r, i, o, s, "next", e);
			}
			function s(e) {
				La(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
function za(e, t) {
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
function Ba() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Va(e, t) {
	return Ia(e) || za(e, t) || Ua(e, t) || Ba();
}
function Ha(e, t) {
	var n, r, i, a = {
		label: 0,
		sent: function() {
			if (i[0] & 1) throw i[1];
			return i[1];
		},
		trys: [],
		ops: []
	}, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype), s = Object.defineProperty;
	return s(o, "next", { value: c(0) }), s(o, "throw", { value: c(1) }), s(o, "return", { value: c(2) }), typeof Symbol == "function" && s(o, Symbol.iterator, { value: function() {
		return this;
	} }), o;
	function c(e) {
		return function(t) {
			return l([e, t]);
		};
	}
	function l(s) {
		if (n) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (a = 0)), a;) try {
			if (n = 1, r && (i = s[0] & 2 ? r.return : s[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, s[1])).done) return i;
			switch (r = 0, i && (s = [s[0] & 2, i.value]), s[0]) {
				case 0:
				case 1:
					i = s;
					break;
				case 4: return a.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					a.label++, r = s[1], s = [0];
					continue;
				case 7:
					s = a.ops.pop(), a.trys.pop();
					continue;
				default:
					if (i = a.trys, !(i = i.length > 0 && i[i.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						a = 0;
						continue;
					}
					if (s[0] === 3 && (!i || s[1] > i[0] && s[1] < i[3])) {
						a.label = s[1];
						break;
					}
					if (s[0] === 6 && a.label < i[1]) {
						a.label = i[1], i = s;
						break;
					}
					if (i && a.label < i[2]) {
						a.label = i[2], a.ops.push(s);
						break;
					}
					i[2] && a.ops.pop(), a.trys.pop();
					continue;
			}
			s = t.call(e, a);
		} catch (e) {
			s = [6, e], r = 0;
		} finally {
			n = i = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
function Ua(e, t) {
	if (e) {
		if (typeof e == "string") return Fa(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Fa(e, t);
	}
}
var J = /* @__PURE__ */ new Map(), Wa = Ut(), Ga = "reactant:lock", Y = "reactant:tab", Ka, qa = !1, X, Ja = function(e, t) {
	e.length !== 0 && (Object.keys(localStorage).forEach(function(n) {
		if (!n.indexOf(Ga)) {
			var r = JSON.parse(localStorage.getItem(n) ?? "[]"), i = JSON.stringify(r.filter(function(t) {
				return e.indexOf(t.tabId) === -1;
			}));
			t.setItem(n, i);
		}
	}), e.forEach(function(e) {
		return t.removeItem(`${Y}:${e}`);
	}));
}, Ya = function() {
	qa || (qa = !0, window.addEventListener("pagehide", function() {
		Ja([Wa], localStorage);
	}));
}, Xa = function() {
	var e = [];
	return Object.keys(localStorage).forEach(function(t) {
		if (t.indexOf(Y)) t.indexOf(Ga) || JSON.parse(localStorage.getItem(t) ?? "[]").forEach(function(t) {
			localStorage.getItem(`${Y}:${t.tabId}`) || e.push(t.tabId);
		});
		else {
			var n = localStorage.getItem(t);
			if (n && Date.now() - Number(n) > 2999) {
				var r = t.replace(`${Y}:`, "");
				e.push(r);
			}
		}
	}), e;
}, Za = function() {
	if (Ka === void 0) {
		var e = `${Y}:${Wa}`;
		X.setItem(e, Date.now().toString()), Ka = window.setInterval(function() {
			return X.setItem(e, Date.now().toString());
		}, 1e3);
	}
}, Qa = function() {
	var e = document.createElement("iframe");
	e.src = "about:blank", e.setAttribute("style", "display: none;"), document.body.appendChild(e), X = e.contentWindow.localStorage;
}, $a = function(e, t) {
	return Qa(), Ya(), Za(), new Promise(function(n, r) {
		var i = Ut();
		J.set(e, J.get(e) ?? /* @__PURE__ */ new Map()), J.get(e).set(i, t);
		var a = `${Ga}:${e}`, o = localStorage.getItem(a), s = JSON.parse(o ?? "[]");
		s.push({
			tabId: Wa,
			lockId: i
		});
		var c = function(t) {
			return Ra(function() {
				var o, s, l, u, d;
				return Ha(this, function(f) {
					switch (f.label) {
						case 0:
							if (!(t.key === a && t.newValue) || (o = Va(JSON.parse(t.newValue), 1), s = o[0], s?.tabId !== Wa || s?.lockId !== i)) return [3, 5];
							window.removeEventListener("storage", c), f.label = 1;
						case 1: return f.trys.push([
							1,
							3,
							,
							4
						]), [4, J.get(e).get(i)({
							name: e,
							mode: "exclusive"
						})];
						case 2: return l = f.sent(), n(l), [3, 4];
						case 3: return u = f.sent(), r(u), [3, 4];
						case 4: J.get(e).delete(i), d = JSON.parse(localStorage.getItem(a) ?? "[]"), d.splice(0, 1), X.setItem(a, JSON.stringify(d)), f.label = 5;
						case 5: return [2];
					}
				});
			})();
		};
		window.addEventListener("storage", c), X.setItem(a, JSON.stringify(s)), Ja(Xa(), X);
	});
}, eo = function(e, t) {
	return navigator.locks?.request ? navigator.locks.request(e, t).catch(function(n) {
		return n.code === 18 && n.toString().startsWith("SecurityError") ? $a(e, t) : n;
	}) : $a(e, t);
};
// ../../packages/reactant-share/dist/esm/createApp.js
function to(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function no(e) {
	if (Array.isArray(e)) return to(e);
}
function ro(e, t, n, r, i, a, o) {
	try {
		var s = e[a](o), c = s.value;
	} catch (e) {
		n(e);
		return;
	}
	s.done ? t(c) : Promise.resolve(c).then(r, i);
}
function io(e) {
	return function() {
		var t = this, n = arguments;
		return new Promise(function(r, i) {
			var a = e.apply(t, n);
			function o(e) {
				ro(a, r, i, o, s, "next", e);
			}
			function s(e) {
				ro(a, r, i, o, s, "throw", e);
			}
			o(void 0);
		});
	};
}
function ao(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function oo(e) {
	if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function so() {
	throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function co(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			ao(e, t, n[t]);
		});
	}
	return e;
}
function lo(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function uo(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : lo(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function fo(e, t) {
	if (e == null) return {};
	var n = {}, r, i, a;
	if (typeof Reflect < "u" && Reflect.ownKeys) {
		for (r = Reflect.ownKeys(Object(e)), a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
		return n;
	}
	if (n = po(e, t), Object.getOwnPropertySymbols) for (r = Object.getOwnPropertySymbols(e), a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
	return n;
}
function po(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.getOwnPropertyNames(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
	return n;
}
function mo(e) {
	return no(e) || oo(e) || go(e) || so();
}
function ho(e, t) {
	var n, r, i, a = {
		label: 0,
		sent: function() {
			if (i[0] & 1) throw i[1];
			return i[1];
		},
		trys: [],
		ops: []
	}, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype), s = Object.defineProperty;
	return s(o, "next", { value: c(0) }), s(o, "throw", { value: c(1) }), s(o, "return", { value: c(2) }), typeof Symbol == "function" && s(o, Symbol.iterator, { value: function() {
		return this;
	} }), o;
	function c(e) {
		return function(t) {
			return l([e, t]);
		};
	}
	function l(s) {
		if (n) throw TypeError("Generator is already executing.");
		for (; o && (o = 0, s[0] && (a = 0)), a;) try {
			if (n = 1, r && (i = s[0] & 2 ? r.return : s[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, s[1])).done) return i;
			switch (r = 0, i && (s = [s[0] & 2, i.value]), s[0]) {
				case 0:
				case 1:
					i = s;
					break;
				case 4: return a.label++, {
					value: s[1],
					done: !1
				};
				case 5:
					a.label++, r = s[1], s = [0];
					continue;
				case 7:
					s = a.ops.pop(), a.trys.pop();
					continue;
				default:
					if (i = a.trys, !(i = i.length > 0 && i[i.length - 1]) && (s[0] === 6 || s[0] === 2)) {
						a = 0;
						continue;
					}
					if (s[0] === 3 && (!i || s[1] > i[0] && s[1] < i[3])) {
						a.label = s[1];
						break;
					}
					if (s[0] === 6 && a.label < i[1]) {
						a.label = i[1], i = s;
						break;
					}
					if (i && a.label < i[2]) {
						a.label = i[2], a.ops.push(s);
						break;
					}
					i[2] && a.ops.pop(), a.trys.pop();
					continue;
			}
			s = t.call(e, a);
		} catch (e) {
			s = [6, e], r = 0;
		} finally {
			n = i = 0;
		}
		if (s[0] & 5) throw s[1];
		return {
			value: s[0] ? s[1] : void 0,
			done: !0
		};
	}
}
function go(e, t) {
	if (e) {
		if (typeof e == "string") return to(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return to(e, t);
	}
}
var Z = function(e) {
	var t = e.share, n = fo(e, ["share"]), r, i;
	(r = n).modules ?? (r.modules = []), (i = n).devOptions ?? (i.devOptions = {}), n.devOptions.enablePatches = !0, n.modules.push(V, {
		provide: mt,
		useFactory: function(e) {
			var n;
			return {
				stateKey: `lastAction-${t.name}`,
				ignoreAction: function(t) {
					n ||= e.get(H);
					var r = t._patches?.[0]?.path[0];
					return t.type === "@@router/LOCATION_CHANGE" || r && n.hasIsolatedState(`${r}`);
				}
			};
		},
		deps: [ee]
	}, {
		provide: ge,
		useValue: t
	}, H), t.enablePatchesChecker && n.modules.push(Jr);
	var a, o, s, c = t.transports?.server, l = t.transports?.client, u = t.port === "server", f = t.transform;
	if (t.transform = function(e) {
		var n = t.transports?.server, r = t.transports?.client;
		if (e === "server") {
			if (!n) throw Error("'transports.server' does not exist.");
			o = $r({
				app: a,
				transport: n,
				disposeServer: o,
				disposeClient: s,
				enablePatchesChecker: t.enablePatchesChecker
			});
		} else {
			if (!r) throw Error("'transports.client' does not exist.");
			s = li({
				app: a,
				transport: r,
				disposeServer: o,
				disposeClient: s,
				enablePatchesFilter: t.enablePatchesFilter
			});
		}
		f?.(e);
	}, a = d(n), t.port) {
		if (u) {
			if (!c) throw Error("'transports.server' does not exist.");
			o = $r({
				app: a,
				transport: c,
				enablePatchesChecker: t.enablePatchesChecker
			});
		} else {
			if (!l) throw Error("'transports.client' does not exist.");
			s = li({
				app: a,
				transport: l,
				enablePatchesFilter: t.enablePatchesFilter
			});
		}
	}
	return a;
}, _o = function(e) {
	return io(function() {
		var t, n, r, i, a, o;
		return ho(this, function(s) {
			return e.share.forcedSyncClient = !0, i = /^((?!chrome|android).)*safari/i.test(navigator.userAgent), i && !e.share.forcedShare ? (e.share.transports = {}, e.share.port = void 0, e.share.type = "Base", a = Z(e), [2, a]) : ((t = e.share).transports ?? (t.transports = {}), (n = e.share.transports).client ?? (n.client = Pa(e.share.name, e.share.enableTransportDebugger, e.share.transportLogger)), (r = e.share.transports).server ?? (r.server = Pa(e.share.name, e.share.enableTransportDebugger, e.share.transportLogger)), e.share.port ? (o = Z(e), [2, o]) : [2, new Promise(function(t, n) {
				var r, i = !1, a = function(a) {
					e.share.port = a;
					try {
						r = Z(e), t(r);
					} catch (e) {
						i = !0, n(e);
					}
				};
				eo(`reactant-share-app-lock:${e.share.name}`, function() {
					return io(function() {
						var t, n;
						return ho(this, function(o) {
							switch (o.label) {
								case 0: return i ? [2] : (r ? (t = (n = e.share).transform) == null || t.call(n, "server") : a("server"), r ? [4, new Promise(function() {})] : [3, 2]);
								case 1: o.sent(), o.label = 2;
								case 2: return [2];
							}
						});
					})();
				}), Promise.resolve().then(function() {
					return e.share.transports?.client?.emit(ce);
				}).catch(function() {
					return !1;
				}).then(function(e) {
					e && !r && !i && a("client");
				});
			})]);
		});
	})();
}, vo = function(e) {
	return io(function() {
		var t, n, r, i, a, o, s, c, l, u, d, f;
		return ho(this, function(p) {
			switch (p.label) {
				case 0:
					if (e.share === void 0) throw Error("'createSharedApp(options)' should be set 'share' option.");
					switch ((t = e.share).enablePatchesChecker ?? (t.enablePatchesChecker = !1), (n = e.share).forcedSyncClient ?? (n.forcedSyncClient = !0), a = e.share.type, a) {
						case "SharedWorker": return [3, 1];
						case "SharedTab": return [3, 5];
						case "Base": return [3, 7];
					}
					return [3, 8];
				case 1:
					if (p.trys.push([
						1,
						2,
						,
						4
					]), i = {
						server: e.share.transports?.server,
						client: e.share.transports?.client
					}, e.share.port === "client" && e.share.worker && ((o = i).client ?? (o.client = B("SharedWorkerClient", {
						worker: e.share.worker,
						prefix: `reactant-share:${e.share.name}`,
						verbose: e.share.enableTransportDebugger,
						logger: e.share.transportLogger
					}))), e.share.port === "server") (s = i).server ?? (s.server = B("SharedWorkerInternal", {
						prefix: `reactant-share:${e.share.name}`,
						verbose: e.share.enableTransportDebugger,
						logger: e.share.transportLogger
					}));
					else if (e.share.port === "client" && !i.client) {
						if (typeof e.share.workerURL != "string") throw Error("The value of 'options.share.workerURL' should be a string.");
						i.client = B("SharedWorkerClient", {
							worker: new SharedWorker(e.share.workerURL),
							prefix: `reactant-share:${e.share.name}`,
							verbose: e.share.enableTransportDebugger,
							logger: e.share.transportLogger
						});
					}
					return e.share.transports = i, r = Z(e), [3, 4];
				case 2: return c = p.sent(), console.warn(c), l = e.share, l.port, l.workerURL, u = l.name, d = fo(l, [
					"port",
					"workerURL",
					"name"
				]), [4, _o(uo(co({}, e), { share: uo(co({}, d), {
					type: "SharedTab",
					name: u,
					forcedSyncClient: !0
				}) }))];
				case 3: return r = p.sent(), [3, 4];
				case 4: return [3, 9];
				case 5: return [4, _o(e)];
				case 6: return r = p.sent(), [3, 9];
				case 7: return r = Z(e), [3, 9];
				case 8: throw Error("The value of 'options.share.type' be 'SharedTab', 'SharedWorker' or 'Base'.");
				case 9: return f = r.bootstrap, [2, uo(co({}, r), {
					destroy: function() {
						var t, n, i, a;
						r.destroy(), (n = e.share.transports) == null || (t = n.client) == null || t.dispose(), (a = e.share.transports) == null || (i = a.server) == null || i.dispose();
					},
					bootstrap: function() {
						var e = [...arguments];
						return io(function() {
							var t, n;
							return ho(this, function(i) {
								switch (i.label) {
									case 0: return t = f.apply(void 0, mo(e)), n = r.container.get(H), n.isClient ? [4, n.syncFullStatePromise] : [3, 2];
									case 1: i.sent(), i.label = 2;
									case 2: return [2, t];
								}
							});
						})();
					}
				})];
			}
		});
	})();
};
// ../../packages/reactant-share/dist/esm/delegate.js
function yo(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function bo(e) {
	if (Array.isArray(e)) return e;
}
function xo(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function So(e, t) {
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
function Co() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function wo(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t], r = Object.keys(n);
		typeof Object.getOwnPropertySymbols == "function" && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
			return Object.getOwnPropertyDescriptor(n, e).enumerable;
		}))), r.forEach(function(t) {
			xo(e, t, n[t]);
		});
	}
	return e;
}
function To(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Eo(e, t) {
	return t ??= {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : To(Object(t)).forEach(function(n) {
		Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
	}), e;
}
function Do(e, t) {
	return bo(e) || So(e, t) || Oo(e, t) || Co();
}
function Oo(e, t) {
	if (e) {
		if (typeof e == "string") return yo(e, t);
		var n = Object.prototype.toString.call(e).slice(8, -1);
		if (n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set") return Array.from(e);
		if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return yo(e, t);
	}
}
var ko = function(e, t, n) {
	var r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, i = e[t], a = n ?? [];
	if (typeof t != "string") throw Error("'delegate()' is valid only for method name with string type.");
	if (typeof i != "function") throw Error(`The property '${t}'' must be a method in class '${e.constructor.name}'.`);
	if (!Array.isArray(a)) throw Error(`The parameters of the method '${t}' must be an array.`);
	var o = e;
	if (o[u]?.isBound(H)) {
		var s = o[u].get(H);
		if (o[ve]) return o[ve]({
			module: o[l],
			method: t,
			args: a
		});
		if (s.isClient) return s.transports.client ? s.transports.client.emit(Eo(wo({}, r), { name: se }), {
			module: o[l],
			method: t,
			args: a,
			hook: r._extra?.serverHook
		}).then(function(e) {
			if (e) {
				var t = Do(e, 2), n = t[0], r = t[1];
				return s.lastAction.sequence >= n ? r : s.syncFullState({ forceSync: !1 }).then(function() {
					return r;
				});
			}
		}) : Promise.reject(/* @__PURE__ */ Error("Detected that the current client transport does not exist."));
	}
	return i.apply(o, a);
}, Q = oe(), $ = class {
	constructor() {
		this.count = 0;
	}
	increase() {
		this.count += 1;
	}
};
m([s, v("design:type", Object)], $.prototype, "count", void 0), m([
	c,
	v("design:type", Function),
	v("design:paramtypes", []),
	v("design:returntype", void 0)
], $.prototype, "increase", null), $ = m([h({ name: "sharedCounter" })], $);
var Ao = class extends e {
	constructor(e) {
		super(), this.counter = e;
	}
	component() {
		let e = _(() => this.counter.count), [t, n] = (0, W.useState)(!1), [r, i] = (0, W.useState)(!1);
		return /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "counter-demo",
			children: [
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "counter-readout",
					children: [/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "runtime-label",
						id: "shared-value-label",
						children: "Shared count"
					}), /* @__PURE__ */ (0, Q.jsx)("output", {
						"aria-labelledby": "shared-value-label",
						children: e
					})]
				}),
				/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "runtime-controls",
					children: /* @__PURE__ */ (0, Q.jsx)("button", {
						type: "button",
						className: "runtime-primary",
						onClick: async () => {
							n(!0), i(!1);
							try {
								await ko(this.counter, "increase", []);
							} catch {
								i(!0);
							} finally {
								n(!1);
							}
						},
						disabled: t,
						children: "Increase shared count"
					})
				}),
				/* @__PURE__ */ (0, Q.jsx)("p", {
					className: "runtime-snapshot",
					role: "status",
					children: r ? "Could not reach the shared app. Try again." : "SharedTab · same browser"
				})
			]
		});
	}
};
Ao = m([h(), v("design:paramtypes", [$ === void 0 ? Object : $])], Ao);
async function jo() {
	let e = await vo({
		main: Ao,
		render: (e) => e,
		share: {
			name: "reactant-docs-shared-counter",
			type: "SharedTab",
			forcedSyncClient: !0
		}
	});
	try {
		return await e.bootstrap();
	} catch (t) {
		throw e.destroy(), t;
	}
}
var Mo;
async function No(e) {
	!navigator.locks || !globalThis.BroadcastChannel ? e(/* @__PURE__ */ (0, Q.jsx)("p", {
		role: "status",
		children: "This browser does not support the APIs required for SharedTab."
	})) : (Mo ??= jo(), e(await Mo));
}
export { No as mount };
