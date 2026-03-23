(function(e,o){typeof exports=="object"&&typeof module<"u"?o(exports):typeof define=="function"&&define.amd?define(["exports"],o):(e=typeof globalThis<"u"?globalThis:e||self,o(e.WcButtonLib={}))})(this,function(e){"use strict";var a=Object.defineProperty;var l=(e,o,i)=>o in e?a(e,o,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[o]=i;var n=(e,o,i)=>l(e,typeof o!="symbol"?o+"":o,i);const o=document.createElement("template");o.innerHTML=`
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
`;class i extends HTMLElement{constructor(){var t,s;super();n(this,"_type","default");n(this,"_size","medium");n(this,"_disabled",!1);n(this,"_button",null);n(this,"_handleClick",t=>{if(this._disabled)return;const s=new CustomEvent("wcclick",{bubbles:!0,composed:!0,detail:{originalEvent:t}});this.dispatchEvent(s)});this.attachShadow({mode:"open"}),(t=this.shadowRoot)==null||t.appendChild(o.content.cloneNode(!0)),this._button=(s=this.shadowRoot)==null?void 0:s.querySelector(".wc-button")}static get observedAttributes(){return["type","size","disabled"]}connectedCallback(){this._updateButtonClasses(),this._attachEventListeners()}disconnectedCallback(){this._removeEventListeners()}attributeChangedCallback(t,s,d){if(s!==d){switch(t){case"type":this._type=this._validateType(d);break;case"size":this._size=this._validateSize(d);break;case"disabled":this._disabled=d!==null&&d!=="false";break}this._updateButtonClasses()}}get type(){return this._type}set type(t){this._type=this._validateType(t),this.setAttribute("type",this._type)}get size(){return this._size}set size(t){this._size=this._validateSize(t),this.setAttribute("size",this._size)}get disabled(){return this._disabled}set disabled(t){this._disabled=t,t?this.setAttribute("disabled",""):this.removeAttribute("disabled")}_validateType(t){return["primary","secondary","danger","default"].includes(t)?t:"default"}_validateSize(t){return["small","medium","large"].includes(t)?t:"medium"}_updateButtonClasses(){if(!this._button)return;const t=["wc-button",`wc-button--${this._type}`,`wc-button--${this._size}`,this._disabled?"wc-button--disabled":""].filter(Boolean);this._button.className=t.join(" "),this._button.disabled=this._disabled}_attachEventListeners(){var t;(t=this._button)==null||t.addEventListener("click",this._handleClick)}_removeEventListeners(){var t;(t=this._button)==null||t.removeEventListener("click",this._handleClick)}}customElements.get("wc-button")||customElements.define("wc-button",i);function r(){customElements.get("wc-button")||customElements.define("wc-button",i)}e.WcButton=i,e.default=i,e.registerComponents=r,Object.defineProperties(e,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
//# sourceMappingURL=wc-button-lib.umd.cjs.map
