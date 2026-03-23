import { ButtonType, ButtonSize, ButtonProps } from '../../types';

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

class WcButton extends HTMLElement {
  private _type: ButtonType = 'default';
  private _size: ButtonSize = 'medium';
  private _disabled: boolean = false;
  private _button: HTMLButtonElement | null = null;

  static get observedAttributes(): string[] {
    return ['type', 'size', 'disabled'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot?.appendChild(template.content.cloneNode(true));
    this._button = this.shadowRoot?.querySelector('.wc-button') as HTMLButtonElement;
  }

  connectedCallback(): void {
    this._updateButtonClasses();
    this._attachEventListeners();
  }

  disconnectedCallback(): void {
    this._removeEventListeners();
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string): void {
    if (oldValue === newValue) return;

    switch (name) {
      case 'type':
        this._type = this._validateType(newValue);
        break;
      case 'size':
        this._size = this._validateSize(newValue);
        break;
      case 'disabled':
        this._disabled = newValue !== null && newValue !== 'false';
        break;
    }
    this._updateButtonClasses();
  }

  get type(): ButtonType {
    return this._type;
  }

  set type(value: ButtonType) {
    this._type = this._validateType(value);
    this.setAttribute('type', this._type);
  }

  get size(): ButtonSize {
    return this._size;
  }

  set size(value: ButtonSize) {
    this._size = this._validateSize(value);
    this.setAttribute('size', this._size);
  }

  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(value: boolean) {
    this._disabled = value;
    if (value) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  private _validateType(value: string): ButtonType {
    const validTypes: ButtonType[] = ['primary', 'secondary', 'danger', 'default'];
    return validTypes.includes(value as ButtonType) ? (value as ButtonType) : 'default';
  }

  private _validateSize(value: string): ButtonSize {
    const validSizes: ButtonSize[] = ['small', 'medium', 'large'];
    return validSizes.includes(value as ButtonSize) ? (value as ButtonSize) : 'medium';
  }

  private _updateButtonClasses(): void {
    if (!this._button) return;

    const classes = [
      'wc-button',
      `wc-button--${this._type}`,
      `wc-button--${this._size}`,
      this._disabled ? 'wc-button--disabled' : ''
    ].filter(Boolean);

    this._button.className = classes.join(' ');
    this._button.disabled = this._disabled;
  }

  private _attachEventListeners(): void {
    this._button?.addEventListener('click', this._handleClick);
  }

  private _removeEventListeners(): void {
    this._button?.removeEventListener('click', this._handleClick);
  }

  private _handleClick = (event: MouseEvent): void => {
    if (this._disabled) return;

    const customEvent = new CustomEvent('wcclick', {
      bubbles: true,
      composed: true,
      detail: { originalEvent: event }
    });
    this.dispatchEvent(customEvent);
  };
}

if (!customElements.get('wc-button')) {
  customElements.define('wc-button', WcButton);
}

export { WcButton };
export type { ButtonType, ButtonSize, ButtonProps };
