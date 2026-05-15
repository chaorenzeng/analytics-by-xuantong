# analytics-by-xuantong

简体中文 | [English](./README.en.md)

> 玄通数据追踪 SDK 封装库，同时支持浏览器端和 Node.js 服务端（Egg）环境。

官方 SDK 参考文档：https://yifants.feishu.cn/wiki/F0vdwTfdqiOXUzkP4uTcc8gbn9b（SDK 版本：5.3.4）

---

## 安装

```bash
npm install analytics-by-xuantong
```

---

## 引入玄通 SDK

本包提供两种方式引入玄通底层 JS：

### 方式一：使用内置 SDK（推荐，开箱即用）

包内已内置 `vendor/easdata.yifan.min.js`，无需额外下载。

**浏览器（HTML 模板中引入）：**

```html
<script src="node_modules/analytics-by-xuantong/vendor/easdata.yifan.min.js"></script>
```

**Node.js 服务端（Egg）：**

```javascript
const { registerSdkClass } = require('analytics-by-xuantong');
const EasAnalyticsAPI = require('analytics-by-xuantong/vendor/easdata.yifan.min.js');

registerSdkClass(EasAnalyticsAPI);
```

### 方式二：使用官方 CDN / 自行下载

手动将官方 JS 放到项目目录，在 HTML 模板中引入：

```html
<script src="/public/assets/js/easdata.yifan.min.js"></script>
```

---

## 快速开始

### 浏览器端（前端）

```typescript
import AnalyticsHelper, { AnalyticsConfig } from 'analytics-by-xuantong';

// 1. 初始化 SDK（创建实例）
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

// 2. 设置访客 ID（20-36 位字符，需在 start() 之前调用）
AnalyticsHelper.setVisitor('wed785sdf2354ds6d5we');

// 3. 设置账号 ID（>6 位字符，需在 start() 之前调用）
AnalyticsHelper.login('qk78cs88');

// 4. 设置超级属性（需在 start() 之前调用）
AnalyticsHelper.setSuperProperties({ channel: 'web', platform: 'pc' });

// 5. 启动 SDK
AnalyticsHelper.start();

// start() 之后即可正常发送事件
AnalyticsHelper.trackCustomEvent('app_launch');
AnalyticsHelper.trackPageView({ page_name: 'home' });
```

---

### Node.js 服务端（Egg）

**关键区别**：服务端环境没有 `window` 全局对象，需要通过 `registerSdkClass` 手动注入 `EasAnalyticsAPI` 构造函数。

```javascript
// app.js 或插件入口
const { registerSdkClass } = require('analytics-by-xuantong');

// 方式一：使用内置 SDK（推荐）
const EasAnalyticsAPI = require('analytics-by-xuantong/vendor/easdata.yifan.min.js');

// 方式二：自定义路径
// const EasAnalyticsAPI = require('./vendor/easdata.yifan.min.js');

// 注入构造函数（仅需调用一次）
registerSdkClass(EasAnalyticsAPI);
```

```javascript
// 业务代码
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

// 事件追踪
AnalyticsHelper.trackCustomEvent('user_pay', { order_id: 'xxx', amount: 100 });
```

---

## API 文档

### 初始化

#### `AnalyticsHelper.init(config?: AnalyticsConfig)`

使用提供的配置创建 SDK 实例。仅创建实例，不触发上报。需调用 `start()` 后才开始上报。

| 参数 | 类型 | 说明 |
|------|------|------|
| appId | string | 项目 APP ID |
| requestUrl | string | 上报地址（国内：`https://e5log1.fineboost.cn/track/h5/`） |
| regUrl | string | 注册地址（国内：`https://spatial.fineboost.cn/egs`） |
| fidUrl | string | FID 地址（国内：`https://epcfg.fineboost.cn/sapi/v5`） |
| pkgName | string | 包名（平台应用 ID） |
| currentVersion | string | 当前版本号 |
| store | string | 渠道平台（`wx`/`tt`/`mt`） |
| logShow | boolean | 是否打印日志，默认 false |
| cors | boolean | CORS 配置，默认 true |
| enable | boolean | 是否启用 SDK，默认 true |
| debug | boolean | 调试模式，默认 false |
| gettimeUrl | string | 服务器时间戳接口地址 |
| attrInfoUrl | string | 归因信息接口地址 |
| testMode | number | 测试模式（1 = 上报测试数据） |

#### `AnalyticsHelper.start()`

启动 SDK 并触发缓存事件的上报。**必须在 setVisitor/login/setSuperProperties 之后调用。**

#### `registerSdkClass(sdkClass)`

