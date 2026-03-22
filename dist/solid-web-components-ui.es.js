import { createRenderEffect as y, untrack as N, sharedConfig as h, splitProps as I, mergeProps as L } from "solid-js";
const S = [
  "allowfullscreen",
  "async",
  "alpha",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "disabled",
  "formnovalidate",
  "hidden",
  "indeterminate",
  "inert",
  "ismap",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "seamless",
  "selected",
  "adauctionheaders",
  "browsingtopics",
  "credentialless",
  "defaultchecked",
  "defaultmuted",
  "defaultselected",
  "defer",
  "disablepictureinpicture",
  "disableremoteplayback",
  "preservespitch",
  "shadowrootclonable",
  "shadowrootcustomelementregistry",
  "shadowrootdelegatesfocus",
  "shadowrootserializable",
  "sharedstoragewritable"
], O = /* @__PURE__ */ new Set([
  "className",
  "value",
  "readOnly",
  "noValidate",
  "formNoValidate",
  "isMap",
  "noModule",
  "playsInline",
  "adAuctionHeaders",
  "allowFullscreen",
  "browsingTopics",
  "defaultChecked",
  "defaultMuted",
  "defaultSelected",
  "disablePictureInPicture",
  "disableRemotePlayback",
  "preservesPitch",
  "shadowRootClonable",
  "shadowRootCustomElementRegistry",
  "shadowRootDelegatesFocus",
  "shadowRootSerializable",
  "sharedStorageWritable",
  ...S
]), M = /* @__PURE__ */ new Set(["innerHTML", "textContent", "innerText", "children"]), k = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(null), {
  className: "class",
  htmlFor: "for"
}), R = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Object.create(null), {
  class: "className",
  novalidate: {
    $: "noValidate",
    FORM: 1
  },
  formnovalidate: {
    $: "formNoValidate",
    BUTTON: 1,
    INPUT: 1
  },
  ismap: {
    $: "isMap",
    IMG: 1
  },
  nomodule: {
    $: "noModule",
    SCRIPT: 1
  },
  playsinline: {
    $: "playsInline",
    VIDEO: 1
  },
  readonly: {
    $: "readOnly",
    INPUT: 1,
    TEXTAREA: 1
  },
  adauctionheaders: {
    $: "adAuctionHeaders",
    IFRAME: 1
  },
  allowfullscreen: {
    $: "allowFullscreen",
    IFRAME: 1
  },
  browsingtopics: {
    $: "browsingTopics",
    IMG: 1
  },
  defaultchecked: {
    $: "defaultChecked",
    INPUT: 1
  },
  defaultmuted: {
    $: "defaultMuted",
    AUDIO: 1,
    VIDEO: 1
  },
  defaultselected: {
    $: "defaultSelected",
    OPTION: 1
  },
  disablepictureinpicture: {
    $: "disablePictureInPicture",
    VIDEO: 1
  },
  disableremoteplayback: {
    $: "disableRemotePlayback",
    AUDIO: 1,
    VIDEO: 1
  },
  preservespitch: {
    $: "preservesPitch",
    AUDIO: 1,
    VIDEO: 1
  },
  shadowrootclonable: {
    $: "shadowRootClonable",
    TEMPLATE: 1
  },
  shadowrootdelegatesfocus: {
    $: "shadowRootDelegatesFocus",
    TEMPLATE: 1
  },
  shadowrootserializable: {
    $: "shadowRootSerializable",
    TEMPLATE: 1
  },
  sharedstoragewritable: {
    $: "sharedStorageWritable",
    IFRAME: 1,
    IMG: 1
  }
});
function D(s, e) {
  const t = R[s];
  return typeof t == "object" ? t[e] ? t.$ : void 0 : t;
}
const V = /* @__PURE__ */ new Set(["beforeinput", "click", "dblclick", "contextmenu", "focusin", "focusout", "input", "keydown", "keyup", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "pointerdown", "pointermove", "pointerout", "pointerover", "pointerup", "touchend", "touchmove", "touchstart"]);
function B(s, e, t) {
  let l = t.length, o = e.length, n = l, r = 0, i = 0, a = e[o - 1].nextSibling, c = null;
  for (; r < o || i < n; ) {
    if (e[r] === t[i]) {
      r++, i++;
      continue;
    }
    for (; e[o - 1] === t[n - 1]; )
      o--, n--;
    if (o === r) {
      const f = n < l ? i ? t[i - 1].nextSibling : t[n - i] : a;
      for (; i < n; ) s.insertBefore(t[i++], f);
    } else if (n === i)
      for (; r < o; )
        (!c || !c.has(e[r])) && e[r].remove(), r++;
    else if (e[r] === t[n - 1] && t[i] === e[o - 1]) {
      const f = e[--o].nextSibling;
      s.insertBefore(t[i++], e[r++].nextSibling), s.insertBefore(t[--n], f), e[o] = t[n];
    } else {
      if (!c) {
        c = /* @__PURE__ */ new Map();
        let u = i;
        for (; u < n; ) c.set(t[u], u++);
      }
      const f = c.get(e[r]);
      if (f != null)
        if (i < f && f < n) {
          let u = r, d = 1, g;
          for (; ++u < o && u < n && !((g = c.get(e[u])) == null || g !== f + d); )
            d++;
          if (d > f - i) {
            const $ = e[r];
            for (; i < f; ) s.insertBefore(t[i++], $);
          } else s.replaceChild(t[i++], e[r++]);
        } else r++;
      else e[r++].remove();
    }
  }
}
const T = "_$DX_DELEGATE";
function j(s, e, t, l) {
  let o;
  const n = () => {
    const i = document.createElement("template");
    return i.innerHTML = s, i.content.firstChild;
  }, r = () => (o || (o = n())).cloneNode(!0);
  return r.cloneNode = r, r;
}
function p(s, e = window.document) {
  const t = e[T] || (e[T] = /* @__PURE__ */ new Set());
  for (let l = 0, o = s.length; l < o; l++) {
    const n = s[l];
    t.has(n) || (t.add(n), e.addEventListener(n, Y));
  }
}
function A(s, e, t) {
  b(s) || (t == null ? s.removeAttribute(e) : s.setAttribute(e, t));
}
function F(s, e, t) {
  b(s) || (t ? s.setAttribute(e, "") : s.removeAttribute(e));
}
function _(s, e) {
  b(s) || (e == null ? s.removeAttribute("class") : s.className = e);
}
function U(s, e, t, l) {
  if (l)
    Array.isArray(t) ? (s[`$$${e}`] = t[0], s[`$$${e}Data`] = t[1]) : s[`$$${e}`] = t;
  else if (Array.isArray(t)) {
    const o = t[0];
    s.addEventListener(e, t[0] = (n) => o.call(s, t[1], n));
  } else s.addEventListener(e, t, typeof t != "function" && t);
}
function H(s, e, t = {}) {
  const l = Object.keys(e || {}), o = Object.keys(t);
  let n, r;
  for (n = 0, r = o.length; n < r; n++) {
    const i = o[n];
    !i || i === "undefined" || e[i] || (C(s, i, !1), delete t[i]);
  }
  for (n = 0, r = l.length; n < r; n++) {
    const i = l[n], a = !!e[i];
    !i || i === "undefined" || t[i] === a || !a || (C(s, i, !0), t[i] = a);
  }
  return t;
}
function G(s, e, t) {
  if (!e) return t ? A(s, "style") : e;
  const l = s.style;
  if (typeof e == "string") return l.cssText = e;
  typeof t == "string" && (l.cssText = t = void 0), t || (t = {}), e || (e = {});
  let o, n;
  for (n in t)
    e[n] == null && l.removeProperty(n), delete t[n];
  for (n in e)
    o = e[n], o !== t[n] && (l.setProperty(n, o), t[n] = o);
  return t;
}
function z(s, e = {}, t, l) {
  const o = {};
  return y(() => typeof e.ref == "function" && K(e.ref, s)), y(() => W(s, e, t, !0, o, !0)), o;
}
function K(s, e, t) {
  return N(() => s(e, t));
}
function q(s, e, t, l) {
  if (typeof e != "function") return w(s, e, l, t);
  y((o) => w(s, e(), o, t), l);
}
function W(s, e, t, l, o = {}, n = !1) {
  e || (e = {});
  for (const r in o)
    if (!(r in e)) {
      if (r === "children") continue;
      o[r] = P(s, r, null, o[r], t, n, e);
    }
  for (const r in e) {
    if (r === "children")
      continue;
    const i = e[r];
    o[r] = P(s, r, i, o[r], t, n, e);
  }
}
function b(s) {
  return !!h.context && !h.done && (!s || s.isConnected);
}
function X(s) {
  return s.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase());
}
function C(s, e, t) {
  const l = e.trim().split(/\s+/);
  for (let o = 0, n = l.length; o < n; o++) s.classList.toggle(l[o], t);
}
function P(s, e, t, l, o, n, r) {
  let i, a, c, f, u;
  if (e === "style") return G(s, t, l);
  if (e === "classList") return H(s, t, l);
  if (t === l) return l;
  if (e === "ref")
    n || t(s);
  else if (e.slice(0, 3) === "on:") {
    const d = e.slice(3);
    l && s.removeEventListener(d, l, typeof l != "function" && l), t && s.addEventListener(d, t, typeof t != "function" && t);
  } else if (e.slice(0, 10) === "oncapture:") {
    const d = e.slice(10);
    l && s.removeEventListener(d, l, !0), t && s.addEventListener(d, t, !0);
  } else if (e.slice(0, 2) === "on") {
    const d = e.slice(2).toLowerCase(), g = V.has(d);
    if (!g && l) {
      const $ = Array.isArray(l) ? l[0] : l;
      s.removeEventListener(d, $);
    }
    (g || t) && (U(s, d, t, g), g && p([d]));
  } else if (e.slice(0, 5) === "attr:")
    A(s, e.slice(5), t);
  else if (e.slice(0, 5) === "bool:")
    F(s, e.slice(5), t);
  else if ((u = e.slice(0, 5) === "prop:") || (c = M.has(e)) || (f = D(e, s.tagName)) || (a = O.has(e)) || (i = s.nodeName.includes("-") || "is" in r)) {
    if (u)
      e = e.slice(5), a = !0;
    else if (b(s)) return t;
    e === "class" || e === "className" ? _(s, t) : i && !a && !c ? s[X(e)] = t : s[f || e] = t;
  } else
    A(s, k[e] || e, t);
  return t;
}
function Y(s) {
  if (h.registry && h.events && h.events.find(([a, c]) => c === s))
    return;
  let e = s.target;
  const t = `$$${s.type}`, l = s.target, o = s.currentTarget, n = (a) => Object.defineProperty(s, "target", {
    configurable: !0,
    value: a
  }), r = () => {
    const a = e[t];
    if (a && !e.disabled) {
      const c = e[`${t}Data`];
      if (c !== void 0 ? a.call(e, c, s) : a.call(e, s), s.cancelBubble) return;
    }
    return e.host && typeof e.host != "string" && !e.host._$host && e.contains(s.target) && n(e.host), !0;
  }, i = () => {
    for (; r() && (e = e._$host || e.parentNode || e.host); ) ;
  };
  if (Object.defineProperty(s, "currentTarget", {
    configurable: !0,
    get() {
      return e || document;
    }
  }), h.registry && !h.done && (h.done = _$HY.done = !0), s.composedPath) {
    const a = s.composedPath();
    n(a[0]);
    for (let c = 0; c < a.length - 2 && (e = a[c], !!r()); c++) {
      if (e._$host) {
        e = e._$host, i();
        break;
      }
      if (e.parentNode === o)
        break;
    }
  } else i();
  n(l);
}
function w(s, e, t, l, o) {
  const n = b(s);
  if (n) {
    !t && (t = [...s.childNodes]);
    let i = [];
    for (let a = 0; a < t.length; a++) {
      const c = t[a];
      c.nodeType === 8 && c.data.slice(0, 2) === "!$" ? c.remove() : i.push(c);
    }
    t = i;
  }
  for (; typeof t == "function"; ) t = t();
  if (e === t) return t;
  const r = typeof e;
  if (s = s, r === "string" || r === "number") {
    if (n || r === "number" && (e = e.toString(), e === t))
      return t;
    t !== "" && typeof t == "string" ? t = s.firstChild.data = e : t = s.textContent = e;
  } else if (e == null || r === "boolean") {
    if (n) return t;
    t = m(s, t, l);
  } else {
    if (r === "function")
      return y(() => {
        let i = e();
        for (; typeof i == "function"; ) i = i();
        t = w(s, i, t, l);
      }), () => t;
    if (Array.isArray(e)) {
      const i = [], a = t && Array.isArray(t);
      if (E(i, e, t, o))
        return y(() => t = w(s, i, t, l, !0)), () => t;
      if (n)
        return i.length ? t = [...s.childNodes] : t;
      i.length === 0 ? t = m(s, t, l) : a ? t.length === 0 ? x(s, i, l) : B(s, t, i) : (t && m(s), x(s, i)), t = i;
    } else if (e.nodeType) {
      if (n && e.parentNode) return t = e;
      Array.isArray(t) ? m(s, t, null, e) : t == null || t === "" || !s.firstChild ? s.appendChild(e) : s.replaceChild(e, s.firstChild), t = e;
    }
  }
  return t;
}
function E(s, e, t, l) {
  let o = !1;
  for (let n = 0, r = e.length; n < r; n++) {
    let i = e[n], a = t && t[s.length], c;
    if (!(i == null || i === !0 || i === !1)) if ((c = typeof i) == "object" && i.nodeType)
      s.push(i);
    else if (Array.isArray(i))
      o = E(s, i, a) || o;
    else if (c === "function")
      if (l) {
        for (; typeof i == "function"; ) i = i();
        o = E(s, Array.isArray(i) ? i : [i], Array.isArray(a) ? a : [a]) || o;
      } else
        s.push(i), o = !0;
    else {
      const f = String(i);
      a && a.nodeType === 3 && a.data === f ? s.push(a) : s.push(document.createTextNode(f));
    }
  }
  return o;
}
function x(s, e, t = null) {
  for (let l = 0, o = e.length; l < o; l++) s.insertBefore(e[l], t);
}
function m(s, e, t, l) {
  if (t === void 0) return s.textContent = "";
  const o = l || document.createTextNode("");
  if (e.length) {
    let n = !1;
    for (let r = e.length - 1; r >= 0; r--) {
      const i = e[r];
      if (o !== i) {
        const a = i.parentNode === s;
        !n && !r ? a ? s.replaceChild(o, i) : s.insertBefore(o, t) : a && i.remove();
      } else n = !0;
    }
  } else s.insertBefore(o, t);
  return [o];
}
var J = /* @__PURE__ */ j("<button>");
const Z = (s) => {
  const [e, t] = I(s, ["variant", "size", "disabled", "children"]), l = e.variant || "primary", o = e.size || "medium", n = e.disabled || !1, r = () => {
    switch (l) {
      case "primary":
        return "bg-blue-600 text-white hover:bg-blue-700";
      case "secondary":
        return "bg-gray-600 text-white hover:bg-gray-700";
      case "outline":
        return "bg-transparent border border-gray-400 text-gray-700 hover:bg-gray-100";
      case "ghost":
        return "bg-transparent text-gray-700 hover:bg-gray-100";
      default:
        return "bg-blue-600 text-white hover:bg-blue-700";
    }
  }, i = () => {
    switch (o) {
      case "small":
        return "px-3 py-1 text-sm";
      case "medium":
        return "px-4 py-2 text-base";
      case "large":
        return "px-6 py-3 text-lg";
      default:
        return "px-4 py-2 text-base";
    }
  }, a = `
    ${r()}
    ${i()}
    font-medium rounded-md transition-colors duration-200
    ${n ? "opacity-50 cursor-not-allowed" : ""}
  `;
  return (() => {
    var c = J();
    return z(c, L(t, {
      class: a,
      disabled: n
    }), !1), q(c, () => e.children), c;
  })();
};
export {
  Z as Button
};
