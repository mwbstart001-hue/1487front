export { WcButton, defineWcButton } from './components/wc-button';
export type { WcButtonProps, ButtonType, ButtonSize } from './components/wc-button';

export function defineAllComponents() {
  import('./components/wc-button').then(({ defineWcButton }) => {
    defineWcButton();
  });
}
