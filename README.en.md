<h1 align="center">analytics-by-xuantong</h1>

<p align="center">A wrapper SDK for Xuantong data tracking, supporting browser and Node.js (Egg) environments</p>

<p align="center">
  <a href="./README.md">简体中文</a> · <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/analytics-by-xuantong">
    <img src="https://img.shields.io/npm/v/analytics-by-xuantong?style=flat-square" alt="npm">
  </a>
  <a href="https://www.npmjs.com/package/analytics-by-xuantong">
    <img src="https://img.shields.io/npm/dm/analytics-by-xuantong?style=flat-square" alt="npm">
  </a>
  <img src="https://img.shields.io/node/v/analytics-by-xuantong?style=flat-square" alt="node">
  <img src="https://img.shields.io/badge/SDK-v5.3.4-blue?style=flat-square" alt="SDK">
</p>

---

## Installation

```bash
npm install analytics-by-xuantong
```

## Quick Start

### Browser

```typescript
import AnalyticsHelper from 'analytics-by-xuantong';

// Initialize
AnalyticsHelper.init({
  appId: 'your_app_id',
  requestUrl: 'https://e5log1.fineboost.cn/track/h5/',
  regUrl: 'https://spatial.fineboost.cn/egs',
  fidUrl: 'https://epcfg.fineboost.cn/sapi/v5',
  pkgName: 'com.xxx.xxx',
  currentVersion: '1.0.0',
  store: 'wx',
  cors: true,
  enable: true,
});

// Optional: Set user identity
AnalyticsHelper.setVisitor('visitor_id_20_36_chars');  // before start()
AnalyticsHelper.login('user_id');                      // before start()

// Start
AnalyticsHelper.start();

// Track events
AnalyticsHelper.trackPageView({ page_name: 'home' });
AnalyticsHelper.trackCustomEvent('app_launch');
```

### Node.js Server (Egg)

Server environments need to inject the SDK first:

```javascript
// app.js or plugin entry
const { registerSdkClass } = require('analytics-by-xuantong');
const EasAnalyticsAPI = require('analytics-by-xuantong/vendor/easdata.yifan.min.js');

registerSdkClass(EasAnalyticsAPI);  // only once
```

```typescript
// Business code
import AnalyticsHelper from 'analytics-by-xuantong/helper';

AnalyticsHelper.init({ /* config */ });
AnalyticsHelper.start();

AnalyticsHelper.trackCustomEvent('server_event', { key: 'value' });
```

## Including SDK

This package includes `vendor/easdata.yifan.min.js` out of the box. To include manually:

```html
<!-- Browser -->
<script src="node_modules/analytics-by-xuantong/vendor/easdata.yifan.min.js"></script>

<!-- Or use CDN -->
<script src="https://your-cdn.com/easdata.yifan.min.js"></script>
```

## API Overview

### Initialization

| Method | Description |
|--------|-------------|
| `init(config)` | Create SDK instance |
| `start()` | Start and report cached events |
| `registerSdkClass(SdkClass)` | Server injection (Node.js only) |

### User Identity

| Method | Description |
|--------|-------------|
| `setVisitor(id)` | Visitor ID (20-36 chars) |
| `login(id)` | Account ID (>6 chars) |
| `setOpenid(id)` | OpenID |
| `logout()` | Log out |

### Event Tracking

```typescript
// Page view
AnalyticsHelper.trackPageView({ page_name: 'goods_detail', page_url: '/product/123' });

// Click event
AnalyticsHelper.trackClick({ element_id: 'btn_add_cart', element_type: 'button' });

// E-commerce events
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1 });
AnalyticsHelper.trackPurchase({ order_id: 'order_001', amount: 299 });

// Payment event
AnalyticsHelper.trackPayEvent(100, 1, 'sku_001', 'CNY', 'order_001', 1, 'Buy', 'Alipay', 1);

// Custom event
AnalyticsHelper.trackCustomEvent('custom_name', { key: 'value' });
```

### User Properties

```typescript
AnalyticsHelper.userSet({ last_login_time: '2024-01-01' });     // overwrite
AnalyticsHelper.userSetOnce({ first_visit: '2024-01-01' });    // first set
AnalyticsHelper.userAdd({ total_pay: 1 });                       // increment
AnalyticsHelper.userAppend({ tags: ['vip'] });                   // append
AnalyticsHelper.userUnset('temp_field');                         // delete
```

### Super Properties

```typescript
// Attached to every event (must be before start())
AnalyticsHelper.setSuperProperties({
  channel: 'web',
  platform: 'pc',
});
```

### Utilities

```typescript
const fid = AnalyticsHelper.getFid();        // Device fingerprint
const region = AnalyticsHelper.getRegion();  // Region
const ready = AnalyticsHelper.isInitialized(); // Init status
```

## Module Imports

