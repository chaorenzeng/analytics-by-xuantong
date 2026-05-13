/**
 * Xuantong Analytics Helper Class
 *
 * Official SDK version: 5.3.4
 *
 * Provides simplified tracking interfaces, encapsulating common event tracking and user property methods.
 * Suitable for e-commerce scenarios, including page views, clicks, products, orders, payments, etc.
 *
 * Following official best practices, the complete initialization flow is:
 * 1. Create instance (pass config) - AnalyticsHelper.init()
 * 2. Set visitor ID - AnalyticsHelper.setVisitor(visitorId)
 * 3. Set account ID - AnalyticsHelper.login(userId)
 * 4. Set OpenID - AnalyticsHelper.setOpenid(openid) (requires attribution feature)
 * 5. Set super properties - AnalyticsHelper.setSuperProperties(properties)
 * 6. Start SDK - AnalyticsHelper.start()
 */
import analytics, { registerSdkClass } from './index';
import { AnalyticsConfig, EventProperties, UserProperties } from './types';

// Re-export registerSdkClass for external use
export { registerSdkClass };

/**
 * Page view properties interface
 */
export interface PageViewProperties extends EventProperties {
  page_name?: string;
  page_url?: string;
  page_title?: string;
  referrer?: string;
}

/**
 * Click event properties interface
 */
export interface ClickProperties extends EventProperties {
  element_id?: string;
  element_text?: string;
  element_type?: string;
  page_name?: string;
  module_name?: string;
}

/**
 * E-commerce event properties interface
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
 * Payment event properties interface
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
 * Ad event properties interface
 */
export interface AdProperties extends EventProperties {
  ad_platform?: string;
  waterfall_id?: string;
  source_id?: string;
  ad_type?: string;
  ad_network?: string;
}

/** Safely get current page path (compatible with Node.js) */
function getPathname(): string {
  if (typeof window !== 'undefined' && window.location) {
    return window.location.pathname;
  }
  return '';
}

/** Safely get current page URL (compatible with Node.js) */
function getHref(): string {
  if (typeof window !== 'undefined' && window.location) {
    return window.location.href;
  }
  return '';
}

/** Safely get current page title (compatible with Node.js) */
function getTitle(): string {
  if (typeof document !== 'undefined') {
    return document.title;
  }
  return '';
}

/** Safely get referrer URL (compatible with Node.js) */
function getReferrer(): string {
  if (typeof document !== 'undefined') {
    return document.referrer;
  }
  return '';
}

/**
 * AnalyticsHelper utility class
 *
 * Provides static method wrappers for simplified tracking calls.
 */
export class AnalyticsHelper {
  /**
   * Initialize SDK (Step 1)
   *
   * Gets config from parameters and creates SDK instance.
   * This method only creates the instance and does not trigger initialization.
   * Then call start() to trigger init() and report cached queue.
   */
  static init(config: AnalyticsConfig): void {
    if (config) {
      analytics.init(config);
    }
  }

  /**
   * Set visitor ID (Step 2 - optional)
   *
   * Unique identifier for unauthenticated users. Must be consistent for the same user.
   * Per official rules:
   * - Visitor ID (__did) length must be 20-36 characters
   * - Must be called before start()
   *
   * @param visitor Visitor ID (20-36 chars string)
   */
  static setVisitor(visitor: string): void {
    analytics.setVisitor(visitor);
  }

  /**
   * User login (Step 3 - optional)
   *
   * Sets account ID (__bid), account identifier after user login.
   * Per official rules:
   * - Account ID length must be > 6 characters
   * - Must be called before start()
   *
   * @param userId Account ID (>6 chars string)
   */
  static login(userId: string): void {
    analytics.login(userId);
  }

  /**
   * Set OpenID (Step 4 - optional)
   *
   * @param openid OpenID
   */
  static setOpenid(openid: string): void {
    analytics.setOpenid(openid);
  }

  /**
   * Set super properties (Step 5 - optional)
   *
   * @param properties Super properties object
   */
  static setSuperProperties(properties: EventProperties): void {
    analytics.setSuperProperties(properties);
  }

  /**
   * Start SDK (Step 6)
   *
   * Calls the SDK's init() method and triggers reporting of cached queue events.
   * Should be called after setting visitor ID, account ID, openid, and super properties.
   */
  static start(): void {
    analytics.start();
  }