在 Node.js/服务端环境中注入 `EasAnalyticsAPI` 构造函数。**服务端使用必须调用此方法。**

---

### 用户身份

| 方法 | 说明 | 调用时机 |
|------|------|----------|
| `setVisitor(visitor)` | 设置访客 ID（20-36 位字符） | 在 `start()` 之前 |
| `login(userId)` | 设置账号 ID（>6 位字符） | 在 `start()` 之前 |
| `setOpenid(openid)` | 设置 OpenID | 在 `start()` 之前 |
| `logout()` | 退出登录 | 任意时刻 |

---

### 事件追踪

```typescript
// 自定义事件
AnalyticsHelper.trackCustomEvent('catch', { catch_name: 'Catch Event' });

// 页面浏览（自动填充 URL、标题等）
AnalyticsHelper.trackPageView({ page_name: 'goods_detail' });

// 点击事件
AnalyticsHelper.trackClick({
  element_id: 'btn_add_cart',
  element_text: 'Add to Cart',
  element_type: 'button',
});

// 电商事件
AnalyticsHelper.trackProductView({ product_id: 'p001', product_name: 'Product Name' });
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1 });
AnalyticsHelper.trackPurchase({ order_id: 'order_001', product_price: 99 });

// 支付事件
AnalyticsHelper.trackPayEvent(100, 1, 'sku_001', 'CNY', 'order_001', 1, 'Buy Gems', 'Alipay', 1);

// 广告加载事件
AnalyticsHelper.trackAdLoadEvent('max', 'placement_001', 'source_001', 'reward', 'csj');
```

---

### 用户属性

```typescript
// 覆盖写入（取最新值）
AnalyticsHelper.userSet({ last_login_time: new Date().toISOString() });

// 首次写入（不覆盖）
AnalyticsHelper.userSetOnce({ first_visit_time: new Date().toISOString() });

// 数值累加
AnalyticsHelper.userAdd({ total_pay_count: 1, total_pay_amount: 100 });

// 数组追加
AnalyticsHelper.userAppend({ visited_pages: ['home', 'detail'] });

// 数组去重追加
AnalyticsHelper.userUniqAppend({ tags: ['vip'] });

// 删除属性
AnalyticsHelper.userUnset('temp_field');
```

---

### 超级属性

```typescript
// 附加到每个事件（必须在 start() 之前调用）
AnalyticsHelper.setSuperProperties({
  channel: 'web',
  platform: 'pc',
  app_version: '1.0.0',
});
```

---

### 其他方法

```typescript
// 获取设备指纹 ID
const fid = AnalyticsHelper.getFid();

// 获取地域信息
const region = AnalyticsHelper.getRegion();

// 检查是否已初始化
const ready = AnalyticsHelper.isInitialized();
```

---

## 模块引入方式

```typescript
// 主入口（Analytics 类 + AnalyticsHelper + 所有类型）
import AnalyticsHelper, {
  registerSdkClass,
  AnalyticsConfig,
  EventProperties,
  PageViewProperties,
  ClickProperties,
  EcommerceProperties,
} from 'analytics-by-xuantong';

// Helper 子路径入口
import AnalyticsHelper, { registerSdkClass } from 'analytics-by-xuantong/helper';

// 仅引入类型
import type { AnalyticsConfig, EventProperties, UserProperties } from 'analytics-by-xuantong/types';
```

---

## 注意事项

1. **初始化顺序**：`init()` → `setVisitor()`/`login()` → `setSuperProperties()` → `start()`
2. **预初始化事件缓存**：`start()` 之前调用的 `track()` 会进入缓存队列，在 `start()` 时一起上报
3. **账号 ID 长度限制**：账号 ID 必须 > 6 个字符；访客 ID 必须为 20-36 个字符
4. **不要重复调用 init()**：多次调用 `init()` 会导致追踪数据异常
5. **服务端必须注入**：在服务端初始化前需先调用 `registerSdkClass(EasAnalyticsAPI)`

---

## 电商标准埋点方案（彩蛋）

> ⚠️ **注意**：此模块基于《标准埋点方案-电商》整理，是针对特定业务场景的定制化封装。由于业务差异，此方案不一定适用于所有项目，仅供有相同需求的同学参考。

`import { AnalyticsHelper, EcommerceEvent } from 'analytics-by-xuantong/helper';`

### 事件枚举 `EcommerceEvent`

