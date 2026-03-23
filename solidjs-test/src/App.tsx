import { createSignal } from 'solid-js';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'wc-button': {
        type?: 'primary' | 'secondary' | 'danger' | 'default';
        size?: 'small' | 'medium' | 'large';
        disabled?: boolean;
        onWcclick?: (e: CustomEvent<{ originalEvent: MouseEvent }>) => void;
        children?: JSX.Element;
      };
    }
  }
}

function App() {
  const [clickCount, setClickCount] = createSignal(0);

  const handleClick = (e: CustomEvent<{ originalEvent: MouseEvent }>) => {
    setClickCount(prev => prev + 1);
    console.log('Button clicked!', e.detail);
  };

  return (
    <div style={{ padding: '20px', 'font-family': 'sans-serif' }}>
      <h1>Web Component Button Test in SolidJS</h1>
      <p>Click count: {clickCount()}</p>
      
      <div style={{ display: 'flex', gap: '10px', 'flex-wrap': 'wrap', 'margin-top': '20px' }}>
        <wc-button type="primary" onWcclick={handleClick}>
          Primary Button
        </wc-button>
        
        <wc-button type="secondary" onWcclick={handleClick}>
          Secondary Button
        </wc-button>
        
        <wc-button type="danger" onWcclick={handleClick}>
          Danger Button
        </wc-button>
        
        <wc-button type="default" onWcclick={handleClick}>
          Default Button
        </wc-button>
      </div>
      
      <div style={{ display: 'flex', gap: '10px', 'flex-wrap': 'wrap', 'margin-top': '20px' }}>
        <wc-button type="primary" size="small" onWcclick={handleClick}>
          Small
        </wc-button>
        
        <wc-button type="primary" size="medium" onWcclick={handleClick}>
          Medium
        </wc-button>
        
        <wc-button type="primary" size="large" onWcclick={handleClick}>
          Large
        </wc-button>
      </div>
      
      <div style={{ display: 'flex', gap: '10px', 'flex-wrap': 'wrap', 'margin-top': '20px' }}>
        <wc-button type="primary" disabled={true}>
          Disabled Primary
        </wc-button>
        
        <wc-button type="danger" disabled={true}>
          Disabled Danger
        </wc-button>
      </div>
    </div>
  );
}

export default App;
