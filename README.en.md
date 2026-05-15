# analytics-by-xuantong

[简体中文](./README.md) | English

> A wrapper SDK for Xuantong (玄通) data tracking, supporting both browser and Node.js server-side (egg) environments.

Official SDK reference: https://yifants.feishu.cn/wiki/F0vdwTfdqiOXUzkP4uTcc8gbn9b (SDK Version: 5.3.4)

---

## Installation

```bash
npm install analytics-by-xuantong
```

---

## Including the Xuantong SDK

Two options for including the underlying Xuantong JS:

### Option 1: Use the bundled SDK (recommended, zero config)

This package ships with `vendor/easdata.yifan.min.js`. No extra download needed.

**Browser (HTML template):**

```html
<script src="node_modules/analytics-by-xuantong/vendor/easdata.yifan.min.js"></script>
```

**Node.js server (Egg):**

```javascript
const { registerSdkClass } = require('analytics-by-xuantong');
const EasAnalyticsAPI = require('analytics-by-xuantong/vendor/easdata.yifan.min.js');

registerSdkClass(EasAnalyticsAPI);
```

### Option 2: Use the official CDN / bring your own

Include the official JS manually in your HTML template:

```html
<script src="/public/assets/js/easdata.yifan.min.js"></script>
```

---

## Quick Start

### Browser (Frontend)

```typescript
import AnalyticsHelper, { AnalyticsConfig } from 'analytics-by-xuantong';

// 1. Initialize SDK (create instance)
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

// 2. Set visitor ID (20-36 chars, must be before start())
AnalyticsHelper.setVisitor('wed785sdf2354ds6d5we');

// 3. Set account ID (>6 chars, must be before start())
AnalyticsHelper.login('qk78cs88');

// 4. Set super properties (must be before start())
AnalyticsHelper.setSuperProperties({ channel: 'web', platform: 'pc' });

// 5. Start SDK
AnalyticsHelper.start();

// Send events normally after start()
AnalyticsHelper.trackCustomEvent('app_launch');
AnalyticsHelper.trackPageView({ page_name: 'home' });
```

---

### Node.js Server (Egg)

**Key difference**: Server environments don't have a `window` global object. You must manually inject the `EasAnalyticsAPI` constructor via `registerSdkClass`.

```javascript
// app.js or plugin entry
const { registerSdkClass } = require('analytics-by-xuantong');

// Option 1: use bundled SDK (recommended)
const EasAnalyticsAPI = require('analytics-by-xuantong/vendor/easdata.yifan.min.js');

// Option 2: custom path
// const EasAnalyticsAPI = require('./vendor/easdata.yifan.min.js');

// Inject constructor (only once)
registerSdkClass(EasAnalyticsAPI);
```

```javascript
// Business code
import AnalyticsHelper from 'analytics-by-xuantong/helper';

AnalyticsHelper.init({
  appId: 'your_app_id',
  requestUrl: 'https://e5log1.fineboost.cn/track/h5/',
  regUrl: 'https://spatial.fineboost.cn/egs',
  fidUrl: 'https://epcfg.fineboost.cn/sapi/v5',
  pkgName: 'com.xxx.xxx',
  currentVersion: '1.0.0',
  store: 'wx',
  cors: true,
});
AnalyticsHelper.start();

// Track events
AnalyticsHelper.trackCustomEvent('user_pay', { order_id: 'xxx', amount: 100 });
```

---

## API Reference

### Initialization

#### `AnalyticsHelper.init(config?: AnalyticsConfig)`

Creates an SDK instance with the provided config. Only creates the instance, does not trigger reporting. Call `start()` to begin.

| Parameter | Type | Description |
|-----------|------|-------------|
| appId | string | Project APP ID |
| requestUrl | string | Report endpoint (CN: `https://e5log1.fineboost.cn/track/h5/`) |
| regUrl | string | Reg endpoint (CN: `https://spatial.fineboost.cn/egs`) |
| fidUrl | string | FID endpoint (CN: `https://epcfg.fineboost.cn/sapi/v5`) |
| pkgName | string | Package name (platform app ID) |
| currentVersion | string | Current version |
| store | string | Distribution store (`wx`/`tt`/`mt`) |
| logShow | boolean | Enable log output, default false |
| cors | boolean | CORS config, default true |
| enable | boolean | Enable SDK, default true |
| debug | boolean | Debug mode, default false |
| gettimeUrl | string | Server timestamp endpoint |
| attrInfoUrl | string | Attribution info endpoint |
| testMode | number | Test mode (1=report test data) |