```typescript
// Main entry
import AnalyticsHelper, { AnalyticsConfig } from 'analytics-by-xuantong';

// Helper (includes e-commerce tracking)
import AnalyticsHelper, { EcommerceEvent } from 'analytics-by-xuantong/helper';

// Types only
import type { AnalyticsConfig, EventProperties } from 'analytics-by-xuantong/types';
```

## React Usage Examples

<details>
<summary>View React usage examples</summary>

### Functional Components (Hooks)

```tsx
import { useEffect } from 'react';
import AnalyticsHelper, { EcommerceEvent } from 'analytics-by-xuantong';

// Page view
function ProductListPage() {
  useEffect(() => {
    AnalyticsHelper.track(EcommerceEvent.PAGE_VIEW, { page_name: 'product_list' });
  }, []);

  return <div>Product List</div>;
}

// Product expose
function ProductCard({ productId, price }: { productId: string; price: number }) {
  useEffect(() => {
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_EXPOSE, {
      product_id: productId,
      price,
      position: '0',
    });
  }, [productId]);

  const handleAddToCart = () => {
    AnalyticsHelper.track(EcommerceEvent.ADD_TO_CART, {
      product_id: productId,
      quantity: 1,
      price,
    });
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
}
```

### With Context

```tsx
// Provider wrapper
import { createContext, useContext } from 'react';
import AnalyticsHelper from 'analytics-by-xuantong';

const AnalyticsContext = createContext({ track: AnalyticsHelper.track });

function AnalyticsProvider({ children, config, userId }) {
  useEffect(() => {
    AnalyticsHelper.init(config);
    if (userId) AnalyticsHelper.login(userId);
    AnalyticsHelper.start();
  }, []);

  return (
    <AnalyticsContext.Provider value={{ track: AnalyticsHelper.track }}>
      {children}
    </AnalyticsContext.Provider>
  );
}

// Component usage
function ProductCard({ productId }) {
  const { track } = useContext(AnalyticsContext);

  return (
    <button onClick={() => track(EcommerceEvent.PRODUCT_CLICK, { product_id: productId })}>
      Click
    </button>
  );
}

// Class component usage (direct reference to instantiated singleton)
import { analyticsHelper } from './03-with-context';

class ProductCardClass extends Component {
  componentDidMount() {
    analyticsHelper.track(EcommerceEvent.PRODUCT_EXPOSE, {
      product_id: this.props.productId,
    });
  }

  handleClick = () => {
    analyticsHelper.track(EcommerceEvent.PRODUCT_CLICK, {
      product_id: this.props.productId,
    });
  };
}
```

> More examples: [examples/react/](./examples/react/)

</details>

## Init Order

```
init() → setVisitor() / login() → setSuperProperties() → start()
```

> **Note**: Events tracked before `start()` are cached and reported together when `start()` is called.

## Appendix: E-commerce Tracking Extension

> `import { AnalyticsHelper, EcommerceEvent } from 'analytics-by-xuantong/helper';`

This module is based on the "Standard E-commerce Tracking Plan" and is suitable for projects with similar business scenarios.

### Event Enum

| Constant | Event | Description |
|----------|-------|-------------|
| `EcommerceEvent.LAUNCH` | `launch` | App launch |
| `EcommerceEvent.USER_REGISTER` | `user_register` | Registration |
| `EcommerceEvent.USER_LOGIN` | `userlogin` | Login |
| `EcommerceEvent.PAGE_VIEW` | `page_view` | Page view |
| `EcommerceEvent.PRODUCT_CLICK` | `product_click` | Product click |
| `EcommerceEvent.ADD_TO_CART` | `add_to_cart` | Add to cart |
| `EcommerceEvent.CREATE_ORDER` | `create_order` | Create order |
| `EcommerceEvent.PAYMENT_SUCCESS` | `payment_success` | Payment success |
| `EcommerceEvent.PAYMENT_FAILURE` | `payment_failure` | Payment failure |

See [src/helper.ts](./src/helper.ts) for the full event list.

### Usage Example

```typescript
// Basic events
AnalyticsHelper.trackLaunch();
AnalyticsHelper.trackUserRegister({ register_channel: 'wx' });
AnalyticsHelper.trackUserLogin({ login_type: 'phone' });

// Product flow
AnalyticsHelper.trackProductExpose({ product_id: 'p001', price: 299, position: '0' });
AnalyticsHelper.trackProductClick({ product_id: 'p001', source: 'recommend' });
AnalyticsHelper.trackProductDetailView({ product_id: 'p001', stock_status: 'in_stock' });
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1 });
AnalyticsHelper.trackCreateOrder({ order_id: 'order_001', order_amount: 299 });
AnalyticsHelper.trackPaymentSuccess({ order_id: 'order_001', payment_amount: 299 });
```

### Enum Reference

Type definitions include enum constants for reference: `PageName`, `ElementType`, `ShareTarget`, `StockStatus`, etc. Parameter types are relaxed to `string`, allowing new values.

---

Official SDK docs: https://yifants.feishu.cn/wiki/F0vdwTfdqiOXUzkP4uTcc8gbn9b
