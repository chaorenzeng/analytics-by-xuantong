/**
 * 玄通数据埋点 SDK 封装类
 *
 * 官方文档版本：5.3.4
 *
 * 根据官方最佳实践，正确的初始化流程：
 * 1. 创建实例（传入配置）new EasAnalyticsAPI(config)
 * 2. 设置访客ID (__did) - 可选，必须在 init() 之前调用
 * 3. 设置账户ID (__bid) - 可选，必须在 init() 之前调用
 * 4. 设置OpenID - 可选，必须在 init() 之前调用（需开通方投归因）
 * 5. 设置公共事件属性 - 可选，必须在 init() 之前调用
 * 6. 调用 init() 方法，触发缓存队列的事件上报
 *
 * 用户识别规则（根据官方文档）：
 * - 访客ID (__did)：用户未登录状态下的唯一标识，长度20-36位
 * - 账号ID (__bid)：用户登录后的账户标识，长度大于6位
 * - 玄通用户ID (__fid)：玄通后台生成的唯一用户标识
 *
 * 重要特性：
 * - init() 前支持事件打点，事件会进入缓存队列
 * - init() 后缓存队列的事件会统一上报
 * - init() 不要重复调用，不然会导致埋点数据异常问题
 *
 * 常见问题注意：
 * 1. login调用必须在init之前，顺序反了容易导致生成多个玄通用户唯一标识，影响分析
 * 2. 本地调试出现CORS跨域问题：检查cors字段配置，检查appId是否跟环境匹配
 *
 * Node.js / 服务端使用说明：
 * - 在服务端（Node.js/egg），需通过 registerSdkClass() 注入 EasAnalyticsAPI 构造函数
 * - 在浏览器端，SDK 会自动从全局变量 window.EasAnalyticsAPI 或 globalThis.EasAnalyticsAPI 中查找
 */
import { AnalyticsConfig, EventProperties, UserProperties, AnalyticsSDK } from './types';

/** 全局注册的 EasAnalyticsAPI 构造函数（用于服务端注入） */
let _registeredSdkClass: (new (param: object) => AnalyticsSDK) | null = null;

/**
 * 注册 EasAnalyticsAPI 构造函数（服务端 / Node.js 使用）
 *
 * 在服务端环境（如 egg），没有 window 全局对象，需要手动将 EasAnalyticsAPI 注入进来。
 *
 * @example
 * const { EasAnalyticsAPI } = require('easdata.yifan.min.js');
 * import { registerSdkClass } from 'analytics-by-xuantong';
 * registerSdkClass(EasAnalyticsAPI);
 */
export function registerSdkClass(sdkClass: new (param: object) => AnalyticsSDK): void {
  _registeredSdkClass = sdkClass;
}

/**
 * 尝试从各种来源获取 EasAnalyticsAPI 构造函数
 * 优先级：手动注册 > globalThis.EasAnalyticsAPI > window.EasAnalyticsAPI
 */
function resolveSdkClass(): (new (param: object) => AnalyticsSDK) | null {
  if (_registeredSdkClass) return _registeredSdkClass;

  // 浏览器环境：globalThis / window
  if (typeof globalThis !== 'undefined' && (globalThis as any).EasAnalyticsAPI) {
    return (globalThis as any).EasAnalyticsAPI;
  }
  if (typeof window !== 'undefined' && (window as any).EasAnalyticsAPI) {
    return (window as any).EasAnalyticsAPI;
  }

  return null;
}

class Analytics {
  /** SDK 是否已初始化完成（调用了 start()） */
  private initialized: boolean = false;

  /** 配置参数 */
  private config: AnalyticsConfig | null = null;

  /** SDK 实例 */
  private sdk: AnalyticsSDK | null = null;

