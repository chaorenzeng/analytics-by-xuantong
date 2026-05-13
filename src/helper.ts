/**
 * 玄通数据埋点工具类
 *
 * 官方文档版本：5.3.4
 *
 * 提供简化的埋点接口，封装了常见的事件追踪和用户属性设置方法
 * 适用于电商网站场景，包含页面浏览、点击、商品、订单、支付等常见事件
 *
 * 根据官方最佳实践，完整的初始化流程：
 * 1. 创建实例（传入配置）- AnalyticsHelper.init()
 * 2. 设置访客ID - AnalyticsHelper.setVisitor(visitorId)
 * 3. 设置账户ID - AnalyticsHelper.login(userId)
 * 4. 设置OpenID - AnalyticsHelper.setOpenid(openid)（需开通方投归因）
 * 5. 设置公共属性 - AnalyticsHelper.setSuperProperties(properties)
 * 6. 启动SDK - AnalyticsHelper.start()
 */
import analytics, { registerSdkClass } from './index';
import { AnalyticsConfig, EventProperties, UserProperties } from './types';

// 重新导出 registerSdkClass 供外部使用
export { registerSdkClass };

/**
 * 页面浏览属性接口
 */
export interface PageViewProperties extends EventProperties {
  page_name?: string;
  page_url?: string;
  page_title?: string;
  referrer?: string;
}

/**
 * 点击事件属性接口
 */
export interface ClickProperties extends EventProperties {
  element_id?: string;
  element_text?: string;
  element_type?: string;
  page_name?: string;
  module_name?: string;
}

/**
 * 电商事件属性接口
 */
export interface EcommerceProperties extends EventProperties {
  product_id?: string;
  product_name?: string;
  product_category?: string;
  product_price?: number;
  quantity?: number;
  order_id?: string;
  shop_id?: string;
  shop_name?: string;
}

/**
 * 支付事件属性接口
 */
export interface PaymentProperties extends EventProperties {
  pay_amount?: number;
  original_amount?: number;
  product_id?: string;
  currency?: string;
  order_id?: string;
  order_type?: number;
  pay_reason?: string;
  pay_method?: string;
  pay_status?: number;
}

/**
 * 广告事件属性接口
 */
export interface AdProperties extends EventProperties {
  ad_platform?: string;
  waterfall_id?: string;
  source_id?: string;
  ad_type?: string;
  ad_network?: string;
}

/** 安全获取当前页面路径（兼容 Node.js 环境） */
function getPathname(): string {
  if (typeof window !== 'undefined' && window.location) {
    return window.location.pathname;
  }
  return '';
}

/** 安全获取当前页面 URL（兼容 Node.js 环境） */
function getHref(): string {
  if (typeof window !== 'undefined' && window.location) {
    return window.location.href;
  }
  return '';
}

/** 安全获取当前页面标题（兼容 Node.js 环境） */
function getTitle(): string {
  if (typeof document !== 'undefined') {
    return document.title;
  }
  return '';
}

/** 安全获取来源页面 URL（兼容 Node.js 环境） */
function getReferrer(): string {
  if (typeof document !== 'undefined') {
    return document.referrer;
  }
  return '';
}

/**
 * AnalyticsHelper 工具类
 *
 * 提供静态方法封装，简化埋点调用
 */
export class AnalyticsHelper {
  /**
   * 初始化 SDK（第一步）
   *
   * 从 clientConfig 获取配置并创建 SDK 实例
   * 此方法仅创建实例，不触发初始化
   * 后续需要调用 start() 触发 init() 上报缓存队列
   */
  static init(config: AnalyticsConfig): void {
    if (config) {
      analytics.init(config);
    }
  }

  /**
   * 设置访客ID（第二步 - 可选）
   *
   * 用户未登录状态下的唯一标识，相同用户必须一致
   * 根据官方规则：
   * - 访客ID (__did) 长度必须在 20-36 位之间
   * - 必须在 start() 之前调用
   *
   * @param visitor 访客ID（20-36位字符串）
   */
  static setVisitor(visitor: string): void {
    analytics.setVisitor(visitor);
  }

  /**
   * 用户登录（第三步 - 可选）
   *
   * 设置账户ID (__bid)，用户登录后的账户标识
   * 根据官方规则：
   * - 账户ID 长度必须大于 6 位
   * - 必须在 start() 之前调用
   *
   * @param userId 账户ID（大于6位字符串）
   */
  static login(userId: string): void {
    analytics.login(userId);
  }

  /**
   * 设置 OpenID（第四步 - 可选）
   *
   * @param openid OpenID
   */
  static setOpenid(openid: string): void {
    analytics.setOpenid(openid);
  }

  /**
   * 设置公共属性（第五步 - 可选）
   *
   * @param properties 公共属性对象
   */
  static setSuperProperties(properties: EventProperties): void {
    analytics.setSuperProperties(properties);
  }

  /**
   * 启动 SDK（第六步）
   *
   * 调用 SDK 的 init() 方法，触发缓存队列的事件上报
   * 应在设置完访客ID、账户ID、openid、公共属性后调用
   */
  static start(): void {
    analytics.start();
  }

  /**
   * 用户登出
   */
  static logout(): void {
    analytics.logout();
  }