| 常量 | 事件名 | 说明 |
|------|--------|------|
| `LAUNCH` | `launch` | 应用启动 |
| `USER_REGISTER` | `user_register` | 用户注册 |
| `USER_LOGIN` | `userlogin` | 用户登录 |
| `APP_END` | `eas_app_end` | 应用关闭 |
| `PAGE_VIEW` | `page_view` | 页面浏览 |
| `CLICK` | `click` | 元素点击 |
| `SCROLL` | `scroll` | 页面滚动 |
| `SHARE` | `share` | 分享 |
| `SEARCH` | `search` | 搜索 |
| `PRODUCT_EXPOSE` | `product_expose` | 商品曝光 |
| `PRODUCT_CLICK` | `product_click` | 商品点击 |
| `PRODUCT_DETAIL_VIEW` | `product_detail_view` | 商品详情页加载 |
| `PRODUCT_DETAIL_DURATION` | `product_detail_duration` | 商品详情页停留 |
| `ADD_TO_CART` | `add_to_cart` | 加入购物车 |
| `REMOVE_FROM_CART` | `remove_from_cart` | 移除购物车 |
| `CREATE_ORDER` | `create_order` | 提交订单 |
| `PAYMENT_SUCCESS` | `payment_success` | 支付成功 |
| `PAYMENT_FAILURE` | `payment_failure` | 支付失败 |
| `FAVORITE` | `favorite` | 收藏 |
| `ONE_CLICK_UPLOAD` | `one_click_upload` | 一键上传 |
| `PRODUCT_SHARE` | `product_share` | 分享商品 |
| `SUBMIT_REVIEW` | `submit_review` | 发表评价 |

### 追踪方法

```typescript
// 基础事件
AnalyticsHelper.trackLaunch();                    // 应用启动
AnalyticsHelper.trackUserRegister({ register_channel: 'wx' });  // 用户注册
AnalyticsHelper.trackUserLogin({ login_type: 'phone' });        // 用户登录
AnalyticsHelper.trackAppEnd({ exit_type: 'normal' });          // 应用关闭

// 行为路径
AnalyticsHelper.trackPageView({ page_name: 'homepage', page_url: '/', duration: 30 });
AnalyticsHelper.trackClick({ element_type: 'button', element_name: '立即购买' });
AnalyticsHelper.trackScroll({ scroll_depth: 50 });
AnalyticsHelper.trackShare({ share_target: 'wx', share_content: 'product_123' });
AnalyticsHelper.trackSearch({ search_keyword: '运动鞋', search_result_count: 100 });

// 商品流程
AnalyticsHelper.trackProductExpose({ product_id: 'p001', product_name: '运动鞋', price: 299, position: '0' });
AnalyticsHelper.trackProductClick({ product_id: 'p001', source: 'recommend' });
AnalyticsHelper.trackProductDetailView({ product_id: 'p001', stock_status: 'in_stock' });
AnalyticsHelper.trackProductDetailDuration({ product_id: 'p001', duration: 120, is_view_gallery: 'true' });
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1, sku_id: 'sku_red' });
AnalyticsHelper.trackRemoveFromCart({ product_id: 'p001', cart_total: 3 });
AnalyticsHelper.trackCreateOrder({ order_id: 'order_001', order_amount: 299 });
AnalyticsHelper.trackPaymentSuccess({ order_id: 'order_001', payment_amount: 299, payment_method: 'wechat' });
AnalyticsHelper.trackPaymentFailure({ order_id: 'order_001', fail_reason: '余额不足' });
AnalyticsHelper.trackFavorite({ product_id: 'p001', action: 'add' });
AnalyticsHelper.trackOneClickUpload({ ecommerce_platform: 'taobao', platform_type: 'domestic' });
AnalyticsHelper.trackProductShare({ product_id: 'p001', share_target: 'wechat_friend' });
AnalyticsHelper.trackSubmitReview({ product_id: 'p001', rating: 5, has_images: 'yes' });
```

### 枚举定义（参考）

枚举定义完整保留在源码中作为标准参考，方便查阅取值范围：

- `PageName` - 页面名称：`homepage` | `category` | `product_detail` | `search_result` | `cart` | `checkout` | `order_confirm` | `payment` | `order_list` | `user_center` | `coupon_center`
- `ElementType` - 元素类型：`button` | `link` | `image`
- `ShareTarget` - 分享目标：`wx` | `wb` | `qq_zone` | `qq_friend` | `link`
- `StockStatus` - 库存状态：`in_stock` | `out_of_stock` | `back_order`
- `RegisterChannel` - 注册渠道：`wx` | `qq` | `tb` | `phone`

> 💡 **提示**：参数类型已放开为 `string`，可直接传入新的枚举值，无需修改类型定义。