  /**
   * 创建 SDK 实例（第一步）
   *
   * 根据官方最佳实践，此方法仅创建 SDK 实例，不触发初始化
   * 后续需要调用 setVisitor、login、setOpenid、setSuperProperties 设置相关信息
   * 最后调用 start() 触发 init() 上报缓存队列
   *
   * @param config SDK 配置参数
   */
  init(config: AnalyticsConfig): void {
    if (this.initialized) {
      console.warn('[Analytics] SDK already initialized');
      return;
    }

    if (!config.enable && config.enable !== undefined) {
      console.log('[Analytics] Analytics is disabled');
      return;
    }

    try {
      this.config = config;

      const SdkClass = resolveSdkClass();

      if (SdkClass) {
        const sdkConfig: Record<string, any> = {
          appId: config.appId,
          requestUrl: config.requestUrl,
          regUrl: config.regUrl,
          fidUrl: config.fidUrl,
          pkgName: config.pkgName,
          currentVersion: config.currentVersion,
          store: config.store,
          logShow: config.logShow ?? false,
          cors: config.cors ?? true,
        };

        // 可选配置参数
        if (config.gettimeUrl) {
          sdkConfig.gettimeUrl = config.gettimeUrl;
        }
        if (config.attrInfoUrl) {
          sdkConfig.attrInfoUrl = config.attrInfoUrl;
        }
        if (config.testMode !== undefined) {
          sdkConfig.testMode = config.testMode;
        }

        // 创建 SDK 实例
        this.sdk = new SdkClass(sdkConfig);
        this.initialized = true;

        if (this.config.debug) {
          console.log('[Analytics] SDK instance created successfully');
        }
      } else {
        console.warn(
          '[Analytics] EasAnalyticsAPI not found. ' +
          'In browser: make sure the SDK script is loaded. ' +
          'In Node.js/egg: call registerSdkClass(EasAnalyticsAPI) first.'
        );
      }
    } catch (error) {
      console.error('[Analytics] Initialization failed:', error);
      throw error;
    }
  }

  /**
   * 启动 SDK（第六步）
   *
   * 调用 SDK 的 init() 方法，触发缓存队列的事件上报
   * 应在设置完访客ID、账户ID、openid、公共属性后调用
   *
   * 根据官方文档：
   * - init() 方法会触发缓存队列的事件上报
   * - init() 前采集的事件会进入缓存队列
   * - init() 后事件会实时上报
   */
  start(): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.init();

