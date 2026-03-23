import { createSignal, onMount } from 'solid-js'
import { defineWcButton } from '@lucas/wc-ui-lib'
import './App.css'

// Register Web Component
defineWcButton()

function App() {
  const [count, setCount] = createSignal(0)
  const [clickMsg, setClickMsg] = createSignal('')

  onMount(() => {
    // Add event listener for wc-button click
    const btn = document.querySelector('#wc-click-btn')
    btn?.addEventListener('wc-click', () => {
      setClickMsg(`Web Component Button clicked at ${new Date().toLocaleTimeString()}`)
    })
  })

  return (
    <div style={{ padding: '20px', 'font-family': 'system-ui, sans-serif' }}>
      <h1>SolidJS + Web Component Integration Test</h1>
      
      <section style={{ 'margin-bottom': '24px' }}>
        <h2>Native SolidJS Button</h2>
        <button onClick={() => setCount(c => c + 1)}>
          Solid Count: {count()}
        </button>
      </section>

      <section style={{ 'margin-bottom': '24px' }}>
        <h2>Web Component Buttons (from @lucas/wc-ui-lib)</h2>
        <div style={{ display: 'flex', gap: '12px', 'flex-wrap': 'wrap' }}>
          <wc-button type="default">Default</wc-button>
          <wc-button type="primary">Primary</wc-button>
          <wc-button type="dashed">Dashed</wc-button>
          <wc-button type="link">Link</wc-button>
          <wc-button type="text">Text</wc-button>
        </div>
      </section>

      <section style={{ 'margin-bottom': '24px' }}>
        <h2>Sizes</h2>
        <div style={{ display: 'flex', gap: '12px', 'align-items': 'center' }}>
          <wc-button type="primary" size="small">Small</wc-button>
          <wc-button type="primary" size="middle">Middle</wc-button>
          <wc-button type="primary" size="large">Large</wc-button>
        </div>
      </section>

      <section style={{ 'margin-bottom': '24px' }}>
        <h2>Disabled State</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <wc-button type="primary" disabled>Disabled Primary</wc-button>
          <wc-button type="default" disabled>Disabled Default</wc-button>
        </div>
      </section>

      <section style={{ 'margin-bottom': '24px' }}>
        <h2>Event Handling</h2>
        <div style={{ display: 'flex', gap: '12px', 'align-items': 'center' }}>
          <wc-button type="primary" id="wc-click-btn">
            Click Me!
          </wc-button>
          <span>{clickMsg()}</span>
        </div>
      </section>

      <section>
        <h2>Integration Status</h2>
        <p style={{ color: 'green' }}>✅ Web Component successfully integrated with SolidJS!</p>
      </section>
    </div>
  )
}

export default App
