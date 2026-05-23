/**
 * Xuantong Analytics SDK Type Definitions
 *
 * Official SDK version: 5.3.4
 *
 * Per official docs:
 * 1. User identification: visitor ID (__did), account ID (__bid), Xuantong user ID (__fid)
 * 2. Property conventions: event properties, user properties, super properties
 * 3. Initialization order: create instance → set visitor/account ID → set super properties → call init()
 *
 * System preset properties (need to report manually):
 * - __activite_days: Active days, call userAdd once daily on first open
 * - __first_start_time: First start time (Unix timestamp), call userSetOnce on first app launch
 * - __first_version: First login version, call userSetOnce on first app launch
 *
 * System preset events (need to report manually):
 * - launch: App launch, records app open
 * - userlogin: User login, records user account login
 * - eas_app_end: App close, records app close and background transition
 */

// ─── Original SDK class declaration ──────────────────────────────────────────

/**
 * Original Xuantong EasAnalyticsAPI SDK class.
 * This is the class provided by the official EasAnalytics SDK bundle
 * (e.g. easdata.yifan.min.js).
 *
 * In browser environments, it is available as `window.EasAnalyticsAPI`.
 * In Node.js environments, inject it via `registerSdkClass()`.
 */
declare class EasAnalyticsAPI {
  constructor(param: object);
  init(): void;
  track(eventName: string, attributes: object, time: any, callback: any): void;
  userSet(attributes: object, time: any, callback: any): void;
  userSetOnce(attributes: object, time: any, callback: any): void;
  userAdd(attributes: object, time: any, callback: any): void;
  userAppend(attributes: object, time: any, callback: any): void;
  userUniqAppend(attributes: object, time: any, callback: any): void;
  userUnset(attribute: object | string, time: any, callback: any): void;
  setOpenid(openid: string): void;
  setVisitor(visitor: string): void;
  setLogStatus(status: boolean): void;
  login(account: string): void;
  logout(): void;
  setSuperProperties(props: object): void;
  getTime(callback: any): void;
  getAttrInfo(callback: any): void;
  getRegion(): string;
  getFid(): string;
  trackPayEvent(
    eas_pay_amount: number,
    eas_original_amount: number,
    eas_sku: string,
    eas_pay_type: string,
    eas_orderid: string,
    eas_order_type: number,
    eas_pay_reason: string,
    eas_pay_method: string,
    eas_pay_status: number,
    props: object,
    time: any,
    callback: any
  ): void;
  trackAdLoadEvent(
    eas_ad_union_type: string,
    eas_ad_placement_id: string,
    eas_ad_source_id: string,
    eas_ad_type: string,
    eas_advertiser_type: string,
    time: any,
    callback: any
  ): void;
  trackAdShowEvent(
    eas_ad_union_type: string,
    eas_ad_placement_id: string,
    eas_ad_source_id: string,
    eas_ad_type: string,
    eas_advertiser_type: string,
    eas_ad_ecpm: number,
    eas_ad_currency: string,
    time: any,
    callback: any
  ): void;
  trackAdClickEvent(
    eas_ad_union_type: string,
    eas_ad_placement_id: string,
    eas_ad_source_id: string,
    eas_ad_type: string,
    eas_advertiser_type: string,
    eas_ad_ecpm: number,
    eas_ad_currency: string,
    time: any,
    callback: any
  ): void;
  trackAdPlayStartEvent(
    eas_ad_union_type: string,
    eas_ad_placement_id: string,
    eas_ad_source_id: string,
    eas_ad_type: string,
    eas_advertiser_type: string,
    eas_ad_ecpm: number,
    eas_ad_currency: string,
    time: any,
    callback: any
  ): void;
  trackAdPlayEndEvent(
    eas_ad_union_type: string,
    eas_ad_placement_id: string,
    eas_ad_source_id: string,
    eas_ad_type: string,
    eas_advertiser_type: string,
    eas_ad_ecpm: number,
    eas_ad_currency: string,
    eas_ad_duration: number,
    eas_ad_isplayover: boolean,
    time: any,
    callback: any
  ): void;
  trackABtestPath(path: string, attributes: object, time: any, callback: any): void;
}

// ─── Core config & property types ────────────────────────────────────────────

