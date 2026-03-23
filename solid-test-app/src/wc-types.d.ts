import { JSX as SolidJSX } from 'solid-js';

declare module 'solid-js' {
  namespace JSX {
    interface IntrinsicElements {
      'wc-button': WcButtonAttributes;
    }
  }
}

interface WcButtonAttributes extends SolidJSX.HTMLAttributes<HTMLElement> {
  type?: 'default' | 'primary' | 'dashed' | 'link' | 'text';
  size?: 'small' | 'middle' | 'large';
  disabled?: boolean;
  children?: SolidJSX.Element;
}
