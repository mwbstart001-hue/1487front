var a = Object.defineProperty;
var l = (s, e, t) => e in s ? a(s, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : s[e] = t;
var i = (s, e, t) => l(s, typeof e != "symbol" ? e + "" : e, t);
const d = document.createElement("template");
d.innerHTML = `
  <style>
    :host {
      display: inline-block;
    }
    .wc-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      cursor: pointer;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      font-weight: 400;
      line-height: 1.5;
      text-align: center;
      white-space: nowrap;
      vertical-align: middle;
      user-select: none;
      transition: all 0.2s ease-in-out;
      outline: none;
      box-sizing: border-box;
    }
    .wc-button:focus-visible {
      box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
    }
    .wc-button--primary {
      background-color: #1890ff;
      color: #ffffff;
      border: 1px solid #1890ff;
    }
    .wc-button--primary:hover:not(.wc-button--disabled) {
      background-color: #40a9ff;
      border-color: #40a9ff;
    }
    .wc-button--primary:active:not(.wc-button--disabled) {
      background-color: #096dd9;
      border-color: #096dd9;
    }
    .wc-button--secondary {
      background-color: #ffffff;
      color: #1890ff;
      border: 1px solid #1890ff;
    }
    .wc-button--secondary:hover:not(.wc-button--disabled) {
      color: #40a9ff;
      border-color: #40a9ff;
    }
    .wc-button--secondary:active:not(.wc-button--disabled) {
      color: #096dd9;
      border-color: #096dd9;
    }
    .wc-button--danger {
      background-color: #ff4d4f;
      color: #ffffff;
      border: 1px solid #ff4d4f;
    }
    .wc-button--danger:hover:not(.wc-button--disabled) {
      background-color: #ff7875;
      border-color: #ff7875;
    }
    .wc-button--danger:active:not(.wc-button--disabled) {
      background-color: #d9363e;
      border-color: #d9363e;
    }
    .wc-button--default {
      background-color: #ffffff;
      color: #333333;
      border: 1px solid #d9d9d9;
    }
    .wc-button--default:hover:not(.wc-button--disabled) {
      color: #40a9ff;
      border-color: #40a9ff;
    }
    .wc-button--default:active:not(.wc-button--disabled) {
      color: #096dd9;
      border-color: #096dd9;
    }
    .wc-button--small {
      padding: 4px 8px;
      font-size: 12px;
      height: 24px;
    }
    .wc-button--medium {
      padding: 8px 16px;
      font-size: 14px;
      height: 32px;
    }
    .wc-button--large {
      padding: 12px 24px;
      font-size: 16px;
      height: 40px;
    }
    .wc-button--disabled {
      opacity: 0.6;
      cursor: not-allowed;
      pointer-events: none;
    }
  </style>
  <button class="wc-button" part="button">
    <slot></slot>
  </button>
`;
class r extends HTMLElement {
  constructor() {
    var t, o;
    super();
    i(this, "_type", "default");
    i(this, "_size", "medium");
    i(this, "_disabled", !1);
    i(this, "_button", null);
    i(this, "_handleClick", (t) => {
      if (this._disabled) return;
      const o = new CustomEvent("wcclick", {
        bubbles: !0,
        composed: !0,
        detail: { originalEvent: t }
      });
      this.dispatchEvent(o);
    });
    this.attachShadow({ mode: "open" }), (t = this.shadowRoot) == null || t.appendChild(d.content.cloneNode(!0)), this._button = (o = this.shadowRoot) == null ? void 0 : o.querySelector(".wc-button");
  }
  static get observedAttributes() {
    return ["type", "size", "disabled"];
  }
  connectedCallback() {
    this._updateButtonClasses(), this._attachEventListeners();
  }
  disconnectedCallback() {
    this._removeEventListeners();
  }
  attributeChangedCallback(t, o, n) {
    if (o !== n) {
      switch (t) {
        case "type":
          this._type = this._validateType(n);
          break;
        case "size":
          this._size = this._validateSize(n);
          break;
        case "disabled":
          this._disabled = n !== null && n !== "false";
          break;
      }
      this._updateButtonClasses();
    }
  }
  get type() {
    return this._type;
  }
  set type(t) {
    this._type = this._validateType(t), this.setAttribute("type", this._type);
  }
  get size() {
    return this._size;
  }
  set size(t) {
    this._size = this._validateSize(t), this.setAttribute("size", this._size);
  }
  get disabled() {
    return this._disabled;
  }
  set disabled(t) {
    this._disabled = t, t ? this.setAttribute("disabled", "") : this.removeAttribute("disabled");
  }
  _validateType(t) {
    return ["primary", "secondary", "danger", "default"].includes(t) ? t : "default";
  }
  _validateSize(t) {
    return ["small", "medium", "large"].includes(t) ? t : "medium";
  }
  _updateButtonClasses() {
    if (!this._button) return;
    const t = [
      "wc-button",
      `wc-button--${this._type}`,
      `wc-button--${this._size}`,
      this._disabled ? "wc-button--disabled" : ""
    ].filter(Boolean);
    this._button.className = t.join(" "), this._button.disabled = this._disabled;
  }
  _attachEventListeners() {
    var t;
    (t = this._button) == null || t.addEventListener("click", this._handleClick);
  }
  _removeEventListeners() {
    var t;
    (t = this._button) == null || t.removeEventListener("click", this._handleClick);
  }
}
customElements.get("wc-button") || customElements.define("wc-button", r);
function b() {
  customElements.get("wc-button") || customElements.define("wc-button", r);
}
export {
  r as WcButton,
  r as default,
  b as registerComponents
};
//# sourceMappingURL=wc-button-lib.js.map