/**
 * Xuantong SDK Configuration Interface
 *
 * Required parameters:
 * - appId: Project APP ID, required, view in Xuantong backend project management
 * - requestUrl: Report endpoint, required
 *   - CN: https://e5log1.fineboost.cn/track/h5/
 *   - Global: https://e5log1.fineboost.com/track/h5/
 * - regUrl: Reg endpoint, required
 *   - CN: https://spatial.fineboost.cn/egs
 *   - Global: https://spatial.fineboost.com/egs
 * - fidUrl: FID endpoint, required
 *   - CN: https://epcfg.fineboost.cn/sapi/v5
 *   - Global: https://epcfg.fineboost.com/sapi/v5
 * - pkgName: Package name (platform app ID), upload per rules
 * - currentVersion: Current version, game/app current version number
 * - store: Distribution store, required for attribution-enabled mini-games
 *   - WeChat: wx
 *   - Douyin: tt
 *   - Meituan: mt
 *
 * Optional parameters:
 * - logShow: Enable log output, default true, false disables log output
 * - cors: CORS config, default false, true enables CORS support [v5.2.3+]
 * - enable: Enable tracking, default true
 * - debug: Debug mode, default false, enables debug logs when true
 * - gettimeUrl: Server timestamp endpoint (optional), required for getTime interface
 *   - CN: https://spatial.fineboost.cn/gettime
 *   - Global: https://spatial.fineboost.com/gettime
 * - attrInfoUrl: Attribution info endpoint (optional), required for getAttrInfo interface
 *   - CN: https://ft-att.fineboost.cn/attr/v1/getInfo
 * - testMode: Test mode, 1=report test data, default 0 [v5.2.3+]
 *
 * Note: Request domains need to be configured in WeChat/Douyin mini-game backend request domain settings.
 */
export interface AnalyticsConfig {
  appId: string;
  requestUrl: string;
  regUrl: string;
  fidUrl: string;
  currentVersion: string;
  pkgName?: string;
  store?: string;
  logShow?: boolean;
  cors?: boolean;
  enable?: boolean;
  debug?: boolean;
  gettimeUrl?: string;
  attrInfoUrl?: string;
  testMode?: number;
}

/**
 * Event Properties Interface
 *
 * Per official property conventions:
 * - Event names: start with letter, can contain numbers, letters, underscores, max 50 chars
 * - Property names: start with letter, can contain letters and underscores, max 50 chars, cannot start with "__"
 * - Data types: string, int, numeric, double, datetime, timestamp, boolean, array
 */
export interface EventProperties {
  [key: string]: string | number | boolean | Date | undefined | null | any[];
}

/**
 * User Properties Interface
 *
 * User property categories (per official docs):
 * 1. Fixed properties: registration time, registration channel, gender, username, first payment time, etc. (use userSetOnce)
 * 2. Latest state: last online time, last payment time, etc. (use userSet)
 * 3. Cumulative values: total payment count, total payment amount, total login count, etc. (use userAdd)
 */
export interface UserProperties {
  [key: string]: string | number | boolean | Date | undefined | null | any[];
}

// ─── Helper-specific property interfaces ─────────────────────────────────────

/**
 * Page view event properties.
 * @see AnalyticsHelper.trackPageView
 */
export interface PageViewProperties extends EventProperties {
  page_name?: string;
  page_url?: string;
  page_title?: string;
  referrer?: string;
}

/**
 * Click event properties.
 * @see AnalyticsHelper.trackClick
 */
export interface ClickProperties extends EventProperties {
  element_id?: string | number;
  element_text?: string;
  element_type?: string;
  page_name?: string;
  module_name?: string;
}

/**
 * E-commerce event properties.
 * Used for product views, cart actions, checkout, purchase, etc.
 * @see AnalyticsHelper.trackProductView, trackAddToCart, trackPurchase, etc.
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
 * Payment event properties.
 * @see AnalyticsHelper.trackPayEvent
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
 * Ad event properties.
 * @see AnalyticsHelper.trackAdLoadEvent
 */
export interface AdProperties extends EventProperties {
  ad_platform?: string;
  waterfall_id?: string;
  source_id?: string;
  ad_type?: string;
  ad_network?: string;
}

// ─── SDK interface ────────────────────────────────────────────────────────────

/**
 * Extended SDK interface that wraps the original EasAnalyticsAPI.
 * Exposes the same methods as the original SDK for type-safe access.
 */
export interface AnalyticsSDK extends EasAnalyticsAPI {}

// Re-export EasAnalyticsAPI so consumers can reference it directly
export { EasAnalyticsAPI };
