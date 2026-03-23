/**
 * SolidJS 项目中使用 my-web-components 的示例
 * 
 * 安装方式:
 * npm install my-web-components
 * 或使用本地链接: npm link my-web-components
 */

// 在 SolidJS 项目的入口文件（如 main.tsx 或 index.tsx）中导入
import 'my-web-components';

// 可选：导入类型定义
import type { ButtonProps, ButtonType } from 'my-web-components';

// 在组件中使用 Web Component
import { createSignal, onMount } from 'solid-js';

function App() {
  const [count, setCount] = createSignal(0);
  const [buttonType, setButtonType] = createSignal<ButtonType>('primary');
  const [isDisabled, setIsDisabled] = createSignal(false);

  onMount(() => {
    // 组件挂载后可以通过 JS API 控制
    const button = document.getElementById('my-button-id');
    if (button) {
      // 通过属性 API 控制
      (button as any).onClick = () => {
        console.log('Button clicked!');
      };
    }
  });

  const handleButtonClick = () => {
    setCount(prev => prev + 1);
  };

  return (
    <div>
      <h1>SolidJS + Web Component Example</h1>
      
      {/* 直接在 JSX 中使用自定义元素 */}
      <my-button 
        type="primary"
        onClick={handleButtonClick}
      >
        Click Count: {count()}
      </my-button>

      {/* 不同类型的按钮 */}
      <my-button type="secondary">Secondary</my-button>
      <my-button type="outline">Outline</my-button>
      <my-button type="text">Text</my-button>

      {/* 禁用状态 */}
      <my-button type="primary" disabled>Disabled</my-button>

      {/* 动态控制 */}
      <my-button 
        type={buttonType()}
        disabled={isDisabled()}
      >
        Dynamic Button
      </my-button>
    </div>
  );
}

export default App;