#### `AnalyticsHelper.start()`

Starts the SDK and triggers reporting of cached events. **Must be called after setVisitor/login/setSuperProperties.**

#### `registerSdkClass(sdkClass)`

Injects the `EasAnalyticsAPI` constructor in Node.js/server environments. **Required for server-side usage.**

---

### User Identity

| Method | Description | When to Call |
|--------|-------------|--------------|
| `setVisitor(visitor)` | Set visitor ID (20-36 chars) | Before `start()` |
| `login(userId)` | Set account ID (>6 chars) | Before `start()` |
| `setOpenid(openid)` | Set OpenID | Before `start()` |
| `logout()` | Log out user | Anytime |

---

### Event Tracking

```typescript
// Custom event
AnalyticsHelper.trackCustomEvent('catch', { catch_name: 'Catch Event' });

// Page view (auto-fills URL, title, etc.)
AnalyticsHelper.trackPageView({ page_name: 'goods_detail' });

// Click event
AnalyticsHelper.trackClick({
  element_id: 'btn_add_cart',
  element_text: 'Add to Cart',
  element_type: 'button',
});

// E-commerce events
AnalyticsHelper.trackProductView({ product_id: 'p001', product_name: 'Product Name' });
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1 });
AnalyticsHelper.trackPurchase({ order_id: 'order_001', product_price: 99 });

// Payment event
AnalyticsHelper.trackPayEvent(100, 1, 'sku_001', 'CNY', 'order_001', 1, 'Buy Gems', 'Alipay', 1);

// Ad load event
AnalyticsHelper.trackAdLoadEvent('max', 'placement_001', 'source_001', 'reward', 'csj');
```

---

### User Properties

```typescript
// Overwrite (latest value)
AnalyticsHelper.userSet({ last_login_time: new Date().toISOString() });

// Set once (no overwrite)
AnalyticsHelper.userSetOnce({ first_visit_time: new Date().toISOString() });

// Numeric increment
AnalyticsHelper.userAdd({ total_pay_count: 1, total_pay_amount: 100 });

// Array append
AnalyticsHelper.userAppend({ visited_pages: ['home', 'detail'] });

// Array unique append
AnalyticsHelper.userUniqAppend({ tags: ['vip'] });

// Delete property
AnalyticsHelper.userUnset('temp_field');
```

---

### Super Properties

```typescript
// Attached to every event (must be called before start())
AnalyticsHelper.setSuperProperties({
  channel: 'web',
  platform: 'pc',
  app_version: '1.0.0',
});
```

---

### Others

```typescript
// Get device fingerprint ID
const fid = AnalyticsHelper.getFid();

// Get region
const region = AnalyticsHelper.getRegion();

// Check if initialized
const ready = AnalyticsHelper.isInitialized();
```

---

## Module Imports

```typescript
// Main entry (Analytics class + AnalyticsHelper + all types)
import AnalyticsHelper, {
  registerSdkClass,
  AnalyticsConfig,
  EventProperties,
  PageViewProperties,
  ClickProperties,
  EcommerceProperties,
} from 'analytics-by-xuantong';

// Helper sub-path entry
import AnalyticsHelper, { registerSdkClass } from 'analytics-by-xuantong/helper';

// Types only
import type { AnalyticsConfig, EventProperties, UserProperties } from 'analytics-by-xuantong/types';
```

---

## Notes

1. **Initialization order**: `init()` → `setVisitor()`/`login()` → `setSuperProperties()` → `start()`
2. **Pre-init tracking**: `track()` calls before `start()` go into a cache queue and report together when `start()` is called
3. **Account ID length**: Account ID must be > 6 chars; Visitor ID must be 20-36 chars
4. **Don't call init() twice**: Calling `init()` multiple times causes tracking data anomalies
5. **Server injection required**: Call `registerSdkClass(EasAnalyticsAPI)` before initializing on server-side

---

## E-commerce Standard Tracking (Bonus)

> ⚠️ **Note**: This module is based on the "Standard E-commerce Tracking Plan" and is a customized encapsulation for specific business scenarios. Due to business differences, this plan may not be suitable for all projects. It is provided for reference only for developers with similar needs.

`import { AnalyticsHelper, EcommerceEvent } from 'analytics-by-xuantong/helper';`

### Event Enum `EcommerceEvent`

