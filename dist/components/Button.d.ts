import { Component, JSX } from 'solid-js';

interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    children?: JSX.Element;
}
declare const Button: Component<ButtonProps>;
export default Button;