  /**
   * 页面浏览事件
   *
   * 自动填充默认属性：页面名称、URL、标题、来源
   *
   * @param properties 页面浏览属性（可选）
   */
  static trackPageView(properties?: PageViewProperties): void {
    const defaultProperties: PageViewProperties = {
      page_name: properties?.page_name || getPathname(),
      page_url: getHref(),
      page_title: getTitle(),
      referrer: getReferrer(),
    };

    analytics.track('page_view', { ...defaultProperties, ...properties });
  }

  /**
   * 点击事件
   *
   * @param properties 点击事件属性
   */
  static trackClick(properties: ClickProperties): void {
    const defaultProperties: ClickProperties = {
      page_name: getPathname(),
    };

    analytics.track('click', { ...defaultProperties, ...properties });
  }

  /**
   * 自定义事件
   *
   * @param eventName 事件名称（字母开头，可包含数字、字母和下划线，最大50字符）
   * @param properties 事件属性（可选）
   */
  static trackCustomEvent(eventName: string, properties?: EventProperties): void {
    analytics.track(eventName, properties);
  }

  /**
   * 商品浏览事件
   *
   * @param properties 商品属性
   */
  static trackProductView(properties: EcommerceProperties): void {
    analytics.track('product_view', properties);
  }

  /**
   * 加入购物车事件
   *
   * @param properties 商品属性
   */
  static trackAddToCart(properties: EcommerceProperties): void {
    analytics.track('add_to_cart', properties);
  }

  /**
   * 移出购物车事件
   *
   * @param properties 商品属性
   */
  static trackRemoveFromCart(properties: EcommerceProperties): void {
    analytics.track('remove_from_cart', properties);
  }

  /**
   * 结账事件
   *
   * @param properties 订单属性
   */
  static trackCheckout(properties: EcommerceProperties): void {
    analytics.track('checkout', properties);
  }

  /**
   * 购买完成事件
   *
   * @param properties 订单属性
   */
  static trackPurchase(properties: EcommerceProperties): void {
    analytics.track('purchase', properties);
  }

  /**
   * 搜索事件
   *
   * @param properties 搜索属性
   */
  static trackSearch(properties: EventProperties): void {
    analytics.track('search', properties);
  }

  /**
   * 设置用户属性（覆盖）
   *
   * @param properties 用户属性
   */
  static userSet(properties: UserProperties): void {
    analytics.userSet(properties);
  }

  /**
   * 首次设置用户属性（不覆盖已有值）
   *
   * @param properties 用户属性
   */
  static userSetOnce(properties: UserProperties): void {
    analytics.userSetOnce(properties);
  }

  /**
   * 用户属性累加（数值型）
   *
   * @param properties 用户属性（值必须为数字类型）
   */
  static userAdd(properties: UserProperties): void {
    analytics.userAdd(properties);
  }

  /**
   * 用户属性数组追加
   *
   * @param properties 用户属性（值必须为数组类型）
   */
  static userAppend(properties: UserProperties): void {
    analytics.userAppend(properties);
  }

  /**
   * 用户属性数组去重追加
   *
   * @param properties 用户属性（值必须为数组类型）
   */
  static userUniqAppend(properties: UserProperties): void {
    analytics.userUniqAppend(properties);
  }

  /**
   * 删除用户属性
   *
   * @param attribute 要删除的属性名（字符串类型）
   */
  static userUnset(attribute: string): void {
    analytics.userUnset(attribute);
  }

  /**
   * 上报支付事件
   *
   * @param payAmount 付费金额（分）
   * @param originalAmount 原始金额（元）
   * @param productId 商品ID
   * @param currency 货币类型
   * @param orderId 订单号
   * @param orderType 订单类型（1正常单，2测试单）
   * @param payReason 付费原因
   * @param payMethod 付费方式
   * @param payStatus 付费状态（1成功，2处理中，3失败）
   */
  static trackPayEvent(
    payAmount: number,
    originalAmount: number,
    productId: string,
    currency: string,
    orderId: string,
    orderType: number,
    payReason: string,
    payMethod: string,
    payStatus: number
  ): void {
    analytics.track('pay', {
      pay_amount: payAmount,
      original_amount: originalAmount,
      product_id: productId,
      currency,
      order_id: orderId,
      order_type: orderType,
      pay_reason: payReason,
      pay_method: payMethod,
      pay_status: payStatus,
    });
  }

  /**
   * 上报广告加载事件
   *
   * @param adPlatform 广告聚合平台
   * @param waterfallId 广告瀑布流ID
   * @param sourceId 广告源ID
   * @param adType 广告类型
   * @param adNetwork 广告平台
   */
  static trackAdLoadEvent(
    adPlatform: string,
    waterfallId: string,
    sourceId: string,
    adType: string,
    adNetwork: string
  ): void {
    analytics.track('ad_load', {
      ad_platform: adPlatform,
      waterfall_id: waterfallId,
      source_id: sourceId,
      ad_type: adType,
      ad_network: adNetwork,
    });
  }

  /**
   * 获取设备指纹ID（__fid）
   *
   * @returns 设备指纹ID
   */
  static getFid(): string {
    return analytics.getFid();
  }

  /**
   * 获取地区
   *
   * @returns 地区代码
   */
  static getRegion(): string {
    return analytics.getRegion();
  }

  /**
   * 检查 SDK 是否已初始化
   *
   * @returns 是否已初始化
   */
  static isInitialized(): boolean {
    return analytics.isInitialized();
  }
}

export default AnalyticsHelper;