  /**
   * User logout
   */
  static logout(): void {
    analytics.logout();
  }

  /**
   * Page view event
   *
   * Auto-fills default properties: page name, URL, title, referrer.
   *
   * @param properties Page view properties (optional)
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
   * Click event
   *
   * @param properties Click event properties
   */
  static trackClick(properties: ClickProperties): void {
    const defaultProperties: ClickProperties = {
      page_name: getPathname(),
    };

    analytics.track('click', { ...defaultProperties, ...properties });
  }

  /**
   * Custom event
   *
   * @param eventName Event name (start with letter, can contain numbers, letters, underscores, max 50 chars)
   * @param properties Event properties (optional)
   */
  static trackCustomEvent(eventName: string, properties?: EventProperties): void {
    analytics.track(eventName, properties);
  }

  /**
   * Product view event
   *
   * @param properties Product properties
   */
  static trackProductView(properties: EcommerceProperties): void {
    analytics.track('product_view', properties);
  }

  /**
   * Add to cart event
   *
   * @param properties Product properties
   */
  static trackAddToCart(properties: EcommerceProperties): void {
    analytics.track('add_to_cart', properties);
  }

  /**
   * Remove from cart event
   *
   * @param properties Product properties
   */
  static trackRemoveFromCart(properties: EcommerceProperties): void {
    analytics.track('remove_from_cart', properties);
  }

  /**
   * Checkout event
   *
   * @param properties Order properties
   */
  static trackCheckout(properties: EcommerceProperties): void {
    analytics.track('checkout', properties);
  }

  /**
   * Purchase complete event
   *
   * @param properties Order properties
   */
  static trackPurchase(properties: EcommerceProperties): void {
    analytics.track('purchase', properties);
  }

  /**
   * Search event
   *
   * @param properties Search properties
   */
  static trackSearch(properties: EventProperties): void {
    analytics.track('search', properties);
  }

  /**
   * Set user properties (overwrite)
   *
   * @param properties User properties
   */
  static userSet(properties: UserProperties): void {
    analytics.userSet(properties);
  }

  /**
   * Set user properties once (no overwrite)
   *
   * @param properties User properties
   */
  static userSetOnce(properties: UserProperties): void {
    analytics.userSetOnce(properties);
  }

  /**
   * Increment user properties (numeric)
   *
   * @param properties User properties (values must be numeric)
   */
  static userAdd(properties: UserProperties): void {
    analytics.userAdd(properties);
  }

  /**
   * Append to user property array
   *
   * @param properties User properties (values must be arrays)
   */
  static userAppend(properties: UserProperties): void {
    analytics.userAppend(properties);
  }

  /**
   * Unique append to user property array
   *
   * @param properties User properties (values must be arrays)
   */
  static userUniqAppend(properties: UserProperties): void {
    analytics.userUniqAppend(properties);
  }

  /**
   * Delete user property
   *
   * @param attribute Property name to delete (string type)
   */
  static userUnset(attribute: string): void {
    analytics.userUnset(attribute);
  }

  /**
   * Track payment event
   *
   * @param payAmount Payment amount (in cents)
   * @param originalAmount Original amount (in yuan)
   * @param productId Product ID
   * @param currency Currency type
   * @param orderId Order number
   * @param orderType Order type (1=normal, 2=test)
   * @param payReason Payment reason
   * @param payMethod Payment method
   * @param payStatus Payment status (1=success, 2=processing, 3=failed)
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
   * Track ad load event
   *
   * @param adPlatform Ad aggregation platform
   * @param waterfallId Ad waterfall ID
   * @param sourceId Ad source ID
   * @param adType Ad type
   * @param adNetwork Ad network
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
   * Get device fingerprint ID (__fid)
   *
   * @returns Device fingerprint ID
   */
  static getFid(): string {
    return analytics.getFid();
  }

  /**
   * Get region
   *
   * @returns Region code
   */
  static getRegion(): string {
    return analytics.getRegion();
  }

  /**
   * Check if SDK has been initialized
   *
   * @returns Whether initialized
   */
  static isInitialized(): boolean {
    return analytics.isInitialized();
  }
}

export default AnalyticsHelper;
