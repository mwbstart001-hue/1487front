export class MyButton extends HTMLElement {
    shadow;
    buttonElement;
    _type = 'primary';
    _disabled = false;
    _clickHandler = null;
    static get observedAttributes() {
        return ['type', 'disabled'];
    }
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
        this.buttonElement = document.createElement('button');
        this.render();
    }
    connectedCallback() {
        this.updateButtonProps();
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'type') {
                this._type = newValue || 'primary';
            }
            else if (name === 'disabled') {
                this._disabled = newValue !== null;
            }
            this.updateButtonProps();
        }
    }
    updateButtonProps() {
        this.buttonElement.disabled = this._disabled;
        this.buttonElement.className = this.getButtonClass();
    }
    getButtonClass() {
        const classes = ['my-button'];
        classes.push(`my-button-${this._type}`);
        if (this._disabled) {
            classes.push('my-button-disabled');
        }
        return classes.join(' ');
    }
    set type(value) {
        this._type = value;
        this.setAttribute('type', value);
    }
    get type() {
        return this._type;
    }
    set disabled(value) {
        this._disabled = value;
        if (value) {
            this.setAttribute('disabled', '');
        }
        else {
            this.removeAttribute('disabled');
        }
    }
    get disabled() {
        return this._disabled;
    }
    set onClick(handler) {
        if (this._clickHandler) {
            this.buttonElement.removeEventListener('click', this._clickHandler);
        }
        this._clickHandler = handler;
        if (handler) {
            this.buttonElement.addEventListener('click', handler);
        }
    }
    get styles() {
        return `
      .my-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 8px 16px;
        font-size: 14px;
        font-weight: 500;
        border-radius: 4px;
        border: 1px solid transparent;
        cursor: pointer;
        transition: all 0.2s ease-in-out;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }

      .my-button-primary {
        background-color: #1890ff;
        color: white;
        border-color: #1890ff;
      }

      .my-button-primary:hover:not(.my-button-disabled) {
        background-color: #40a9ff;
        border-color: #40a9ff;
      }

      .my-button-secondary {
        background-color: #f5f5f5;
        color: #333;
        border-color: #d9d9d9;
      }

      .my-button-secondary:hover:not(.my-button-disabled) {
        background-color: #e6e6e6;
        border-color: #adadad;
      }

      .my-button-outline {
        background-color: transparent;
        color: #1890ff;
        border-color: #1890ff;
      }

      .my-button-outline:hover:not(.my-button-disabled) {
        background-color: rgba(24, 144, 255, 0.04);
      }

      .my-button-text {
        background-color: transparent;
        color: #1890ff;
        border-color: transparent;
      }

      .my-button-text:hover:not(.my-button-disabled) {
        background-color: rgba(24, 144, 255, 0.04);
      }

      .my-button-disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .my-button-disabled:hover {
        opacity: 0.5;
      }
    `;
    }
    render() {
        const styleElement = document.createElement('style');
        styleElement.textContent = this.styles;
        this.buttonElement.textContent = this.textContent || 'Button';
        this.buttonElement.className = this.getButtonClass();
        this.shadow.appendChild(styleElement);
        this.shadow.appendChild(this.buttonElement);
    }
}
customElements.define('my-button', MyButton);
