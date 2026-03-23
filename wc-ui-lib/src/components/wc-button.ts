const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      display: inline-block;
    }
    
    .wc-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.5;
      border: 1px solid transparent;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      outline: none;
      font-family: inherit;
    }
    
    .wc-button:focus-visible {
      box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
    }
    
    /* Default type */
    .wc-button--default {
      background-color: #ffffff;
      border-color: #d9d9d9;
      color: rgba(0, 0, 0, 0.88);
    }
    
    .wc-button--default:hover:not(:disabled) {
      color: #4096ff;
      border-color: #4096ff;
    }
    
    .wc-button--default:active:not(:disabled) {
      color: #0958d9;
      border-color: #0958d9;
    }
    
    /* Primary type */
    .wc-button--primary {
      background-color: #1677ff;
      border-color: #1677ff;
      color: #ffffff;
    }
    
    .wc-button--primary:hover:not(:disabled) {
      background-color: #4096ff;
      border-color: #4096ff;
    }
    
    .wc-button--primary:active:not(:disabled) {
      background-color: #0958d9;
      border-color: #0958d9;
    }
    
    /* Dashed type */
    .wc-button--dashed {
      background-color: #ffffff;
      border-color: #d9d9d9;
      border-style: dashed;
      color: rgba(0, 0, 0, 0.88);
    }
    
    .wc-button--dashed:hover:not(:disabled) {
      color: #4096ff;
      border-color: #4096ff;
    }
    
    .wc-button--dashed:active:not(:disabled) {
      color: #0958d9;
      border-color: #0958d9;
    }
    
    /* Link type */
    .wc-button--link {
      background-color: transparent;
      border-color: transparent;
      color: #1677ff;
    }
    
    .wc-button--link:hover:not(:disabled) {
      color: #4096ff;
    }
    
    .wc-button--link:active:not(:disabled) {
      color: #0958d9;
    }
    
    /* Text type */
    .wc-button--text {
      background-color: transparent;
      border-color: transparent;
      color: rgba(0, 0, 0, 0.88);
    }
    
    .wc-button--text:hover:not(:disabled) {
      background-color: rgba(0, 0, 0, 0.06);
    }
    
    .wc-button--text:active:not(:disabled) {
      background-color: rgba(0, 0, 0, 0.15);
    }
    
    /* Disabled state */
    .wc-button:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
    
    .wc-button--default:disabled,
    .wc-button--dashed:disabled {
      background-color: #f5f5f5;
      border-color: #d9d9d9;
      color: rgba(0, 0, 0, 0.25);
    }
    
    .wc-button--primary:disabled {
      background-color: #f5f5f5;
      border-color: #d9d9d9;
      color: rgba(0, 0, 0, 0.25);
    }
    
    .wc-button--link:disabled,
    .wc-button--text:disabled {
      color: rgba(0, 0, 0, 0.25);
    }
    
    /* Size variants */
    .wc-button--small {
      padding: 4px 12px;
      font-size: 12px;
    }
    
    .wc-button--large {
      padding: 12px 24px;
      font-size: 16px;
    }
  </style>
  <button class="wc-button" part="button">
    <slot></slot>
  </button>
`;

export type ButtonType = 'default' | 'primary' | 'dashed' | 'link' | 'text';
export type ButtonSize = 'small' | 'middle' | 'large';

export interface WcButtonProps {
  type?: ButtonType;
  size?: ButtonSize;
  disabled?: boolean;
}

export class WcButton extends HTMLElement {
  private _button: HTMLButtonElement;
  
  static get observedAttributes() {
    return ['type', 'size', 'disabled'];
  }
  
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot!.appendChild(template.content.cloneNode(true));
    this._button = this.shadowRoot!.querySelector('.wc-button') as HTMLButtonElement;
  }
  
  connectedCallback() {
    this._updateType();
    this._updateSize();
    this._updateDisabled();
    this._button.addEventListener('click', this._handleClick);
  }
  
  disconnectedCallback() {
    this._button.removeEventListener('click', this._handleClick);
  }
  
  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    if (oldValue === newValue) return;
    
    switch (name) {
      case 'type':
        this._updateType();
        break;
      case 'size':
        this._updateSize();
        break;
      case 'disabled':
        this._updateDisabled();
        break;
    }
  }
  
  private _updateType() {
    const type = this.type;
    this._button.className = `wc-button wc-button--${type}`;
  }
  
  private _updateSize() {
    const size = this.size;
    if (size !== 'middle') {
      this._button.classList.add(`wc-button--${size}`);
    }
  }
  
  private _updateDisabled() {
    this._button.disabled = this.disabled;
  }
  
  private _handleClick = (e: MouseEvent) => {
    if (this.disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    
    this.dispatchEvent(new CustomEvent('wc-click', {
      bubbles: true,
      composed: true,
      detail: { originalEvent: e }
    }));
  };
  
  get type(): ButtonType {
    const value = this.getAttribute('type');
    return (value as ButtonType) || 'default';
  }
  
  set type(value: ButtonType) {
    if (value) {
      this.setAttribute('type', value);
    } else {
      this.removeAttribute('type');
    }
  }
  
  get size(): ButtonSize {
    const value = this.getAttribute('size');
    return (value as ButtonSize) || 'middle';
  }
  
  set size(value: ButtonSize) {
    if (value) {
      this.setAttribute('size', value);
    } else {
      this.removeAttribute('size');
    }
  }
  
  get disabled(): boolean {
    return this.hasAttribute('disabled');
  }
  
  set disabled(value: boolean) {
    if (value) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }
}

export function defineWcButton() {
  if (!customElements.get('wc-button')) {
    customElements.define('wc-button', WcButton);
  }
}

export default WcButton;
