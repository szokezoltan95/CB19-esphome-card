/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const J = globalThis, ht = J.ShadowRoot && (J.ShadyCSS === void 0 || J.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ut = Symbol(), bt = /* @__PURE__ */ new WeakMap();
let Tt = class {
  constructor(t, i, o) {
    if (this._$cssResult$ = !0, o !== ut) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (ht && t === void 0) {
      const o = i !== void 0 && i.length === 1;
      o && (t = bt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), o && bt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Qt = (e) => new Tt(typeof e == "string" ? e : e + "", void 0, ut), Ut = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((o, s, n) => o + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[n + 1], e[0]);
  return new Tt(i, e, ut);
}, te = (e, t) => {
  if (ht) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const o = document.createElement("style"), s = J.litNonce;
    s !== void 0 && o.setAttribute("nonce", s), o.textContent = i.cssText, e.appendChild(o);
  }
}, vt = ht ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const o of t.cssRules) i += o.cssText;
  return Qt(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ee, defineProperty: ie, getOwnPropertyDescriptor: oe, getOwnPropertyNames: se, getOwnPropertySymbols: ne, getPrototypeOf: re } = Object, A = globalThis, mt = A.trustedTypes, ae = mt ? mt.emptyScript : "", le = A.reactiveElementPolyfillSupport, I = (e, t) => e, Q = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ae : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, ft = (e, t) => !ee(e, t), yt = { attribute: !0, type: String, converter: Q, reflect: !1, useDefault: !1, hasChanged: ft };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), A.litPropertyMetadata ?? (A.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let U = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = yt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const o = Symbol(), s = this.getPropertyDescriptor(t, o, i);
      s !== void 0 && ie(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, i, o) {
    const { get: s, set: n } = oe(this.prototype, t) ?? { get() {
      return this[i];
    }, set(r) {
      this[i] = r;
    } };
    return { get: s, set(r) {
      const l = s?.call(this);
      n?.call(this, r), this.requestUpdate(t, l, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? yt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(I("elementProperties"))) return;
    const t = re(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(I("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(I("properties"))) {
      const i = this.properties, o = [...se(i), ...ne(i)];
      for (const s of o) this.createProperty(s, i[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [o, s] of i) this.elementProperties.set(o, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, o] of this.elementProperties) {
      const s = this._$Eu(i, o);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const o = new Set(t.flat(1 / 0).reverse());
      for (const s of o) i.unshift(vt(s));
    } else t !== void 0 && i.push(vt(t));
    return i;
  }
  static _$Eu(t, i) {
    const o = i.attribute;
    return o === !1 ? void 0 : typeof o == "string" ? o : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const o of i.keys()) this.hasOwnProperty(o) && (t.set(o, this[o]), delete this[o]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return te(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, o) {
    this._$AK(t, o);
  }
  _$ET(t, i) {
    const o = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, o);
    if (s !== void 0 && o.reflect === !0) {
      const n = (o.converter?.toAttribute !== void 0 ? o.converter : Q).toAttribute(i, o.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const o = this.constructor, s = o._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const n = o.getPropertyOptions(s), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : Q;
      this._$Em = s;
      const l = r.fromAttribute(i, n.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, o, s = !1, n) {
    if (t !== void 0) {
      const r = this.constructor;
      if (s === !1 && (n = this[t]), o ?? (o = r.getPropertyOptions(t)), !((o.hasChanged ?? ft)(n, i) || o.useDefault && o.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, o)))) return;
      this.C(t, i, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: o, reflect: s, wrapped: n }, r) {
    o && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? i ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || o || (i = void 0), this._$AL.set(t, i)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [s, n] of o) {
        const { wrapped: r } = n, l = this[s];
        r !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, n, l);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((o) => o.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (o) {
      throw t = !1, this._$EM(), o;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
U.elementStyles = [], U.shadowRootOptions = { mode: "open" }, U[I("elementProperties")] = /* @__PURE__ */ new Map(), U[I("finalized")] = /* @__PURE__ */ new Map(), le?.({ ReactiveElement: U }), (A.reactiveElementVersions ?? (A.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis, $t = (e) => e, tt = W.trustedTypes, wt = tt ? tt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Nt = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, Dt = "?" + S, ce = `<${Dt}>`, B = document, G = () => B.createComment(""), V = (e) => e === null || typeof e != "object" && typeof e != "function", gt = Array.isArray, de = (e) => gt(e) || typeof e?.[Symbol.iterator] == "function", rt = `[ 	
\f\r]`, j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, xt = /-->/g, St = />/g, P = RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), At = /'/g, Ct = /"/g, zt = /^(?:script|style|textarea|title)$/i, pe = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), c = pe(1), C = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), Et = /* @__PURE__ */ new WeakMap(), M = B.createTreeWalker(B, 129);
function jt(e, t) {
  if (!gt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return wt !== void 0 ? wt.createHTML(t) : t;
}
const he = (e, t) => {
  const i = e.length - 1, o = [];
  let s, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = j;
  for (let l = 0; l < i; l++) {
    const a = e[l];
    let d, g, u = -1, f = 0;
    for (; f < a.length && (r.lastIndex = f, g = r.exec(a), g !== null); ) f = r.lastIndex, r === j ? g[1] === "!--" ? r = xt : g[1] !== void 0 ? r = St : g[2] !== void 0 ? (zt.test(g[2]) && (s = RegExp("</" + g[2], "g")), r = P) : g[3] !== void 0 && (r = P) : r === P ? g[0] === ">" ? (r = s ?? j, u = -1) : g[1] === void 0 ? u = -2 : (u = r.lastIndex - g[2].length, d = g[1], r = g[3] === void 0 ? P : g[3] === '"' ? Ct : At) : r === Ct || r === At ? r = P : r === xt || r === St ? r = j : (r = P, s = void 0);
    const _ = r === P && e[l + 1].startsWith("/>") ? " " : "";
    n += r === j ? a + ce : u >= 0 ? (o.push(d), a.slice(0, u) + Nt + a.slice(u) + S + _) : a + S + (u === -2 ? l : _);
  }
  return [jt(e, n + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), o];
};
class q {
  constructor({ strings: t, _$litType$: i }, o) {
    let s;
    this.parts = [];
    let n = 0, r = 0;
    const l = t.length - 1, a = this.parts, [d, g] = he(t, i);
    if (this.el = q.createElement(d, o), M.currentNode = this.el.content, i === 2 || i === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = M.nextNode()) !== null && a.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Nt)) {
          const f = g[r++], _ = s.getAttribute(u).split(S), b = /([.?@])?(.*)/.exec(f);
          a.push({ type: 1, index: n, name: b[2], strings: _, ctor: b[1] === "." ? fe : b[1] === "?" ? ge : b[1] === "@" ? _e : et }), s.removeAttribute(u);
        } else u.startsWith(S) && (a.push({ type: 6, index: n }), s.removeAttribute(u));
        if (zt.test(s.tagName)) {
          const u = s.textContent.split(S), f = u.length - 1;
          if (f > 0) {
            s.textContent = tt ? tt.emptyScript : "";
            for (let _ = 0; _ < f; _++) s.append(u[_], G()), M.nextNode(), a.push({ type: 2, index: ++n });
            s.append(u[f], G());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Dt) a.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(S, u + 1)) !== -1; ) a.push({ type: 7, index: n }), u += S.length - 1;
      }
      n++;
    }
  }
  static createElement(t, i) {
    const o = B.createElement("template");
    return o.innerHTML = t, o;
  }
}
function z(e, t, i = e, o) {
  if (t === C) return t;
  let s = o !== void 0 ? i._$Co?.[o] : i._$Cl;
  const n = V(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(e), s._$AT(e, i, o)), o !== void 0 ? (i._$Co ?? (i._$Co = []))[o] = s : i._$Cl = s), s !== void 0 && (t = z(e, s._$AS(e, t.values), s, o)), t;
}
class ue {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: o } = this._$AD, s = (t?.creationScope ?? B).importNode(i, !0);
    M.currentNode = s;
    let n = M.nextNode(), r = 0, l = 0, a = o[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let d;
        a.type === 2 ? d = new X(n, n.nextSibling, this, t) : a.type === 1 ? d = new a.ctor(n, a.name, a.strings, this, t) : a.type === 6 && (d = new be(n, this, t)), this._$AV.push(d), a = o[++l];
      }
      r !== a?.index && (n = M.nextNode(), r++);
    }
    return M.currentNode = B, s;
  }
  p(t) {
    let i = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(t, o, i), i += o.strings.length - 2) : o._$AI(t[i])), i++;
  }
}
class X {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, o, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = o, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && t?.nodeType === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = z(this, t, i), V(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== C && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : de(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && V(this._$AH) ? this._$AA.nextSibling.data = t : this.T(B.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: o } = t, s = typeof o == "number" ? this._$AC(t) : (o.el === void 0 && (o.el = q.createElement(jt(o.h, o.h[0]), this.options)), o);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const n = new ue(s, this), r = n.u(this.options);
      n.p(i), this.T(r), this._$AH = n;
    }
  }
  _$AC(t) {
    let i = Et.get(t.strings);
    return i === void 0 && Et.set(t.strings, i = new q(t)), i;
  }
  k(t) {
    gt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let o, s = 0;
    for (const n of t) s === i.length ? i.push(o = new X(this.O(G()), this.O(G()), this, this.options)) : o = i[s], o._$AI(n), s++;
    s < i.length && (this._$AR(o && o._$AB.nextSibling, s), i.length = s);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const o = $t(t).nextSibling;
      $t(t).remove(), t = o;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class et {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, o, s, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = i, this._$AM = s, this.options = n, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = p;
  }
  _$AI(t, i = this, o, s) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = z(this, t, i, 0), r = !V(t) || t !== this._$AH && t !== C, r && (this._$AH = t);
    else {
      const l = t;
      let a, d;
      for (t = n[0], a = 0; a < n.length - 1; a++) d = z(this, l[o + a], i, a), d === C && (d = this._$AH[a]), r || (r = !V(d) || d !== this._$AH[a]), d === p ? t = p : t !== p && (t += (d ?? "") + n[a + 1]), this._$AH[a] = d;
    }
    r && !s && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class fe extends et {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class ge extends et {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class _e extends et {
  constructor(t, i, o, s, n) {
    super(t, i, o, s, n), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = z(this, t, i, 0) ?? p) === C) return;
    const o = this._$AH, s = t === p && o !== p || t.capture !== o.capture || t.once !== o.once || t.passive !== o.passive, n = t !== p && (o === p || s);
    s && this.element.removeEventListener(this.name, this, o), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class be {
  constructor(t, i, o) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    z(this, t);
  }
}
const ve = W.litHtmlPolyfillSupport;
ve?.(q, X), (W.litHtmlVersions ?? (W.litHtmlVersions = [])).push("3.3.2");
const me = (e, t, i) => {
  const o = i?.renderBefore ?? t;
  let s = o._$litPart$;
  if (s === void 0) {
    const n = i?.renderBefore ?? null;
    o._$litPart$ = s = new X(t.insertBefore(G(), n), n, void 0, i ?? {});
  }
  return s._$AI(e), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis;
let D = class extends U {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const t = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = t.firstChild), t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = me(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return C;
  }
};
D._$litElement$ = !0, D.finalized = !0, F.litElementHydrateSupport?.({ LitElement: D });
const ye = F.litElementPolyfillSupport;
ye?.({ LitElement: D });
(F.litElementVersions ?? (F.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Lt = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $e = { attribute: !0, type: String, converter: Q, reflect: !1, hasChanged: ft }, we = (e = $e, t, i) => {
  const { kind: o, metadata: s } = i;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), o === "setter" && ((e = Object.create(e)).wrapped = !0), n.set(i.name, e), o === "accessor") {
    const { name: r } = i;
    return { set(l) {
      const a = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(r, a, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, e, l), l;
    } };
  }
  if (o === "setter") {
    const { name: r } = i;
    return function(l) {
      const a = this[r];
      t.call(this, l), this.requestUpdate(r, a, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + o);
};
function it(e) {
  return (t, i) => typeof i == "object" ? we(e, t, i) : ((o, s, n) => {
    const r = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, o), r ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function E(e) {
  return it({ ...e, state: !0, attribute: !1 });
}
const xe = Ut`
  :host { display:block; color:var(--primary-text-color); }
  * { box-sizing:border-box; }
  details { border:1px solid var(--divider-color,#aaa5); border-radius:12px; margin:10px 0; overflow:hidden; }
  summary { padding:14px; cursor:pointer; font-weight:600; }
  .content { padding:0 12px 12px; display:grid; gap:12px; }
  .field { display:grid; gap:5px; min-width:0; }
  .boolean-fallback { grid-template-columns:1fr auto; align-items:center; }
  .boolean-fallback input { margin:0 6px; accent-color:var(--primary-color); }
  .field-head { display:flex; align-items:center; gap:6px; justify-content:space-between; }
  .field label { font-size:.86rem; font-weight:500; }
  small,.helper { color:var(--secondary-text-color); font-size:.78rem; line-height:1.35; }
  .grid { display:grid; gap:12px; grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr)); }
  select,input:not([type=checkbox]) { min-width:0; width:100%; min-height:40px; border:1px solid var(--divider-color,#aaa); border-radius:6px; background:var(--secondary-background-color); color:var(--primary-text-color); font:inherit; padding:7px; }
  input[type=color] { width:42px; min-height:38px; padding:3px; flex:none; }
  .inline { display:flex; gap:8px; align-items:center; }
  .inline > :last-child { flex:1; min-width:0; }
  .reset { border:none; background:none; color:var(--primary-color); cursor:pointer; font:inherit; font-size:.75rem; padding:4px; }
  button { font:inherit; cursor:pointer; color:var(--primary-color); background:transparent; border:1px solid var(--divider-color); border-radius:7px; padding:8px; }
  button:disabled { opacity:.5; cursor:default; }
  .status { padding:10px; border-radius:8px; background:var(--secondary-background-color); font-size:.83rem; }
  .warning { color:var(--warning-color,#e99b00); }
  .success { color:var(--success-color,#43a047); }
  .color-row { display:flex; align-items:center; gap:6px; }
  .swatch { width:32px; height:32px; border:1px solid var(--divider-color); border-radius:6px; flex:none; }
  .color-row input[type=text] { flex:1; }
  .graphic-preview { padding:8px; background:var(--card-background-color); border-radius:8px; }
  .graphic-preview svg { display:block; width:100%; max-height:120px; }
  .gate-svg-wrap { width:100%; }
  .section-note { margin:0; font-size:.82rem; color:var(--secondary-text-color); }
  :focus-visible { outline:2px solid var(--primary-color); outline-offset:2px; }
`, h = {
  view_mode: "graphic",
  graphic: {
    post_style: "classic",
    wing_style: "classic",
    post_color: "#C5C6C6",
    cap_color: "#B2B3B3",
    wing_color: "#9D9E9E",
    frame_color: "#2B2A29",
    hinge_color: "#2B2A29"
  },
  header: {
    enabled: !1,
    title: "Gate",
    show_state: !0,
    show_position: !0,
    settings_button_position: "graphic"
  },
  settings_button: {
    enabled: !0
  },
  controls: {
    enabled: !0,
    show_open: !0,
    show_stop: !0,
    show_close: !0,
    show_pedestrian: "auto",
    available_action_tint: !0
  },
  icons: {
    open: "mdi:arrow-expand-horizontal",
    stop: "mdi:stop",
    close: "mdi:arrow-collapse-horizontal",
    pedestrian: "mdi:walk"
  },
  icon_tune: {
    x: -3,
    y: -3,
    open_x: 0,
    open_y: 0,
    stop_x: 0,
    stop_y: 0,
    close_x: 0,
    close_y: 0,
    pedestrian_x: 0,
    pedestrian_y: 0
  },
  colors: {
    button_default: {
      open: "var(--secondary-background-color)",
      stop: "var(--secondary-background-color)",
      close: "var(--secondary-background-color)",
      pedestrian: "var(--secondary-background-color)"
    },
    button_active: {
      open: "color-mix(in srgb, #22c55e 18%, var(--secondary-background-color))",
      stop: "color-mix(in srgb, #ef4444 18%, var(--secondary-background-color))",
      close: "color-mix(in srgb, #f59e0b 18%, var(--secondary-background-color))",
      pedestrian: "color-mix(in srgb, #3b82f6 18%, var(--secondary-background-color))"
    },
    button_available: {
      open: "color-mix(in srgb, #16a34a 12%, var(--secondary-background-color))",
      stop: "color-mix(in srgb, #dc2626 12%, var(--secondary-background-color))",
      close: "color-mix(in srgb, #d97706 12%, var(--secondary-background-color))",
      pedestrian: "color-mix(in srgb, #2563eb 12%, var(--secondary-background-color))"
    },
    icon_default: {
      open: "#ffffff",
      stop: "#ffffff",
      close: "#ffffff",
      pedestrian: "#ffffff"
    },
    icon_active: {
      open: "#ffffff",
      stop: "#ffffff",
      close: "#ffffff",
      pedestrian: "#ffffff"
    },
    icon_available: {
      open: "#ffffff",
      stop: "#ffffff",
      close: "#ffffff",
      pedestrian: "#ffffff"
    }
  },
  effects: {
    active_action: "pulse"
  },
  padding: {
    card: "8px 10px 8px",
    visual: "10px 14px 6px",
    controls_top: "2px",
    header_bottom: "4px",
    content_gap: "6px"
  }
};
function lt(e) {
  const t = e.ui ?? {};
  return {
    view_mode: t.view_mode ?? h.view_mode,
    graphic: {
      ...h.graphic,
      ...t.graphic
    },
    header: {
      enabled: t.header?.enabled ?? h.header.enabled,
      title: t.header?.title ?? h.header.title,
      show_state: t.header?.show_state ?? h.header.show_state,
      show_position: t.header?.show_position ?? h.header.show_position,
      settings_button_position: t.header?.settings_button_position ?? h.header.settings_button_position
    },
    settings_button: {
      enabled: t.settings_button?.enabled ?? h.settings_button.enabled
    },
    controls: {
      enabled: t.controls?.enabled ?? h.controls.enabled,
      show_open: t.controls?.show_open ?? h.controls.show_open,
      show_stop: t.controls?.show_stop ?? h.controls.show_stop,
      show_close: t.controls?.show_close ?? h.controls.show_close,
      show_pedestrian: t.controls?.show_pedestrian ?? h.controls.show_pedestrian,
      available_action_tint: t.controls?.available_action_tint ?? h.controls.available_action_tint
    },
    icons: {
      open: t.icons?.open ?? h.icons.open,
      stop: t.icons?.stop ?? h.icons.stop,
      close: t.icons?.close ?? h.icons.close,
      pedestrian: t.icons?.pedestrian ?? h.icons.pedestrian
    },
    icon_tune: {
      x: t.icon_tune?.x ?? h.icon_tune.x,
      y: t.icon_tune?.y ?? h.icon_tune.y,
      open_x: t.icon_tune?.open_x ?? h.icon_tune.open_x,
      open_y: t.icon_tune?.open_y ?? h.icon_tune.open_y,
      stop_x: t.icon_tune?.stop_x ?? h.icon_tune.stop_x,
      stop_y: t.icon_tune?.stop_y ?? h.icon_tune.stop_y,
      close_x: t.icon_tune?.close_x ?? h.icon_tune.close_x,
      close_y: t.icon_tune?.close_y ?? h.icon_tune.close_y,
      pedestrian_x: t.icon_tune?.pedestrian_x ?? h.icon_tune.pedestrian_x,
      pedestrian_y: t.icon_tune?.pedestrian_y ?? h.icon_tune.pedestrian_y
    },
    colors: {
      button_default: {
        ...h.colors.button_default,
        ...t.colors?.button_default ?? {}
      },
      button_active: {
        ...h.colors.button_active,
        ...t.colors?.button_active ?? {}
      },
      button_available: {
        ...h.colors.button_available,
        ...t.colors?.button_available ?? {}
      },
      icon_default: {
        ...h.colors.icon_default,
        ...t.colors?.icon_default ?? {}
      },
      icon_active: {
        ...h.colors.icon_active,
        ...t.colors?.icon_active ?? {}
      },
      icon_available: {
        ...h.colors.icon_available,
        ...t.colors?.icon_available ?? {}
      }
    },
    effects: {
      active_action: t.effects?.active_action ?? h.effects.active_action
    },
    padding: {
      card: t.padding?.card ?? h.padding.card,
      visual: t.padding?.visual ?? h.padding.visual,
      controls_top: t.padding?.controls_top ?? h.padding.controls_top,
      header_bottom: t.padding?.header_bottom ?? h.padding.header_bottom,
      content_gap: t.padding?.content_gap ?? h.padding.content_gap
    }
  };
}
function ct(e, t) {
  return t.split(".").reduce((i, o) => i?.[o], e);
}
function kt(e, t, i) {
  const o = t.split(".");
  function s(n, r) {
    const l = { ...n }, a = o[r];
    if (r === o.length - 1)
      i === void 0 ? delete l[a] : l[a] = i;
    else {
      const d = s(l[a] ?? {}, r + 1);
      Object.keys(d).length ? l[a] = d : delete l[a];
    }
    return l;
  }
  return s(e, 0);
}
const Se = `
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 20517.43 6772.07"
  class="gate-svg"
  aria-hidden="true"
>
  <defs>
    <style>
      .str0 { stroke:#2B2A29; stroke-width:99.32; stroke-miterlimit:22.9256; }
      .str1 { stroke:#2B2A29; stroke-width:148.99; stroke-miterlimit:22.9256; }
      .str2 { stroke:#2B2A29; stroke-width:7.57; stroke-miterlimit:22.9256; }

      .fil0 { fill:#9D9E9E; }
      .fil1 { fill:#C5C6C6; }
      .fil2 { fill:#B2B3B3; }
      .fil3 { fill:#2B2A29; }
    </style>
  </defs>

  <g id="gate-root">
    <g id="left-post-group">
      <rect id="left-post-body"
            class="fil1 str1"
            x="421"
            y="466.29"
            width="1623.1"
            height="6231.29"/>
      <rect id="left-post-cap"
            class="fil2 str1"
            x="74.49"
            y="74.49"
            width="2316.12"
            height="391.8"
            rx="99.32"
            ry="67.09"/>
    </g>

    <g id="right-post-group">
      <rect id="right-post-body"
            class="fil1 str1"
            x="18473.32"
            y="466.29"
            width="1623.1"
            height="6231.29"/>
      <rect id="right-post-cap"
            class="fil2 str1"
            x="18126.81"
            y="74.49"
            width="2316.12"
            height="391.8"
            rx="99.32"
            ry="67.09"/>
    </g>

    <g id="left-hinges-group">
      <rect id="left-hinge-top"
            class="fil3 str2"
            x="2012.77"
            y="1560.41"
            width="478.72"
            height="249.55"
            rx="117.57"
            ry="72.64"/>
      <rect id="left-hinge-bottom"
            class="fil3 str2"
            x="2012.77"
            y="5982.87"
            width="478.72"
            height="249.55"
            rx="117.57"
            ry="72.64"/>
    </g>

    <g id="right-hinges-group">
      <rect id="right-hinge-top"
            class="fil3 str2"
            x="18025.94"
            y="1560.41"
            width="478.72"
            height="249.55"
            rx="117.57"
            ry="72.64"/>
      <rect id="right-hinge-bottom"
            class="fil3 str2"
            x="18025.94"
            y="5982.87"
            width="478.72"
            height="249.55"
            rx="117.57"
            ry="72.64"/>
    </g>

    <g id="left-wing-group" data-pivot-x="2252.13" data-pivot-y="3896.42">
      <path id="left-wing"
            class="fil0 str0"
            d="M2291.97 6394.06l7908.31 0 0 -6158.64c-1504.09,11.92 -2611.12,191.81 -4376.13,633.47 -1765.02,441.65 -3532.17,499.72 -3532.17,499.72l0 5025.46zm729.68 -4521.93l6416.05 0c59.47,0 108.13,32.88 108.13,73.05l0 199.92c0,40.18 -48.66,73.04 -108.13,73.04l-6416.05 0c-59.47,0 -108.13,-32.87 -108.13,-73.04l0 -199.92c0,-40.18 48.66,-73.05 108.13,-73.05zm0 2807.1l6416.05 0c59.47,0 108.13,32.88 108.13,73.04l0 199.93c0,40.18 -48.66,73.04 -108.13,73.04l-6416.05 0c-59.47,0 -108.13,-32.87 -108.13,-73.04l0 -199.93c0,-40.17 48.66,-73.04 108.13,-73.04zm0 -935.7l6416.05 0c59.47,0 108.13,32.87 108.13,73.04l0 199.92c0,40.18 -48.66,73.05 -108.13,73.05l-6416.05 0c-59.47,0 -108.13,-32.88 -108.13,-73.05l0 -199.92c0,-40.18 48.66,-73.04 108.13,-73.04zm0 -935.71l6416.05 0c59.47,0 108.13,32.88 108.13,73.05l0 199.92c0,40.18 -48.66,73.04 -108.13,73.04l-6416.05 0c-59.47,0 -108.13,-32.87 -108.13,-73.04l0 -199.92c0,-40.18 48.66,-73.05 108.13,-73.05zm0 2807.11l6416.05 0c59.47,0 108.13,32.87 108.13,73.04l0 199.92c0,40.18 -48.66,73.05 -108.13,73.05l-6416.05 0c-59.47,0 -108.13,-32.88 -108.13,-73.05l0 -199.92c0,-40.18 48.66,-73.04 108.13,-73.04z"/>
    </g>

    <g id="right-wing-group" data-pivot-x="18265.30" data-pivot-y="3896.42">
      <path id="right-wing"
            class="fil0 str0"
            d="M18225.46 6394.06l-7908.31 0 0 -6158.64c1504.09,11.92 2611.12,191.81 4376.13,633.47 1765.02,441.65 3532.17,499.72 3532.17,499.72l0 5025.46zm-729.68 -4521.93l-6416.05 0c-59.47,0 -108.13,32.88 -108.13,73.05l0 199.92c0,40.18 48.66,73.04 108.13,73.04l6416.05 0c59.47,0 108.13,-32.87 108.13,-73.04l0 -199.92c0,-40.18 -48.66,-73.05 -108.13,-73.05zm0 2807.1l-6416.05 0c-59.47,0 -108.13,32.88 -108.13,73.04l0 199.93c0,40.18 48.66,73.04 108.13,73.04l6416.05 0c59.47,0 108.13,-32.87 108.13,-73.04l0 -199.93c0,-40.17 -48.66,-73.04 -108.13,-73.04zm0 -935.7l-6416.05 0c-59.47,0 -108.13,32.87 -108.13,73.04l0 199.92c0,40.18 48.66,73.05 108.13,73.05l6416.05 0c59.47,0 108.13,-32.88 108.13,-73.05l0 -199.92c0,-40.18 -48.66,-73.04 -108.13,-73.04zm0 -935.71l-6416.05 0c-59.47,0 -108.13,32.88 -108.13,73.05l0 199.92c0,40.18 48.66,73.04 108.13,73.04l6416.05 0c59.47,0 108.13,-32.87 108.13,-73.04l0 -199.92c0,-40.18 -48.66,-73.05 -108.13,-73.05zm0 2807.11l-6416.05 0c-59.47,0 -108.13,32.87 -108.13,73.04l0 199.92c0,40.18 48.66,73.05 108.13,73.05l6416.05 0c59.47,0 108.13,-32.88 108.13,-73.05l0 -199.92c0,-40.18 -48.66,-73.04 -108.13,-73.04z"/>
    </g>
  </g>
</svg>
`, Ae = {
  classic: "Classic capped",
  square: "Square concrete",
  slim: "Slim steel",
  masonry: "Brick / masonry"
}, Ce = {
  classic: "Classic curved",
  horizontal: "Horizontal slats",
  vertical: "Vertical bars",
  solid: "Solid panel",
  mesh: "Wire mesh"
}, N = "var(--cb19-gate-frame, #2B2A29)", L = "var(--cb19-gate-wing, #9D9E9E)", Pt = "var(--cb19-gate-post, #C5C6C6)", Ot = "var(--cb19-gate-cap, #B2B3B3)";
function Ee(e, t) {
  const i = t ? 18473.32 : 421, o = t ? i : i + 820;
  if (e === "slim")
    return `<rect x="${o}" y="260" width="803" height="6437" rx="60" fill="${Pt}" stroke="${N}" stroke-width="100"/><rect x="${o - 65}" y="150" width="933" height="300" fill="${Ot}" stroke="${N}" stroke-width="90"/>`;
  if (e === "square" || e === "masonry") {
    let s = "";
    if (e === "masonry")
      for (let n = 1; n < 9; n++) {
        const r = 470 + n * 690;
        s += `<path d="M${i} ${r}h1623 M${i + (n % 2 ? 540 : 1080)} ${r - 690}v690" stroke="${N}" stroke-opacity=".48" stroke-width="65" fill="none"/>`;
      }
    return `<rect x="${i}" y="470" width="1623" height="6227" fill="${Pt}" stroke="${N}" stroke-width="110"/>${s}<rect x="${i - 260}" y="180" width="2143" height="450" rx="35" fill="${Ot}" stroke="${N}" stroke-width="100"/>`;
  }
  return "";
}
function ke(e, t) {
  const i = t ? 10317 : 2292, o = 800, s = 7908, n = 5594, r = (a, d, g, u, f) => `<rect x="${a}" y="${d}" width="${g}" height="${u}" fill="${f}"/>`;
  let l = "";
  if (e === "solid")
    l = r(i + 180, o + 180, s - 360, n - 360, L);
  else if (e === "horizontal")
    for (let a = 0; a < 8; a++) l += r(i + 185, o + 180 + a * 665, s - 370, 490, L);
  else if (e === "vertical")
    for (let a = 0; a < 12; a++) l += r(i + 220 + a * 640, o + 185, 290, n - 370, L);
  else if (e === "mesh") {
    for (let a = 1; a < 16; a++) l += r(i + a * s / 16 - 34, o + 150, 68, n - 300, L);
    for (let a = 1; a < 11; a++) l += r(i + 150, o + a * n / 11 - 34, s - 300, 68, L);
  }
  return `${l}<rect x="${i + 95}" y="${o + 95}" width="${s - 190}" height="${n - 190}" fill="none" stroke="${N}" stroke-width="190"/>`;
}
function Pe(e) {
  let t = Se.replace(".fil0 { fill:#9D9E9E; }", ".fil0 { fill:var(--cb19-gate-wing, #9D9E9E); }").replace(".fil1 { fill:#C5C6C6; }", ".fil1 { fill:var(--cb19-gate-post, #C5C6C6); }").replace(".fil2 { fill:#B2B3B3; }", ".fil2 { fill:var(--cb19-gate-cap, #B2B3B3); }").replace(".fil3 { fill:#2B2A29; }", ".fil3 { fill:var(--cb19-gate-hinge, #2B2A29); }").replace(/stroke:#2B2A29;/g, "stroke:var(--cb19-gate-frame, #2B2A29);");
  for (const i of ["left", "right"])
    ["square", "slim", "masonry"].includes(e.post_style) && (t = t.replace(
      new RegExp(`(<g id="${i}-post-group">)[\\s\\S]*?(</g>)`),
      (o, s, n) => s + Ee(e.post_style, i === "right") + n
    )), ["horizontal", "vertical", "solid", "mesh"].includes(e.wing_style) && (t = t.replace(
      new RegExp(`(<g id="${i}-wing-group"[^>]*>)[\\s\\S]*?(</g>)`),
      (o, s, n) => s + ke(e.wing_style, i === "right") + n
    ));
  return t;
}
const Y = (...e) => e.map((t) => ({
  label: typeof t == "boolean" ? t ? "Always" : "Never" : t.charAt(0).toUpperCase() + t.slice(1).replace(/_/g, " "),
  value: t
})), v = (e, t, i, o, s) => ({ path: e, label: t, kind: i, options: o, help: s, default: ct({ ui: h }, e) }), $ = (e, t) => v(e, t, "boolean"), _t = (e, t, i) => v(e, t, "text", void 0, i), Ht = ["open", "stop", "close", "pedestrian"], It = (e) => e[0].toUpperCase() + e.slice(1), Oe = [
  v("ui.view_mode", "View mode", "select", Y("graphic", "text", "hybrid")),
  $("ui.header.enabled", "Show header"),
  _t("ui.header.title", "Header title"),
  $("ui.header.show_state", "Show gate state in header"),
  $("ui.header.show_position", "Show position in header")
], Me = [
  v("ui.graphic.post_style", "Post style", "select", Object.entries(Ae).map(([e, t]) => ({ value: e, label: t }))),
  v("ui.graphic.wing_style", "Gate wing style", "select", Object.entries(Ce).map(([e, t]) => ({ value: e, label: t }))),
  ...[["post_color", "Post color"], ["cap_color", "Post cap color"], ["wing_color", "Wing color"], ["frame_color", "Frame / outline color"], ["hinge_color", "Hinge color"]].map(([e, t]) => v("ui.graphic." + e, t, "color"))
], Be = [
  $("ui.controls.enabled", "Show control buttons"),
  $("ui.controls.show_open", "Show Open"),
  $("ui.controls.show_stop", "Show Stop"),
  $("ui.controls.show_close", "Show Close"),
  v("ui.controls.show_pedestrian", "Pedestrian button", "select", Y("auto", !0, !1)),
  $("ui.controls.available_action_tint", "Highlight available actions"),
  v("ui.effects.active_action", "Active action effect", "select", Y("none", "pulse", "blink", "glow"))
], Re = [
  $("ui.settings_button.enabled", "Show settings button"),
  v("ui.header.settings_button_position", "Settings button position", "select", Y("header", "graphic", "none")),
  { path: "settings_action", label: "Settings action", kind: "select", default: "device_page", options: [{ label: "Device page", value: "device_page" }, { label: "More info", value: "more_info" }, { label: "Disabled", value: !1 }] },
  _t("settings_path", "Custom device page / navigation path", "Optional. Takes precedence over automatic device-page navigation."),
  { path: "settings_entity", label: "More-info entity", kind: "entity" },
  { path: "settings_device_entity", label: "Device lookup entity", kind: "entity", help: "Optional entity used to find the device page." }
], Te = Ht.map((e) => v("ui.icons." + e, It(e) + " icon", "icon")), Ue = Ht.map((e) => ({
  action: e,
  label: It(e),
  fields: ["button_default", "button_active", "button_available", "icon_default", "icon_active", "icon_available"].map((t) => v("ui.colors." + t + "." + e, t.replace(/_/g, " ").replace(/^./, (i) => i.toUpperCase()), "color"))
})), Ne = Object.keys(h.padding).map((e) => _t("ui.padding." + e, e.replace(/_/g, " ").replace(/^./, (t) => t.toUpperCase()), "CSS length(s), e.g. 8px or 8px 10px 8px.")), De = Object.keys(h.icon_tune).map((e) => v("ui.icon_tune." + e, e.replace(/_/g, " ").toUpperCase() + " (px)", "number")), Mt = [
  { path: "motor1_side", label: "Motor 1 side", kind: "select", default: "left", options: Y("left", "right") },
  { path: "show_debug", label: "Show debug information", kind: "boolean", default: !1 }
], K = {
  gate_position: ["gatePosition", "sensor", "gate_position"],
  motor1_position: ["motor1Position", "sensor", "motor1_position", "motor_1_position"],
  motor2_position: ["motor2Position", "sensor", "motor2_position", "motor_2_position"],
  gate_state: ["gateState", "sensor", "gate_state"],
  last_ack: ["lastAck", "sensor", "last_ack"],
  moving: ["moving", "binary_sensor", "moving"],
  fully_opened: ["fullyOpened", "binary_sensor", "fully_opened"],
  fully_closed: ["fullyClosed", "binary_sensor", "fully_closed"],
  ped_opened: ["pedOpened", "binary_sensor", "ped_opened", "pedestrian_opened"],
  manual_stop: ["manualStop", "binary_sensor", "manual_stop"],
  photocell: ["photocell", "binary_sensor", "photocell", "photocell_active"],
  obstruction: ["obstruction", "binary_sensor", "obstruction", "obstruction_active"],
  pedestrian_mode: ["pedestrianMode", "select", "fc_pedestrian_mode", "fc"],
  open_button: ["openButton", "button", "open"],
  close_button: ["closeButton", "button", "close"],
  stop_button: ["stopButton", "button", "stop"],
  pedestrian_button: ["pedestrianButton", "button", "pedestrian_open"]
}, w = Object.keys(K);
function dt(e) {
  const t = {};
  for (const i of w) {
    const [o, s, n] = K[i];
    t[o] = e.entities?.[i] ?? (e.device_id || !e.controller ? "" : `${s}.${e.controller}_${n}`);
  }
  return t;
}
function T(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
function ot(e) {
  return Object.entries(e?.entities ?? {}).map(([t, i]) => ({
    ...i,
    entity_id: i.entity_id ?? t
  }));
}
function Wt(e) {
  return Object.entries(e?.devices ?? {}).map(([t, i]) => ({
    ...i,
    id: i.id ?? t
  }));
}
function H(e, t) {
  return e === t || e.endsWith("_" + t);
}
function ze(e, t, i) {
  const [, o, ...s] = K[t];
  if (!e.entity_id.startsWith(o + ".") || e.disabled_by) return 0;
  let n = 0;
  for (const r of s) {
    const l = T(e.entity_id.split(".")[1] ?? "").replace(/_\d+$/, ""), a = T(e.original_name ?? ""), d = T(e.name ?? ""), g = T(i?.states?.[e.entity_id]?.attributes?.friendly_name ?? "");
    a === r && (n = Math.max(n, 100)), H(l, r) && (n = Math.max(n, 80)), H(a, r) && (n = Math.max(n, 70)), (H(d, r) || H(g, r)) && (n = Math.max(n, 60)), H(T(e.unique_id ?? ""), r) && (n = Math.max(n, 50));
  }
  return t === "open_button" && [
    e.entity_id,
    e.original_name,
    e.name,
    e.unique_id,
    i?.states?.[e.entity_id]?.attributes?.friendly_name
  ].some((r) => T(r ?? "").includes("pedestrian_open")) ? 0 : n;
}
function Ft(e, t = ot(e), i = Wt(e)) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.device_id || n.disabled_by || n.platform && n.platform !== "esphome") continue;
    const r = o.get(n.device_id) ?? [];
    r.push(n), o.set(n.device_id, r);
  }
  const s = [];
  for (const [n, r] of o) {
    const l = i.find((f) => f.id === n);
    if (!r.some((f) => f.platform === "esphome") && !l?.identifiers?.some(([f]) => f === "esphome")) continue;
    const a = {};
    for (const f of w) {
      const _ = r.map((b) => ({ e: b, score: ze(b, f, e) })).filter((b) => b.score > 0).sort((b, nt) => nt.score - b.score);
      _.length && (_.length === 1 || _[0].score > _[1].score) && (a[f] = _[0].e.entity_id);
    }
    for (const f of w)
      if (a[f] && w.some((_) => _ !== f && a[_] === a[f])) {
        const _ = a[f];
        for (const b of w) a[b] === _ && delete a[b];
      }
    const d = Object.keys(a).length;
    if (!(a.gate_state && (a.motor1_position || a.motor2_position || a.pedestrian_mode || a.gate_position && a.open_button && a.close_button && a.stop_button && a.pedestrian_button)) || d < 5) continue;
    const u = a.gate_state.split(".")[1].replace(/_gate_state(?:_\d+)?$/, "") || "cb19_gate";
    s.push({ id: n, name: l?.name_by_user || l?.name || u, controller: u, entities: a, matched: d });
  }
  return s.sort((n, r) => n.name.localeCompare(r.name) || n.id.localeCompare(r.id));
}
function je(e, t) {
  const i = Object.fromEntries(Object.entries(e.entities ?? {}).filter(([o]) => !w.includes(o)));
  return {
    ...e,
    device_id: t.id,
    controller: t.controller,
    entities: { ...i, ...t.entities }
  };
}
function Le(e) {
  const t = Ft(e);
  return t.length === 1 ? {
    device_id: t[0].id,
    controller: t[0].controller,
    entities: { ...t[0].entities }
  } : { controller: "" };
}
function Gt(e, t, i) {
  const o = e?.entities?.[t];
  return o?.device_id !== void 0 ? o.device_id === i && !o.disabled_by : ot(e).some((s) => s.entity_id === t && s.device_id === i && !s.disabled_by);
}
function He(e, t, i, o = !1) {
  if (o || !i.startsWith("button.")) return !1;
  const s = e?.states?.[i];
  return !s || s.state === "unavailable" ? !1 : !t.device_id || Gt(e, i, t.device_id);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vt = { ATTRIBUTE: 1, CHILD: 2 }, qt = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Yt = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, o) {
    this._$Ct = t, this._$AM = i, this._$Ci = o;
  }
  _$AS(t, i) {
    return this.update(t, i);
  }
  update(t, i) {
    return this.render(...i);
  }
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class pt extends Yt {
  constructor(t) {
    if (super(t), this.it = p, t.type !== Vt.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === p || t == null) return this._t = void 0, this.it = t;
    if (t === C) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const i = [t];
    return i.raw = i, this._t = { _$litType$: this.constructor.resultType, strings: i, values: [] };
  }
}
pt.directiveName = "unsafeHTML", pt.resultType = 1;
const Ie = qt(pt);
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Kt = "important", We = " !" + Kt, Xt = qt(class extends Yt {
  constructor(e) {
    if (super(e), e.type !== Vt.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(e) {
    return Object.keys(e).reduce((t, i) => {
      const o = e[i];
      return o == null ? t : t + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${o};`;
    }, "");
  }
  update(e, [t]) {
    const { style: i } = e.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const o of this.ft) t[o] == null && (this.ft.delete(o), o.includes("-") ? i.removeProperty(o) : i[o] = null);
    for (const o in t) {
      const s = t[o];
      if (s != null) {
        this.ft.add(o);
        const n = typeof s == "string" && s.endsWith(We);
        o.includes("-") || n ? i.setProperty(o, n ? s.slice(0, -11) : s, n ? Kt : "") : i[o] = s;
      }
    }
    return C;
  }
});
function st(e, t, i) {
  return Math.min(i, Math.max(t, e));
}
function Zt(e) {
  return Number(e.toFixed(5)).toString();
}
function Bt(e, t) {
  return e !== null ? st(e / 100, 0, 1) : t;
}
function Fe(e) {
  return e.trim().toLowerCase() === "pedopening";
}
function Ge(e) {
  const t = st(e, 0, 1), o = Math.max(0.035, Math.cos(t * Math.PI / 2));
  return [
    "transform-box: fill-box",
    "transform-origin: left center",
    `transform: scaleX(${Zt(o)})`
  ].join("; ");
}
function Ve(e) {
  const t = st(e, 0, 1), o = Math.max(0.035, Math.cos(t * Math.PI / 2));
  return [
    "transform-box: fill-box",
    "transform-origin: right center",
    `transform: scaleX(${Zt(o)})`
  ].join("; ");
}
function qe(e, t) {
  const i = e.position !== null ? st(e.position / 100, 0, 1) : e.fullyOpened ? 1 : e.fullyClosed ? 0 : e.pedOpened ? 0.45 : 0, o = Bt(
    e.motor1Position,
    i
  ), s = Bt(
    e.motor2Position,
    i
  ), n = e.moving && Fe(e.rawState), r = e.pedOpened, l = e.pedestrianEnabled && (n || r);
  let a, d;
  return l ? t === "left" ? (a = o, d = 0) : (a = 0, d = o) : t === "left" ? (a = o, d = s) : (a = s, d = o), { leftRatio: a, rightRatio: d };
}
function Jt(e, t, i = h.graphic) {
  const { leftRatio: o, rightRatio: s } = qe(e, t), n = Ge(o), r = Ve(s), l = Pe(i).replace(
    '<g id="left-wing-group" data-pivot-x="2252.13" data-pivot-y="3896.42">',
    `<g id="left-wing-group" data-pivot-x="2252.13" data-pivot-y="3896.42" style="${n}">`
  ).replace(
    '<g id="right-wing-group" data-pivot-x="18265.30" data-pivot-y="3896.42">',
    `<g id="right-wing-group" data-pivot-x="18265.30" data-pivot-y="3896.42" style="${r}">`
  );
  return c`
    <div class="gate-svg-wrap" style=${Xt({
    "--cb19-gate-post": i.post_color,
    "--cb19-gate-cap": i.cap_color,
    "--cb19-gate-wing": i.wing_color,
    "--cb19-gate-frame": i.frame_color,
    "--cb19-gate-hinge": i.hinge_color
  })}>
      ${Ie(l)}
    </div>
  `;
}
var Ye = Object.defineProperty, Ke = Object.getOwnPropertyDescriptor, k = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? Ke(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && Ye(t, i, s), s;
};
const Xe = {
  position: 0,
  motor1Position: 0,
  motor2Position: 0,
  rawState: "Closed",
  label: "Closed",
  moving: !1,
  fullyOpened: !1,
  fullyClosed: !0,
  pedOpened: !1,
  manualStop: !1,
  photocell: !1,
  obstruction: !1,
  pedestrianEnabled: !0,
  lastAck: ""
};
let y = class extends D {
  constructor() {
    super(...arguments), this.config = { type: "custom:cb19-esphome-card", controller: "" }, this.registryError = !1, this.nativeReady = !1, this.previewPosition = "closed", this.fetchGeneration = 0, this.nativeAttempted = !1;
  }
  setConfig(e) {
    this.config = e;
  }
  updated() {
    this.hass && this.connection !== (this.hass.connection ?? this.hass.callWS ?? !0) && (this.connection = this.hass.connection ?? this.hass.callWS ?? !0, this.loadRegistry()), !this.nativeAttempted && this.hass && (this.nativeAttempted = !0, this.loadNative());
  }
  async loadNative() {
    try {
      customElements.get("ha-selector") || await (await window.loadCardHelpers?.())?.createCardElement({ type: "entities", entities: [] })?.constructor?.getConfigElement?.();
    } catch {
    }
    customElements.get("ha-selector") ? this.nativeReady = !0 : customElements.whenDefined("ha-selector").then(() => {
      this.isConnected && (this.nativeReady = !0);
    });
  }
  async loadRegistry() {
    const e = ++this.fetchGeneration;
    this.registryError = !1;
    try {
      if (!this.hass?.callWS) return;
      const [t, i] = await Promise.all([
        this.hass.callWS({ type: "config/entity_registry/list" }),
        this.hass.callWS({ type: "config/device_registry/list" })
      ]);
      if (e !== this.fetchGeneration) return;
      Array.isArray(t) && (this.fullEntities = t), Array.isArray(i) && (this.fullDevices = i);
    } catch {
      e === this.fetchGeneration && (this.registryError = !0);
    }
  }
  get entries() {
    const e = ot(this.hass);
    if (!this.fullEntities) return e;
    if (!e.length) return this.fullEntities;
    const t = new Map(this.fullEntities.map((i) => [i.entity_id, i]));
    return e.map((i) => ({
      ...t.get(i.entity_id),
      ...i,
      original_name: i.original_name ?? t.get(i.entity_id)?.original_name,
      platform: i.platform ?? t.get(i.entity_id)?.platform
    }));
  }
  get candidates() {
    return Ft(this.hass, this.entries, this.fullDevices ?? Wt(this.hass));
  }
  emit(e) {
    this.config = e, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: e }, bubbles: !0, composed: !0 }));
  }
  change(e, t) {
    ct(this.config, e) !== t && this.emit(kt(this.config, e, t));
  }
  selectDevice(e) {
    if (e === (this.config.device_id ?? "")) return;
    if (!e) {
      this.emit(kt(this.config, "device_id", void 0));
      return;
    }
    const t = this.candidates.find((i) => i.id === e);
    t && this.emit(je(this.config, t));
  }
  fillMissing(e) {
    const t = { ...this.config.entities };
    for (const i of w) !t[i] && e.entities[i] && (t[i] = e.entities[i]);
    this.emit({ ...this.config, entities: t });
  }
  renderField(e) {
    const t = ct(this.config, e.path), i = t ?? e.default ?? "", o = "field-" + e.path.replace(/\./g, "-"), s = () => this.change(e.path, void 0);
    let n;
    if (e.kind === "select") {
      const r = e.options?.findIndex((l) => l.value === i) ?? -1;
      n = c`<select id=${o} .value=${String(r)} @change=${(l) => {
        const a = e.options?.[Number(l.target.value)];
        a && this.change(e.path, a.value);
      }}>
        ${r < 0 ? c`<option value="-1">${String(i)} (custom)</option>` : p}
        ${e.options?.map((l, a) => c`<option value=${String(a)} ?selected=${a === r}>${l.label}</option>`)}
      </select>`;
    } else if (e.kind === "entity")
      n = this.renderEntityInput(o, String(i), e.domain, (r) => this.change(e.path, r || void 0));
    else if (e.kind === "color") {
      const r = typeof i == "string" && CSS.supports("color", i), l = /^#[0-9a-f]{6}$/i.test(String(i)) ? String(i) : "#888888";
      n = c`<div class="color-row">
        <span class="swatch" style=${Xt({ backgroundColor: r ? String(i) : "transparent" })}></span>
        <input type="color" aria-label=${e.label + " color picker"} .value=${l} @input=${(a) => this.change(e.path, a.target.value)}>
        <input id=${o} type="text" .value=${String(i)} @change=${(a) => {
        const d = a.target.value.trim();
        !d || CSS.supports("color", d) ? this.change(e.path, d || void 0) : (a.target.setCustomValidity("Invalid CSS color"), a.target.reportValidity());
      }} @input=${(a) => a.target.setCustomValidity("")}>
      </div>`;
    } else if (this.nativeReady && ["boolean", "icon", "number", "text"].includes(e.kind)) {
      const r = e.kind === "number" ? { number: { mode: "box", step: 1 } } : e.kind === "icon" ? { icon: {} } : e.kind === "boolean" ? { boolean: {} } : { text: {} };
      n = c`<ha-selector id=${o} .hass=${this.hass} .selector=${r} .value=${i}
        .label=${e.label} @value-changed=${(l) => {
        l.stopPropagation();
        const a = l.detail.value;
        e.kind === "number" && (a === "" || a === void 0 || !Number.isFinite(Number(a))) || this.change(e.path, e.kind === "number" ? Number(a) : a);
      }}></ha-selector>`;
    } else e.kind === "boolean" ? n = c`<input id=${o} type="checkbox" .checked=${!!i} @change=${(r) => this.change(e.path, r.target.checked)}>` : n = c`<input id=${o} type=${e.kind === "number" ? "number" : "text"} .value=${String(i)} @change=${(r) => {
      const l = r.target.value;
      e.kind === "number" && (l === "" || !Number.isFinite(Number(l))) || this.change(e.path, e.kind === "number" ? Number(l) : l);
    }}>`;
    return c`<div class=${"field" + (e.kind === "boolean" && !this.nativeReady ? " boolean-fallback" : "")}><div class="field-head"><label for=${o}>${e.label}</label>
      ${t !== void 0 ? c`<button class="reset" title="Reset to default" @click=${s}>Reset</button>` : p}
      </div>${n}${e.help ? c`<small>${e.help}</small>` : p}</div>`;
  }
  renderEntityInput(e, t, i, o, s) {
    const n = s ? this.entries.filter((l) => l.device_id === s && !l.disabled_by && (!i || l.entity_id.startsWith(i + "."))).map((l) => l.entity_id) : [.../* @__PURE__ */ new Set([...Object.keys(this.hass?.states ?? {}), ...this.entries.map((l) => l.entity_id)])].filter((l) => !i || l.startsWith(i + ".")), r = (l) => {
      (!l || (!i || l.startsWith(i + ".")) && (!s || n.includes(l))) && o(l);
    };
    if (this.nativeReady && (!s || n.length)) {
      const l = { ...i ? { domain: i } : {}, ...s ? { include_entities: n } : {} };
      return c`<ha-selector id=${e} .hass=${this.hass} .selector=${{ entity: l }} .value=${t || void 0}
        @value-changed=${(a) => {
        a.stopPropagation(), r(a.detail.value ?? "");
      }}></ha-selector>`;
    }
    return c`<input id=${e} type="text" list=${e + "-list"} .value=${t} @change=${(l) => {
      const a = l.target, d = a.value.trim();
      if (d && s && !n.includes(d)) {
        a.setCustomValidity("Choose an entity from this device"), a.reportValidity();
        return;
      }
      a.setCustomValidity(""), r(d);
    }} @input=${(l) => l.target.setCustomValidity("")}>
    <datalist id=${e + "-list"}>${n.sort().map((l) => c`<option value=${l}></option>`)}</datalist>`;
  }
  renderMapping() {
    const e = dt(this.config);
    return c`<details><summary>Entity mapping (17)</summary><div class="content">
      <p class="section-note">Override individual roles. In device mode only entities belonging to the selected device are accepted.</p>
      ${w.map((t) => {
      const [i, o] = K[t], s = e[i], n = !!s && (!!this.hass?.states?.[s] || this.entries.some((r) => r.entity_id === s && !r.disabled_by));
      return c`<div class="field"><div class="field-head"><label for=${"map-" + t}>${t.replace(/_/g, " ")}</label>
          <small class=${n ? "success" : "warning"}>${n ? "Mapped" : "Missing"}</small></div>
          ${this.renderEntityInput("map-" + t, s, o, (r) => this.change("entities." + t, r || (this.config.device_id ? "" : void 0)), this.config.device_id)}
          ${this.config.entities?.[t] !== void 0 ? c`<button class="reset" @click=${() => this.change("entities." + t, void 0)}>Clear override</button>` : p}
        </div>`;
    })}
    </div></details>`;
  }
  section(e, t, i = !1) {
    return c`<details ?open=${i}><summary>${e}</summary><div class="content">${t.map((o) => this.renderField(o))}</div></details>`;
  }
  render() {
    const e = this.candidates, t = e.find((r) => r.id === this.config.device_id), i = dt(this.config), o = w.filter((r) => {
      const l = i[K[r][0]];
      return !!l && (this.config.device_id ? this.entries.some((a) => a.entity_id === l && a.device_id === this.config.device_id && !a.disabled_by) : !!this.hass?.states?.[l] || this.entries.some((a) => a.entity_id === l && !a.disabled_by));
    }).length, s = this.previewPosition, n = {
      ...Xe,
      position: s === "open" ? 100 : s === "pedestrian" ? 50 : 0,
      motor1Position: s === "closed" ? 0 : 100,
      motor2Position: s === "open" ? 100 : 0,
      fullyClosed: s === "closed",
      fullyOpened: s === "open",
      pedOpened: s === "pedestrian"
    };
    return c`
      <details open><summary>Device &amp; entities</summary><div class="content">
        <div class="field"><label for="cb19-device">CB19 controller</label>
        <select id="cb19-device" .value=${this.config.device_id ?? ""} @change=${(r) => this.selectDevice(r.target.value)}>
          <option value="" ?selected=${!this.config.device_id}>Manual / controller prefix</option>
          ${this.config.device_id && !t ? c`<option value=${this.config.device_id} selected>Previously selected device</option>` : p}
          ${e.map((r) => c`<option value=${r.id} ?selected=${this.config.device_id === r.id}>${r.name} (${r.matched}/17)</option>`)}
        </select></div>
        ${e.length ? p : c`<small>No compatible device automatically identified. Use a controller prefix or map entities manually.</small>`}
        ${this.registryError ? c`<small>Full registry is unavailable; using frontend registry data.</small>` : p}
        ${this.config.device_id ? p : this.renderField({ path: "controller", label: "Controller entity prefix", kind: "text", default: "", help: "e.g. cb19_gate" })}
        <div class="status"><span class=${o === 17 ? "success" : "warning"}>${o} / 17 entities mapped</span>
          ${o < 17 ? c`<small> · Review missing roles below.</small>` : p}
        </div>
        ${t ? c`<button @click=${() => this.fillMissing(t)}>Detect missing entities</button>` : p}
        <button @click=${() => this.loadRegistry()}>Refresh device list</button>
        <small>Changing devices replaces the entity mapping, not your appearance settings.</small>
        ${this.renderField(Mt[0])}
        <small>As drawn: Motor 1 is the ${this.config.motor1_side === "right" ? "right" : "left"} wing.</small>
        ${this.renderMapping()}
      </div></details>
      ${this.section("Appearance & header", Oe, !0)}
      <details><summary>Gate graphics</summary><div class="content">
        <div class="graphic-preview">${Jt(n, this.config.motor1_side ?? "left", lt(this.config).graphic)}</div>
        <div class="field"><label for="graphic-position">Graphic preview (no gate movement)</label>
          <select id="graphic-position" .value=${s} @change=${(r) => this.previewPosition = r.target.value}>
            <option value="closed">Closed</option><option value="open">Open</option><option value="pedestrian">Pedestrian open</option>
          </select></div>
        ${Me.map((r) => this.renderField(r))}
      </div></details>
      ${this.section("Control buttons & effects", Be)}
      ${this.section("Settings button", Re)}
      ${this.section("Icons", Te)}
      <details><summary>Button &amp; icon colors</summary><div class="content">
        <small>Use a color picker or enter CSS colors, including theme variables and color-mix().</small>
        ${Ue.map((r) => this.section(r.label, r.fields))}
      </div></details>
      ${this.section("Spacing", Ne)}
      ${this.section("Icon alignment", De)}
      ${this.section("Advanced", [Mt[1]])}
    `;
  }
};
y.styles = [xe];
k([
  it({ attribute: !1 })
], y.prototype, "hass", 2);
k([
  E()
], y.prototype, "config", 2);
k([
  E()
], y.prototype, "fullEntities", 2);
k([
  E()
], y.prototype, "fullDevices", 2);
k([
  E()
], y.prototype, "registryError", 2);
k([
  E()
], y.prototype, "nativeReady", 2);
k([
  E()
], y.prototype, "previewPosition", 2);
y = k([
  Lt("cb19-esphome-card-editor")
], y);
const Ze = Ut`
  :host {
    display: block;
    box-sizing: border-box;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  ha-card {
    display: block;
    overflow: hidden;
    border-radius: 16px;
  }

  .wrapper {
    position: relative;
    display: grid;
    gap: var(--cb19-content-gap, 6px);
    padding: var(--cb19-card-padding, 8px 10px 8px);
    width: 100%;
    isolation: isolate;
  }

  .header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: var(--cb19-header-bottom, 4px);
  }

  .header-main {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .header-title {
    font-size: 0.92rem;
    font-weight: 600;
    line-height: 1.2;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 16px;
    font-size: 0.76rem;
    line-height: 1;
    color: var(--secondary-text-color);
    flex-wrap: wrap;
  }

  .visual-box {
    position: relative;
    width: 100%;
    min-height: 88px;
    padding: var(--cb19-visual-padding, 10px 14px 6px);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .gate-svg-wrap {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .gate-svg {
    display: block;
    width: 100%;
    max-width: none;
    height: auto;
    max-height: 96px;
  }

  .overlay-badges {
    position: absolute;
    inset: 0;
    pointer-events: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .overlay-badges-inner {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: center;
    max-width: 80%;
  }

  .flag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: 999px;
    font-size: 0.72rem;
    line-height: 1;
    font-weight: 600;
    white-space: nowrap;
    backdrop-filter: blur(4px);
  }

  .flag.warn {
    background: color-mix(
      in srgb,
      var(--warning-color, #ff9800) 22%,
      var(--card-background-color)
    );
    color: var(--warning-color, #ff9800);
  }

  .flag.error {
    background: color-mix(
      in srgb,
      var(--error-color) 22%,
      var(--card-background-color)
    );
    color: var(--error-color);
  }

  .settings-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 5;
    appearance: none;
    border: none;
    background: none;
    color: var(--secondary-text-color);
    width: 24px;
    height: 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: color 0.12s ease, transform 0.12s ease;
  }

  .header-row .settings-btn { position: static; flex-shrink: 0; }
  .settings-btn:disabled { cursor: default; opacity: .7; }
  .icon-btn:disabled { cursor: not-allowed; opacity: .55; animation: none !important; }
  .connection-warning { color: var(--secondary-text-color); font-size: .75rem; text-align:center; }

  .settings-btn:hover {
    color: var(--primary-text-color);
    transform: scale(1.08);
  }

  .settings-btn ha-icon {
    width: 20px;
    height: 20px;
    display: block;
  }

  .meta-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 18px;
    font-size: 0.82rem;
    line-height: 1;
  }

  .meta-state {
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
  }

  .meta-separator {
    color: var(--secondary-text-color);
  }

  .meta-position {
    color: var(--secondary-text-color);
    white-space: nowrap;
  }

  .text-panel {
    position: relative;
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .text-panel:has(.settings-btn) { padding-right: 36px; }

  .text-panel-main {
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.2;
    color: var(--primary-text-color);
  }

  .text-panel-sub {
    font-size: 0.82rem;
    color: var(--secondary-text-color);
    line-height: 1.35;
  }

  .controls-wrap {
    margin-top: var(--cb19-controls-top, 2px);
  }

  .controls {
    display: grid;
    gap: 8px;
  }

.icon-btn {
  position: relative;
  appearance: none;
  border: none;
  border-radius: 10px;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: var(--cb19-button-default-bg, var(--secondary-background-color));
  color: var(--cb19-icon-default-color, var(--primary-text-color));
  transition:
    transform 0.08s ease,
    background 0.12s ease,
    filter 0.12s ease,
    color 0.12s ease,
    box-shadow 0.12s ease;
}

  .icon-btn:hover {
    filter: brightness(1.06);
  }

  .icon-btn:active {
    filter: brightness(0.94);
    transform: scale(0.97);
  }

  .icon-btn ha-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 18px;
    height: 18px;
    transform: translate(
      calc(-50% + var(--cb19-icon-x, 0px)),
      calc(-50% + var(--cb19-icon-y, 0px))
    );
  }

  .icon-btn {
    color: var(--cb19-icon-default-color, var(--primary-text-color));
  }

.icon-btn.is-available.tint-enabled {
  background: var(--cb19-button-available-bg, var(--secondary-background-color));
  color: var(--cb19-icon-available-color, var(--cb19-icon-default-color, var(--primary-text-color)));
}

.icon-btn.is-active {
  background: var(--cb19-button-active-bg, var(--secondary-background-color));
  color: var(--cb19-icon-active-color, var(--cb19-icon-default-color, var(--primary-text-color)));
}

.icon-btn.is-active.effect-pulse {
  animation: button-pulse 1.25s ease-in-out infinite;
}

.icon-btn.is-active.effect-blink {
  animation: button-blink 1s steps(2, start) infinite;
}

.icon-btn.is-active.effect-glow {
  box-shadow: 0 0 0 1px
      color-mix(in srgb, var(--cb19-active-color, #3b82f6) 35%, transparent),
    0 0 12px
      color-mix(in srgb, var(--cb19-active-color, #3b82f6) 28%, transparent);
}

.icon-btn.is-available:not(.is-active) {
  animation: none !important;
  box-shadow: none;
}

  @keyframes button-pulse {
    0% {
      filter: brightness(0.95);
    }
    50% {
      filter: brightness(1.18);
    }
    100% {
      filter: brightness(0.95);
    }
  }

  @keyframes button-blink {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.55;
    }
    100% {
      opacity: 1;
    }
  }

  .debug-box {
    background: var(--secondary-background-color);
    border-radius: 12px;
    padding: 10px 12px;
    font-size: 0.78rem;
    line-height: 1.45;
    word-break: break-word;
    margin-top: 2px;
  }
`;
function O(e) {
  return e === "on";
}
function m(e, t) {
  return e?.states?.[t]?.state ?? "";
}
function at(e, t) {
  const i = e?.states?.[t]?.state;
  if (i == null || i === "" || i === "unknown" || i === "unavailable")
    return null;
  const o = Number(i);
  return Number.isFinite(o) ? o : null;
}
function Je(e) {
  switch (e.trim().toLowerCase()) {
    case "opening":
      return "Opening";
    case "closing":
      return "Closing";
    case "pedopening":
      return "Ped Opening";
    default:
      return "Moving";
  }
}
function Qe(e) {
  return e.trim().toLowerCase().includes("enabled");
}
function ti(e, t) {
  const i = m(e, t.gateState), o = m(e, t.lastAck), s = O(m(e, t.moving)), n = O(m(e, t.fullyOpened)), r = O(m(e, t.fullyClosed)), l = O(m(e, t.pedOpened)), a = O(m(e, t.manualStop)), d = O(m(e, t.photocell)), g = O(m(e, t.obstruction)), u = m(e, t.pedestrianMode), f = Qe(u), _ = at(e, t.gatePosition), b = at(e, t.motor1Position), nt = at(e, t.motor2Position);
  let x = "Unknown";
  return g ? x = "Obstructed" : a ? x = "Stopped" : r ? x = "Closed" : n ? x = "Open" : l ? x = "Ped Open" : s ? x = Je(i) : i && (x = i), {
    position: _,
    motor1Position: b,
    motor2Position: nt,
    rawState: i,
    label: x,
    moving: s,
    fullyOpened: n,
    fullyClosed: r,
    pedOpened: l,
    manualStop: a,
    photocell: d,
    obstruction: g,
    pedestrianEnabled: f,
    lastAck: o
  };
}
function ei(e) {
  return e.moving ? {
    open: !1,
    stop: !0,
    close: !1,
    pedestrian: !1
  } : e.fullyClosed ? {
    open: !0,
    stop: !1,
    close: !1,
    pedestrian: e.pedestrianEnabled
  } : e.fullyOpened ? {
    open: !1,
    stop: !1,
    close: !0,
    pedestrian: !1
  } : e.pedOpened ? {
    open: !0,
    stop: !1,
    close: !0,
    pedestrian: !1
  } : {
    open: !0,
    stop: !1,
    close: !0,
    pedestrian: e.pedestrianEnabled
  };
}
var ii = Object.defineProperty, oi = Object.getOwnPropertyDescriptor, Z = (e, t, i, o) => {
  for (var s = o > 1 ? void 0 : o ? oi(t, i) : t, n = e.length - 1, r; n >= 0; n--)
    (r = e[n]) && (s = (o ? r(t, i, s) : r(s)) || s);
  return o && s && ii(t, i, s), s;
};
let R = class extends D {
  constructor() {
    super(...arguments), this.preview = !1, this._ui = lt({});
  }
  static getConfigElement() {
    return document.createElement("cb19-esphome-card-editor");
  }
  static getStubConfig(e) {
    return Le(e);
  }
  setConfig(e) {
    const t = e.motor1_side === "right" ? "right" : "left";
    this._config = {
      show_debug: !1,
      settings_action: "device_page",
      ...e,
      motor1_side: t
    }, this._ui = lt(this._config);
  }
  getCardSize() {
    return 2;
  }
  getGridOptions() {
    return {
      columns: "full",
      min_columns: 3
    };
  }
  get _entities() {
    if (!this._config)
      return null;
    const e = dt(this._config);
    if (this._config.device_id && this.hass?.entities)
      for (const t of Object.keys(e))
        e[t] && !Gt(this.hass, e[t], this._config.device_id) && (e[t] = "");
    return e;
  }
  _wrapperStyle() {
    return [
      `--cb19-card-padding: ${this._ui.padding.card}`,
      `--cb19-visual-padding: ${this._ui.padding.visual}`,
      `--cb19-controls-top: ${this._ui.padding.controls_top}`,
      `--cb19-header-bottom: ${this._ui.padding.header_bottom}`,
      `--cb19-content-gap: ${this._ui.padding.content_gap}`
    ].join("; ");
  }
  _pressButton(e) {
    this._canPress(e) && this.hass.callService("button", "press", {
      entity_id: e
    });
  }
  _canPress(e) {
    return !!this._config && He(this.hass, this._config, e, this.preview);
  }
  _formatPercent(e) {
    return e === null ? "–" : `${e.toFixed(0)}%`;
  }
  _buttonStyle(e) {
    const t = this._ui.icon_tune, i = (t.x ?? 0) + (e === "open" ? t.open_x : e === "stop" ? t.stop_x : e === "close" ? t.close_x : t.pedestrian_x), o = (t.y ?? 0) + (e === "open" ? t.open_y : e === "stop" ? t.stop_y : e === "close" ? t.close_y : t.pedestrian_y);
    return [
      `--cb19-button-default-bg: ${this._ui.colors.button_default[e]}`,
      `--cb19-button-active-bg: ${this._ui.colors.button_active[e]}`,
      `--cb19-button-available-bg: ${this._ui.colors.button_available[e]}`,
      `--cb19-icon-default-color: ${this._ui.colors.icon_default[e]}`,
      `--cb19-icon-active-color: ${this._ui.colors.icon_active[e]}`,
      `--cb19-active-color: ${this._ui.colors.button_active[e]}`,
      `--cb19-icon-available-color: ${this._ui.colors.icon_available[e]}`,
      `--cb19-icon-x: ${i}px`,
      `--cb19-icon-y: ${o}px`
    ].join("; ");
  }
  _buttonClasses(e, t, i) {
    const o = ["icon-btn", e];
    if (i && (o.push("is-available"), this._ui.controls.available_action_tint && o.push("tint-enabled")), t) {
      o.push("is-active");
      const s = this._ui.effects.active_action;
      o.push(`effect-${s}`);
    }
    return o.join(" ");
  }
  _renderSettingsButton(e) {
    const t = this._ui.header.settings_button_position, i = this._ui.settings_button.enabled && this._config?.settings_action !== !1 && t !== "none", o = i && this._ui.header.enabled && t === "header", s = i && !o;
    return {
      header: o ? c`
            <button
              class="settings-btn"
              title="Settings"
              ?disabled=${this.preview}
              @click=${() => this._openSettings(e)}
            >
              <ha-icon icon="mdi:cog"></ha-icon>
            </button>
          ` : p,
      graphic: s ? c`
            <button
              class="settings-btn"
              title="Settings"
              ?disabled=${this.preview}
              @click=${() => this._openSettings(e)}
            >
              <ha-icon icon="mdi:cog"></ha-icon>
            </button>
          ` : p
    };
  }
  _renderHeader(e, t) {
    if (!this._ui.header.enabled)
      return p;
    const i = this._renderSettingsButton(t);
    return c`
      <div class="header-row">
        <div class="header-main">
          <div class="header-title">${this._ui.header.title}</div>
          <div class="header-meta">
            ${this._ui.header.show_state ? c`<span>${e.label}</span>` : p}
            ${this._ui.header.show_state && this._ui.header.show_position ? c`<span>•</span>` : p}
            ${this._ui.header.show_position ? c`<span>${this._formatPercent(e.position)}</span>` : p}
          </div>
        </div>
        ${i.header}
      </div>
    `;
  }
  _renderOverlayFlags(e) {
    const t = [];
    return e.photocell && t.push(c`
        <div class="flag warn">
          <ha-icon icon="mdi:laser"></ha-icon>
          <span>Photocell</span>
        </div>
      `), e.obstruction && t.push(c`
        <div class="flag error">
          <ha-icon icon="mdi:alert-octagon"></ha-icon>
          <span>Obstruction</span>
        </div>
      `), t.length ? c`
      <div class="overlay-badges">
        <div class="overlay-badges-inner">
          ${t}
        </div>
      </div>
    ` : p;
  }
  _renderMeta(e) {
    return c`
      <div class="meta-row">
        <div class="meta-state">${e.label}</div>
        <div class="meta-separator">•</div>
        <div class="meta-position">${this._formatPercent(e.position)}</div>
      </div>
    `;
  }
  _renderTextPanel(e, t = p) {
    return c`
      <div class="text-panel">
        <div class="text-panel-main">${e.label}</div>
        ${t}
        <div class="text-panel-sub">
          Position: ${this._formatPercent(e.position)} · M1:
          ${this._formatPercent(e.motor1Position)} · M2:
          ${this._formatPercent(e.motor2Position)}
        </div>
      </div>
    `;
  }
  _renderControls(e, t, i) {
    if (!this._ui.controls.enabled)
      return p;
    const o = t.rawState.trim().toLowerCase(), s = t.moving && o === "opening", n = t.moving && o === "closing", r = t.moving && o === "pedopening", l = t.moving || t.manualStop || t.obstruction, a = this._ui.controls.show_pedestrian === "auto" ? t.pedestrianEnabled : !!this._ui.controls.show_pedestrian, d = [
      this._ui.controls.show_open,
      this._ui.controls.show_stop,
      this._ui.controls.show_close,
      a
    ].filter(Boolean).length;
    return d ? c`
      <div class="controls-wrap">
        <div
          class="controls"
          style=${`grid-template-columns: repeat(${d}, minmax(0, 1fr));`}
        >
          ${this._ui.controls.show_open ? c`
                <button
                  class=${this._buttonClasses(
      "open",
      s,
      i.open
    )}
                  style=${this._buttonStyle("open")}
                  title="Open"
                  ?disabled=${!this._canPress(e.openButton)}
                  @click=${() => this._pressButton(e.openButton)}
                >
                  <ha-icon icon=${this._ui.icons.open}></ha-icon>
                </button>
              ` : p}

          ${this._ui.controls.show_stop ? c`
                <button
                  class=${this._buttonClasses(
      "stop",
      l,
      i.stop
    )}
                  style=${this._buttonStyle("stop")}
                  title="Stop"
                  ?disabled=${!this._canPress(e.stopButton)}
                  @click=${() => this._pressButton(e.stopButton)}
                >
                  <ha-icon icon=${this._ui.icons.stop}></ha-icon>
                </button>
              ` : p}

          ${this._ui.controls.show_close ? c`
                <button
                  class=${this._buttonClasses(
      "close",
      n,
      i.close
    )}
                  style=${this._buttonStyle("close")}
                  title="Close"
                  ?disabled=${!this._canPress(e.closeButton)}
                  @click=${() => this._pressButton(e.closeButton)}
                >
                  <ha-icon icon=${this._ui.icons.close}></ha-icon>
                </button>
              ` : p}

          ${a ? c`
                <button
                  class=${this._buttonClasses(
      "pedestrian",
      r,
      i.pedestrian
    )}
                  style=${this._buttonStyle("pedestrian")}
                  title="Pedestrian Open"
                  ?disabled=${!this._canPress(e.pedestrianButton)}
                  @click=${() => this._pressButton(e.pedestrianButton)}
                >
                  <ha-icon icon=${this._ui.icons.pedestrian}></ha-icon>
                </button>
              ` : p}
        </div>
      </div>
    ` : p;
  }
  _renderDebug(e, t) {
    return c`
      <div class="debug-box">
        <div><strong>Controller:</strong> ${this._config?.controller}</div>
        <div><strong>Motor1 side:</strong> ${this._config?.motor1_side}</div>
        <div><strong>View mode:</strong> ${this._ui.view_mode}</div>
        <div><strong>Gate state entity:</strong> ${e.gateState}</div>
        <div><strong>Gate position entity:</strong> ${e.gatePosition}</div>
        <div><strong>Motor1 position entity:</strong> ${e.motor1Position}</div>
        <div><strong>Motor2 position entity:</strong> ${e.motor2Position}</div>
        <div><strong>Pedestrian mode entity:</strong> ${e.pedestrianMode}</div>
        <div><strong>Pedestrian enabled:</strong> ${t.pedestrianEnabled ? "yes" : "no"}</div>
        <div><strong>Last ACK:</strong> ${t.lastAck || "-"}</div>
        <div><strong>Raw state:</strong> ${t.rawState || "-"}</div>
      </div>
    `;
  }
  _openSettings(e) {
    if (!this._config || !this.hass || this.preview)
      return;
    const t = this._config.settings_action;
    if (t === !1)
      return;
    if (t === "more_info") {
      const n = this._config.settings_entity || e.pedestrianMode;
      if (!n) return;
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        bubbles: !0,
        composed: !0,
        detail: { entityId: n }
      }));
      return;
    }
    const i = this._config.settings_device_entity || e.gateState || e.pedestrianMode, o = this._config.device_id || ot(this.hass).find((n) => n.entity_id === i)?.device_id, s = this._config.settings_path || (o ? `/config/devices/device/${encodeURIComponent(o)}` : "");
    s && s.startsWith("/") && !s.startsWith("//") ? (window.history.pushState(null, "", s), window.dispatchEvent(new Event("location-changed"))) : console.warn("CB19 Gate Card: no valid settings path or device is configured.");
  }
  render() {
    if (!this._config)
      return c``;
    const e = this._entities;
    if (!e)
      return c``;
    const t = ti(this.hass, e), i = this._config && Object.entries(e).filter(([, r]) => !r || !this.hass?.states?.[r] || this.hass.states[r].state === "unavailable").map(([r]) => r), o = !this._config.controller && !this._config.device_id && !Object.values(this._config.entities ?? {}).some(Boolean), s = ei(t), n = this._renderSettingsButton(e);
    return c`
      <ha-card>
        <div class="wrapper" style=${this._wrapperStyle()}>
          ${this._renderHeader(t, e)}
          ${o ? c`<div class="connection-warning">Select a CB19 device or configure its entity prefix.</div>` : p}

          ${this._ui.view_mode === "text" ? this._renderTextPanel(t, n.graphic) : c`
                <div class="visual-box">
                  ${Jt(t, this._config.motor1_side ?? "left", this._ui.graphic)}
                  ${this._renderOverlayFlags(t)}
                  ${n.graphic}
                </div>
                ${this._ui.view_mode === "hybrid" ? this._renderTextPanel(t) : this._renderMeta(t)}
              `}

          ${this._renderControls(e, t, s)}
          ${!o && i?.length ? c`<div class="connection-warning" title=${i.join(", ")}>${i.length} CB19 entities missing or unavailable</div>` : p}
          ${this._config.show_debug ? this._renderDebug(e, t) : p}
        </div>
      </ha-card>
    `;
  }
};
R.styles = [Ze];
Z([
  it({ attribute: !1 })
], R.prototype, "hass", 2);
Z([
  it({ attribute: !1 })
], R.prototype, "preview", 2);
Z([
  E()
], R.prototype, "_config", 2);
Z([
  E()
], R.prototype, "_ui", 2);
R = Z([
  Lt("cb19-esphome-card")
], R);
const Rt = window.customCards ?? (window.customCards = []);
Rt.some((e) => e.type === "cb19-esphome-card") || Rt.push({
  type: "cb19-esphome-card",
  name: "CB19 ESPHome Card",
  description: "Dual-wing CB19 gate controller with a visual configuration editor",
  preview: !0,
  documentationURL: "https://github.com/szokezoltan95/CB19-esphome-card"
});
export {
  R as Cb19GateCard
};
