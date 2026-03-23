import { ButtonType, ButtonSize, ButtonProps } from '../../types';
declare class WcButton extends HTMLElement {
    private _type;
    private _size;
    private _disabled;
    private _button;
    static get observedAttributes(): string[];
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    get type(): ButtonType;
    set type(value: ButtonType);
    get size(): ButtonSize;
    set size(value: ButtonSize);
    get disabled(): boolean;
    set disabled(value: boolean);
    private _validateType;
    private _validateSize;
    private _updateButtonClasses;
    private _attachEventListeners;
    private _removeEventListeners;
    private _handleClick;
}
export { WcButton };
export type { ButtonType, ButtonSize, ButtonProps };
