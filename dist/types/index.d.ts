export type ButtonType = 'primary' | 'secondary' | 'danger' | 'default';
export type ButtonSize = 'small' | 'medium' | 'large';
export interface ButtonProps {
    type?: ButtonType;
    size?: ButtonSize;
    disabled?: boolean;
    label?: string;
}
export interface WcButtonEventMap {
    click: CustomEvent<{
        originalEvent: MouseEvent;
    }>;
}
declare global {
    interface HTMLElementTagNameMap {
        'wc-button': HTMLElement & ButtonProps;
    }
}
