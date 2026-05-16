# React 使用示例

> 基于 `analytics-by-xuantong` 的 React 集成示例

## 目录

| 文件 | 说明 |
|------|------|
| [01-class-component.tsx](./01-class-component.tsx) | React 类组件写法 |
| [02-function-component.tsx](./02-function-component.tsx) | React 函数组件（Hooks 封装） |
| [03-with-context.tsx](./03-with-context.tsx) | React Context 完整封装 |

## 快速使用

```tsx
// 1. 安装
npm install analytics-by-xuantong

// 2. 在入口初始化（App.tsx）
import { AnalyticsProvider } from 'analytics-by-xuantong/examples/react/03-with-context';

function App() {
  return (
    <AnalyticsProvider
      config={{
        appId: 'your_app_id',
        requestUrl: 'https://e5log1.fineboost.cn/track/h5/',
        regUrl: 'https://spatial.fineboost.cn/egs',
        fidUrl: 'https://epcfg.fineboost.cn/sapi/v5',
        pkgName: 'com.xxx.xxx',
        currentVersion: '1.0.0',
      }}
    >
      <YourApp />
    </AnalyticsProvider>
  );
}

// 3. 在组件中使用
import { useAnalytics } from 'analytics-by-xuantong/examples/react/03-with-context';

function ProductCard({ productId }) {
  const { trackProductClick } = useAnalytics();

  return <button onClick={() => trackProductClick(productId)}>查看详情</button>;
}
```

## 推荐写法

| 场景 | 推荐方式 |
|------|----------|
| 新项目 / 函数组件 | `useAnalytics()` Hook |
| 类组件改造 | `analyticsHelper` 实例直接引用 |
| 统一封装需求 | `AnalyticsProvider` + Context |
