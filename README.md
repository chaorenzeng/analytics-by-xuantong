# analytics-by-xuantong

> 玄通数据埋点 SDK 封装，支持浏览器端与 Node.js 服务端（egg 项目）两端使用。

官方文档参考：https://yifants.feishu.cn/wiki/F0vdwTfdqiOXUzkP4uTcc8gbn9b（SDK 版本：5.3.4）

---

## 安装

```bash
npm install analytics-by-xuantong
```

---

## 快速开始

### 浏览器端（前端页面）

在 HTML 模板中先引入玄通官方 SDK：

```html
<script src="/public/assets/js/easdata.yifan.min.js"></script>
```

然后在代码中使用：

```typescript
import AnalyticsHelper from 'analytics-by-xuantong/helper';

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

// 2. 设置访客ID（长度20-36位，必须在 start() 之前）
AnalyticsHelper.setVisitor('wed785sdf2354ds6d5we');

// 3. 设置账户ID（长度大于6位，必须在 start() 之前）
AnalyticsHelper.login('qk78cs88');

// 4. 设置公共属性（必须在 start() 之前）
AnalyticsHelper.setSuperProperties({ channel: 'web', platform: 'pc' });

// 5. 启动 SDK
AnalyticsHelper.start();

// 之后正常发送事件
AnalyticsHelper.trackCustomEvent('app_launch');
AnalyticsHelper.trackPageView({ page_name: 'home' });
```

---

### Node.js 服务端（egg 项目）

**关键区别**：服务端没有 `window` 全局对象，需要手动通过 `registerSdkClass` 注入 `EasAnalyticsAPI` 构造函数。

```javascript
// app.js 或插件入口
const { registerSdkClass } = require('analytics-by-xuantong');
const EasAnalyticsAPI = require('./vendor/easdata.yifan.min.js'); // 你的 SDK 路径

// 注入构造函数（仅需一次）
registerSdkClass(EasAnalyticsAPI);
```

```javascript
// 业务代码
const { AnalyticsHelper } = require('analytics-by-xuantong/helper');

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

// 上报事件
AnalyticsHelper.trackCustomEvent('user_pay', { order_id: 'xxx', amount: 100 });
```

---

## API 文档

### 初始化相关

#### `AnalyticsHelper.init(config: AnalyticsConfig)`

创建 SDK 实例，传入配置参数。仅创建实例，不触发上报，需调用 `start()` 启动。

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| appId | string | ✅ | 项目 APP ID |
| requestUrl | string | ✅ | 上报地址（国内：`https://e5log1.fineboost.cn/track/h5/`） |
| regUrl | string | ✅ | reg 地址（国内：`https://spatial.fineboost.cn/egs`） |
| fidUrl | string | ✅ | fid 地址（国内：`https://epcfg.fineboost.cn/sapi/v5`） |
| pkgName | string | ✅ | 包名（平台应用id） |
| currentVersion | string | ✅ | 当前版本号 |
| store | string | ✅ | 投放市场（`wx`/`tt`/`mt`） |
| logShow | boolean | ❌ | 是否打印日志，默认 false |
| cors | boolean | ❌ | 跨域配置，默认 true |
| enable | boolean | ❌ | 是否启用，默认 true |
| debug | boolean | ❌ | 调试模式，默认 false |
| gettimeUrl | string | ❌ | 获取服务器时间戳地址 |
| attrInfoUrl | string | ❌ | 方投归因信息地址 |
| testMode | number | ❌ | 测试模式（1=上报测试数据） |

#### `AnalyticsHelper.start()`

启动 SDK，触发缓存队列事件上报。**必须在 setVisitor/login/setSuperProperties 之后调用**。

#### `registerSdkClass(sdkClass)`

在 Node.js/服务端环境注入 `EasAnalyticsAPI` 构造函数。**服务端使用必须调用**。

---

### 用户相关

| 方法 | 说明 | 调用时机 |
|------|------|----------|
| `setVisitor(visitor)` | 设置访客ID（20-36位） | `start()` 之前 |
| `login(userId)` | 设置账户ID（大于6位） | `start()` 之前 |
| `setOpenid(openid)` | 设置 OpenID | `start()` 之前 |
| `logout()` | 用户登出 | 任意时机 |

---

### 事件追踪

```typescript
// 自定义事件
AnalyticsHelper.trackCustomEvent('catch', { catch_name: '抓住' });

// 页面浏览（自动填充 URL、标题等）
AnalyticsHelper.trackPageView({ page_name: 'goods_detail' });

// 点击事件
AnalyticsHelper.trackClick({
  element_id: 'btn_add_cart',
  element_text: '加入购物车',
  element_type: 'button',
});

// 电商事件
AnalyticsHelper.trackProductView({ product_id: 'p001', product_name: '商品名' });
AnalyticsHelper.trackAddToCart({ product_id: 'p001', quantity: 1 });
AnalyticsHelper.trackPurchase({ order_id: 'order_001', product_price: 99 });

// 支付事件
AnalyticsHelper.trackPayEvent(100, 1, 'sku_001', 'CNY', 'order_001', 1, '购买钻石', '支付宝', 1);

// 广告加载事件
AnalyticsHelper.trackAdLoadEvent('max', 'placement_001', 'source_001', 'reward', 'csj');
```

---

### 用户属性

```typescript
// 覆盖写入（最新状态）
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

### 公共属性

```typescript
// 会附加到每个事件（需在 start() 之前调用）
AnalyticsHelper.setSuperProperties({
  channel: 'web',
  platform: 'pc',
  app_version: '1.0.0',
});
```

---

### 其他

```typescript
// 获取设备指纹 ID
const fid = AnalyticsHelper.getFid();

// 获取地区
const region = AnalyticsHelper.getRegion();

// 是否已初始化
const ready = AnalyticsHelper.isInitialized();
```

---

## 模块导入

```typescript
// 主入口（Analytics 类）
import analytics, { Analytics, registerSdkClass } from 'analytics-by-xuantong';

// 工具类入口
import AnalyticsHelper, { registerSdkClass } from 'analytics-by-xuantong/helper';

// 仅类型
import type { AnalyticsConfig, EventProperties, UserProperties } from 'analytics-by-xuantong/types';
```

---

## 注意事项

1. **初始化顺序**：`init()` → `setVisitor()`/`login()` → `setSuperProperties()` → `start()`
2. **init 前可打点**：`track()` 在 `start()` 前调用会进入缓存队列，`start()` 后统一上报
3. **账户ID长度**：账户ID 必须 > 6 位；访客ID 必须在 20-36 位内
4. **不要重复调用 init()**：会导致埋点数据异常
5. **服务端必须注入 SDK**：调用 `registerSdkClass(EasAnalyticsAPI)` 之后再初始化

---

## 发布到 npm

```bash
# 构建
npm run build

# 发布（需先登录 npm）
npm login
npm publish
```
