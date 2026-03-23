import { WcButton, ButtonType, ButtonSize, ButtonProps } from './components/Button/Button';

export { WcButton };
export type { ButtonType, ButtonSize, ButtonProps };

export function registerComponents(): void {
  if (!customElements.get('wc-button')) {
    customElements.define('wc-button', WcButton);
  }
}

export default WcButton;
