# @lucas/wc-ui-lib

Web Component UI Library built with Vite + TypeScript

## Installation

```bash
npm install @lucas/wc-ui-lib
```

## Usage

### Import and Register Components

```typescript
import { defineWcButton } from '@lucas/wc-ui-lib';

// Register the component
defineWcButton();
```

### Use in HTML

```html
<!-- Default button -->
<wc-button>Click me</wc-button>

<!-- Primary button -->
<wc-button type="primary">Primary</wc-button>

<!-- Different sizes -->
<wc-button type="primary" size="small">Small</wc-button>
<wc-button type="primary" size="large">Large</wc-button>

<!-- Disabled state -->
<wc-button type="primary" disabled>Disabled</wc-button>
```

### Handle Events

```javascript
document.querySelector('wc-button').addEventListener('wc-click', (e) => {
  console.log('Button clicked!', e.detail);
});
```

## Button Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | 'default' \| 'primary' \| 'dashed' \| 'link' \| 'text' | 'default' | Button type |
| size | 'small' \| 'middle' \| 'large' | 'middle' | Button size |
| disabled | boolean | false | Disable the button |

## License

MIT