| Constant | Event Name | Description |
|----------|------------|-------------|
| `LAUNCH` | `launch` | App launch |
| `USER_REGISTER` | `user_register` | User registration |
| `USER_LOGIN` | `userlogin` | User login |
| `APP_END` | `eas_app_end` | App end |
| `PAGE_VIEW` | `page_view` | Page view |
| `CLICK` | `click` | Element click |
| `SCROLL` | `scroll` | Page scroll |
| `SHARE` | `share` | Share |
| `SEARCH` | `search` | Search |
| `PRODUCT_EXPOSE` | `product_expose` | Product exposure |
| `PRODUCT_CLICK` | `product_click` | Product click |
| `PRODUCT_DETAIL_VIEW` | `product_detail_view` | Product detail view |
| `PRODUCT_DETAIL_DURATION` | `product_detail_duration` | Product detail duration |
| `ADD_TO_CART` | `add_to_cart` | Add to cart |
| `REMOVE_FROM_CART` | `remove_from_cart` | Remove from cart |
| `CREATE_ORDER` | `create_order` | Create order |
| `PAYMENT_SUCCESS` | `payment_success` | Payment success |
| `PAYMENT_FAILURE` | `payment_failure` | Payment failure |
| `FAVORITE` | `favorite` | Favorite |
| `ONE_CLICK_UPLOAD` | `one_click_upload` | One-click upload |
| `PRODUCT_SHARE` | `product_share` | Product share |
| `SUBMIT_REVIEW` | `submit_review` | Submit review |

### Tracking Methods

```typescript
// Basic events
AnalyticsHelper.trackLaunch();                    // App launch
AnalyticsHelper.trackUserRegister({ register_channel: 'wx' });  // User registration
AnalyticsHelper.trackUserLogin({ login_type: 'phone' });        // User login
AnalyticsHelper.trackAppEnd({ exit_type: 'normal' });          // App end

// Behavior tracking
AnalyticsHelper.trackPageView({ page_name: 'homepage', page_url: '/', duration: 30 });
AnalyticsHelper.trackClick({ element_type: 'button', element_name: 'Buy Now' });
AnalyticsHelper.trackScroll({ scroll_depth: 50 });
AnalyticsHelper.trackShare({ share_target: 'wx', share_content: 'product_123' });
AnalyticsHelper.trackSearch({ search_keyword: 'sneakers', search_result_count: 100 });

// E-commerce flow
AnalyticsHelper.trackProductExpose({ product_id: 'p001', product_name: 'Sneakers', price: 299, position: '0' });
AnalyticsHelper.trackProductClick({ product_id: 'p001', source: 'recommend' });
AnalyticsHelper.trackProductDetailView({ product_id: 'p001', stock_status: 'in_stock' });
AnalyticsHelper.trackProductDetailDuration({ product_id: 'p001', duration: 120, is_view_gallery: 'true' });
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1, sku_id: 'sku_red' });
AnalyticsHelper.trackRemoveFromCart({ product_id: 'p001', cart_total: 3 });
AnalyticsHelper.trackCreateOrder({ order_id: 'order_001', order_amount: 299 });
AnalyticsHelper.trackPaymentSuccess({ order_id: 'order_001', payment_amount: 299, payment_method: 'wechat' });
AnalyticsHelper.trackPaymentFailure({ order_id: 'order_001', fail_reason: 'Insufficient balance' });
AnalyticsHelper.trackFavorite({ product_id: 'p001', action: 'add' });
AnalyticsHelper.trackOneClickUpload({ ecommerce_platform: 'taobao', platform_type: 'domestic' });
AnalyticsHelper.trackProductShare({ product_id: 'p001', share_target: 'wechat_friend' });
AnalyticsHelper.trackSubmitReview({ product_id: 'p001', rating: 5, has_images: 'yes' });
```

### Enum Definitions (Reference)

Enum definitions are preserved in the source code as standard references:

- `PageName` - Page names: `homepage` | `category` | `product_detail` | `search_result` | `cart` | `checkout` | `order_confirm` | `payment` | `order_list` | `user_center` | `coupon_center`
- `ElementType` - Element types: `button` | `link` | `image`
- `ShareTarget` - Share targets: `wx` | `wb` | `qq_zone` | `qq_friend` | `link`
- `StockStatus` - Stock status: `in_stock` | `out_of_stock` | `back_order`
- `RegisterChannel` - Register channels: `wx` | `qq` | `tb` | `phone`

> 💡 **Tip**: Parameter types are relaxed to `string`. You can pass new enum values directly without modifying the type definitions.
