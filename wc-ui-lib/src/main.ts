import { defineWcButton } from './components/wc-button';

defineWcButton();

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = `
    <div style="padding: 20px; font-family: system-ui, sans-serif;">
      <h1>Web Component Button Demo</h1>
      
      <section style="margin-bottom: 24px;">
        <h2>Button Types</h2>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <wc-button type="default">Default</wc-button>
          <wc-button type="primary">Primary</wc-button>
          <wc-button type="dashed">Dashed</wc-button>
          <wc-button type="link">Link</wc-button>
          <wc-button type="text">Text</wc-button>
        </div>
      </section>
      
      <section style="margin-bottom: 24px;">
        <h2>Button Sizes</h2>
        <div style="display: flex; gap: 12px; align-items: center;">
          <wc-button type="primary" size="small">Small</wc-button>
          <wc-button type="primary" size="middle">Middle</wc-button>
          <wc-button type="primary" size="large">Large</wc-button>
        </div>
      </section>
      
      <section style="margin-bottom: 24px;">
        <h2>Disabled State</h2>
        <div style="display: flex; gap: 12px;">
          <wc-button type="default" disabled>Default</wc-button>
          <wc-button type="primary" disabled>Primary</wc-button>
          <wc-button type="link" disabled>Link</wc-button>
          <wc-button type="text" disabled>Text</wc-button>
        </div>
      </section>
      
      <section style="margin-bottom: 24px;">
        <h2>Click Events</h2>
        <div style="display: flex; gap: 12px; align-items: center;">
          <wc-button type="primary" id="click-btn">Click Me!</wc-button>
          <span id="click-count">Clicked 0 times</span>
        </div>
      </section>
    </div>
  `;
  
  let count = 0;
  const clickBtn = document.querySelector<HTMLElement>('#click-btn');
  const clickCount = document.querySelector<HTMLElement>('#click-count');
  
  clickBtn?.addEventListener('wc-click', () => {
    count++;
    if (clickCount) {
      clickCount.textContent = `Clicked ${count} times`;
    }
  });
}