      if (this.config?.debug) {
        console.log('[Analytics] SDK init() called, events will be reported');
      }
    } catch (error) {
      console.error('[Analytics] Start failed:', error);
      throw error;
    }
  }

  /**
   * 设置访客ID（第二步 - 可选）
   *
   * 用户未登录状态下的唯一标识，相同用户必须一致
   * 根据官方规则：
   * - 访客ID (__did) 长度必须在 20-36 位之间
   * - 必须在 start() 之前调用
   * - 用于识别未登录用户
   *
   * @param visitor 访客ID（20-36位字符串）
   */
  setVisitor(visitor: string): void {
    if (!this.sdk) {
      console.warn('[Analytics] SDK not created');
      return;
    }

    try {
      this.sdk.setVisitor(visitor);

      if (this.config?.debug) {
        console.log('[Analytics] Visitor set:', visitor);
      }
    } catch (error) {
      console.error('[Analytics] Set visitor failed:', error);
      throw error;
    }
  }

  /**
   * 用户登录（第三步 - 可选）
   *
   * 设置账户ID (__bid)，用户登录后的账户标识
   * 根据官方规则：
   * - 账户ID 长度必须大于 6 位
   * - 必须在 start() 之前调用
   * - 用于识别登录用户
   * - 优先级高于访客ID
   *
   * @param account 账户ID（大于6位字符串）
   */
  login(account: string): void {
    if (!this.sdk) {
      console.warn('[Analytics] SDK not created');
      return;
    }

    try {
      this.sdk.login(account);

      if (this.config?.debug) {
        console.log('[Analytics] Account login:', account);
      }
    } catch (error) {
      console.error('[Analytics] Login failed:', error);
      throw error;
    }
  }

  /**
   * 用户登出
   *
   * 清除账户ID，用户回到未登录状态
   */
  logout(): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.logout();

      if (this.config?.debug) {
        console.log('[Analytics] User logged out');
      }
    } catch (error) {
      console.error('[Analytics] Logout failed:', error);
      throw error;
    }
  }

  /**
   * 设置 OpenID（第四步 - 可选）
   *
   * 微信、抖音小游戏用户的唯一标识
   * 必须在 start() 之前调用
   *
   * @param openid OpenID
   */
  setOpenid(openid: string): void {
    if (!this.sdk) {
      console.warn('[Analytics] SDK not created');
      return;
    }

    try {
      this.sdk.setOpenid(openid);

      if (this.config?.debug) {
        console.log('[Analytics] Openid set:', openid);
      }
    } catch (error) {
      console.error('[Analytics] Set openid failed:', error);
      throw error;
    }
  }

  /**
   * 设置公共事件属性（第五步 - 可选）
   *
   * 公共事件属性会作用于每一个事件
   * 根据官方建议：
   * - 将会员等级、渠道设置为公共事件属性
   * - 必须在 start() 之前调用（init前采集事件需要带上公共属性）
   *
   * 属性命名规范（根据官方文档）：
   * - 事件名：字母开头，可包含数字、字母和下划线，长度最大50字符
   * - 属性名：字母开头，可包含字母和下划线，长度最大50字符，不可以"__"开头
   *
   * @param properties 公共属性对象
   */
  setSuperProperties(properties: EventProperties): void {
    if (!this.sdk) {
      console.warn('[Analytics] SDK not created');
      return;
    }

    try {
      this.sdk.setSuperProperties(properties);

      if (this.config?.debug) {
        console.log('[Analytics] Super properties set:', properties);
      }
    } catch (error) {
      console.error('[Analytics] Set super properties failed:', error);
      throw error;
    }
  }

  /**
   * 发送事件
   *
   * 根据官方特性：
   * - init() 前支持事件打点，事件会进入缓存队列
   * - init() 后事件会实时上报
   *
   * 事件命名规范（根据官方文档）：
   * - 字母开头，可包含数字、字母和下划线
   * - 长度最大50字符
   * - 建议使用小写字母 + "_" 定义名称
   *
   * @param eventName 事件名称
   * @param properties 事件属性（可选）
   * @param time 事件时间（可选）
   * @param callback 回调函数（可选）
   */
  track(eventName: string, properties?: EventProperties, time?: Date, callback?: (data?: any) => void): void {
    if (!this.sdk) {
      console.warn('[Analytics] SDK not created');
      return;
    }

    try {
      this.sdk.track(eventName, properties || {}, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] Event tracked:', eventName, properties);
      }
    } catch (error) {
      console.error('[Analytics] Track event failed:', error);
      throw error;
    }
  }

  /**
   * 设置用户属性（覆盖）
   *
   * 适用于最新状态属性，如：最后登录时间、当前等级等
   * 每次调用都会覆盖原有值
   *
   * @param properties 用户属性
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  userSet(properties: UserProperties, time?: Date, callback?: (data?: any) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.userSet(properties, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] User properties set:', properties);
      }
    } catch (error) {
      console.error('[Analytics] Set user properties failed:', error);
      throw error;
    }
  }

  /**
   * 首次设置用户属性（不覆盖已有值）
   *
   * 适用于固定属性，如：注册时间、注册渠道、首次付费时间等
   * 建议属性名前加上"first"前缀
   *
   * @param properties 用户属性
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  userSetOnce(properties: UserProperties, time?: Date, callback?: (data?: any) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.userSetOnce(properties, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] User properties set once:', properties);
      }
    } catch (error) {
      console.error('[Analytics] Set user properties once failed:', error);
      throw error;
    }
  }

  /**
   * 用户属性累加（数值型）
   *
   * 适用于累计值属性，如：累计付费次数、累计付费金额、累计登录次数等
   * 每次调用都会在原有数值上累加
   *
   * @param properties 用户属性（值必须为数字类型）
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  userAdd(properties: UserProperties, time?: Date, callback?: (data?: any) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.userAdd(properties, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] User properties added:', properties);
      }
    } catch (error) {
      console.error('[Analytics] Add user properties failed:', error);
      throw error;
    }
  }

  /**
   * 用户属性数组追加
   *
   * @param properties 用户属性（值必须为数组类型）
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  userAppend(properties: UserProperties, time?: Date, callback?: (data?: any) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.userAppend(properties, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] User properties appended:', properties);
      }
    } catch (error) {
      console.error('[Analytics] Append user properties failed:', error);
      throw error;
    }
  }

  /**
   * 用户属性数组去重追加
   *
   * @param properties 用户属性（值必须为数组类型）
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  userUniqAppend(properties: UserProperties, time?: Date, callback?: (data?: any) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.userUniqAppend(properties, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] User properties uniq appended:', properties);
      }
    } catch (error) {
      console.error('[Analytics] Uniq append user properties failed:', error);
      throw error;
    }
  }

  /**
   * 删除用户属性
   *
   * @param attribute 要删除的属性名（字符串类型）
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  userUnset(attribute: string, time?: Date, callback?: (data?: any) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.userUnset(attribute, time, callback);

      if (this.config?.debug) {
        console.log('[Analytics] User property unset:', attribute);
      }
    } catch (error) {
      console.error('[Analytics] Unset user property failed:', error);
      throw error;
    }
  }

  /**
   * 设置日志状态
   *
   * @param status 是否开启日志
   */
  setLogStatus(status: boolean): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.setLogStatus(status);

      if (this.config?.debug) {
        console.log('[Analytics] Log status set:', status);
      }
    } catch (error) {
      console.error('[Analytics] Set log status failed:', error);
      throw error;
    }
  }

  /**
   * 获取服务器时间戳
   *
   * @param callback 回调函数，参数为时间戳
   */
  getTime(callback: (timestamp: number) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.getTime(callback);

      if (this.config?.debug) {
        console.log('[Analytics] Get time');
      }
    } catch (error) {
      console.error('[Analytics] Get time failed:', error);
      throw error;
    }
  }

  /**
   * 获取归因信息
   *
   * @param callback 回调函数，包含渠道、项目ID、推广ID等信息
   */
  getAttrInfo(callback: (data?: { channel?: string; projectid?: string; promotionid?: string }) => void): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.getAttrInfo(callback);

      if (this.config?.debug) {
        console.log('[Analytics] Get attr info');
      }
    } catch (error) {
      console.error('[Analytics] Get attr info failed:', error);
      throw error;
    }
  }

  /**
   * 获取地区
   *
   * @returns 地区代码
   */
  getRegion(): string {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return '';
    }

    try {
      const region = this.sdk.getRegion();

      if (this.config?.debug) {
        console.log('[Analytics] Get region:', region);
      }

      return region;
    } catch (error) {
      console.error('[Analytics] Get region failed:', error);
      return '';
    }
  }

  /**
   * 获取设备指纹ID（__fid）
   *
   * 玄通数据后台用以标识用户的唯一ID
   * 根据官方规则：
   * - fid 在 SDK 首次启动时获取
   * - 切换账号时需要重新获取
   * - 获取失败时5秒后重试，再失败则下次启动时获取
   *
   * @returns 设备指纹ID
   */
  getFid(): string {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return '';
    }

    try {
      const fid = this.sdk.getFid();

      if (this.config?.debug) {
        console.log('[Analytics] Get fid:', fid);
      }

      return fid;
    } catch (error) {
      console.error('[Analytics] Get fid failed:', error);
      return '';
    }
  }

  /**
   * 上报支付事件
   *
   * @param easPayAmount 付费金额（分）
   * @param easOriginalAmount 原始金额（元）
   * @param easSku 商品ID
   * @param easPayType 货币类型
   * @param easOrderid 订单号
   * @param easOrderType 订单类型（1正常单，2测试单）
   * @param easPayReason 付费原因
   * @param easPayMethod 付费方式
   * @param easPayStatus 付费状态（1成功，2处理中，3失败）
   * @param props 额外属性（可选）
   * @param time 时间（可选）
   * @param callback 回调函数（可选）
   */
  trackPayEvent(
    easPayAmount: number,
    easOriginalAmount: number,
    easSku: string,
    easPayType: string,
    easOrderid: string,
    easOrderType: number,
    easPayReason: string,
    easPayMethod: string,
    easPayStatus: number,
    props?: object,
    time?: Date,
    callback?: (data?: any) => void
  ): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.trackPayEvent(
        easPayAmount,
        easOriginalAmount,
        easSku,
        easPayType,
        easOrderid,
        easOrderType,
        easPayReason,
        easPayMethod,
        easPayStatus,
        props || {},
        time,
        callback
      );

      if (this.config?.debug) {
        console.log('[Analytics] Pay event tracked:', easOrderid);
      }
    } catch (error) {
      console.error('[Analytics] Track pay event failed:', error);
      throw error;
    }
  }

  /**
   * 上报广告加载事件
   */
  trackAdLoadEvent(
    easAdUnionType: string,
    easAdPlacementId: string,
    easAdSourceId: string,
    easAdType: string,
    easAdvertiserType: string,
    time?: Date,
    callback?: (data?: any) => void
  ): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.trackAdLoadEvent(
        easAdUnionType,
        easAdPlacementId,
        easAdSourceId,
        easAdType,
        easAdvertiserType,
        time,
        callback
      );

      if (this.config?.debug) {
        console.log('[Analytics] Ad load event tracked:', easAdPlacementId);
      }
    } catch (error) {
      console.error('[Analytics] Track ad load event failed:', error);
      throw error;
    }
  }

  /**
   * 上报广告展示事件
   */
  trackAdShowEvent(
    easAdUnionType: string,
    easAdPlacementId: string,
    easAdSourceId: string,
    easAdType: string,
    easAdvertiserType: string,
    easAdEcpm: number,
    easAdCurrency: string,
    time?: Date,
    callback?: (data?: any) => void
  ): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.trackAdShowEvent(
        easAdUnionType,
        easAdPlacementId,
        easAdSourceId,
        easAdType,
        easAdvertiserType,
        easAdEcpm,
        easAdCurrency,
        time,
        callback
      );

      if (this.config?.debug) {
        console.log('[Analytics] Ad show event tracked:', easAdPlacementId);
      }
    } catch (error) {
      console.error('[Analytics] Track ad show event failed:', error);
      throw error;
    }
  }

  /**
   * 上报广告点击事件
   */
  trackAdClickEvent(
    easAdUnionType: string,
    easAdPlacementId: string,
    easAdSourceId: string,
    easAdType: string,
    easAdvertiserType: string,
    easAdEcpm: number,
    easAdCurrency: string,
    time?: Date,
    callback?: (data?: any) => void
  ): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.trackAdClickEvent(
        easAdUnionType,
        easAdPlacementId,
        easAdSourceId,
        easAdType,
        easAdvertiserType,
        easAdEcpm,
        easAdCurrency,
        time,
        callback
      );

      if (this.config?.debug) {
        console.log('[Analytics] Ad click event tracked:', easAdPlacementId);
      }
    } catch (error) {
      console.error('[Analytics] Track ad click event failed:', error);
      throw error;
    }
  }

  /**
   * 上报广告播放开始事件
   */
  trackAdPlayStartEvent(
    easAdUnionType: string,
    easAdPlacementId: string,
    easAdSourceId: string,
    easAdType: string,
    easAdvertiserType: string,
    easAdEcpm: number,
    easAdCurrency: string,
    time?: Date,
    callback?: (data?: any) => void
  ): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.trackAdPlayStartEvent(
        easAdUnionType,
        easAdPlacementId,
        easAdSourceId,
        easAdType,
        easAdvertiserType,
        easAdEcpm,
        easAdCurrency,
        time,
        callback
      );

      if (this.config?.debug) {
        console.log('[Analytics] Ad play start event tracked:', easAdPlacementId);
      }
    } catch (error) {
      console.error('[Analytics] Track ad play start event failed:', error);
      throw error;
    }
  }

  /**
   * 上报广告播放结束事件
   */
  trackAdPlayEndEvent(
    easAdUnionType: string,
    easAdPlacementId: string,
    easAdSourceId: string,
    easAdType: string,
    easAdvertiserType: string,
    easAdEcpm: number,
    easAdCurrency: string,
    easAdDuration: number,
    easAdIsplayover: boolean,
    time?: Date,
    callback?: (data?: any) => void
  ): void {
    if (!this.initialized || !this.sdk) {
      console.warn('[Analytics] SDK not initialized');
      return;
    }

    try {
      this.sdk.trackAdPlayEndEvent(
        easAdUnionType,
        easAdPlacementId,
        easAdSourceId,
        easAdType,
        easAdvertiserType,
        easAdEcpm,
        easAdCurrency,
        easAdDuration,
        easAdIsplayover,
        time,
        callback
      );

      if (this.config?.debug) {
        console.log('[Analytics] Ad play end event tracked:', easAdPlacementId);
      }
    } catch (error) {
      console.error('[Analytics] Track ad play end event failed:', error);
      throw error;
    }
  }

  /**
   * 检查 SDK 是否已初始化
   *
   * @returns 是否已初始化
   */
  isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * 获取 SDK 实例（供特殊场景使用）
   *
   * @returns SDK 实例
   */
  getSdk(): AnalyticsSDK | null {
    return this.sdk;
  }
}

/** Analytics 单例实例 */
export const analytics = new Analytics();
export default analytics;
export { Analytics };
export type { AnalyticsConfig, EventProperties, UserProperties, AnalyticsSDK };
