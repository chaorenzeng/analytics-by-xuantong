/**
 * EasAnalyticsAPI Constructor Registry
 *
 * Used for Node.js / server-side environments where there is no `window` global object.
 * The SDK constructor must be injected via registerSdkClass() before use.
 */

/** SDK constructor type */
type SdkClass = new (param: object) => object;

/** Globally registered EasAnalyticsAPI constructor */
let _registeredSdkClass: SdkClass | null = null;

/**
 * Register EasAnalyticsAPI constructor (server-side / Node.js usage)
 *
 * In server environments (e.g., egg), there is no window global object.
 * Manually inject the EasAnalyticsAPI constructor.
 *
 * @example
 * const { EasAnalyticsAPI } = require('easdata.yifan.min.js');
 * import { registerSdkClass } from 'analytics-by-xuantong';
 * registerSdkClass(EasAnalyticsAPI);
 */
export function registerSdkClass(sdkClass: SdkClass): void {
  _registeredSdkClass = sdkClass;
}

/**
 * Attempt to resolve EasAnalyticsAPI constructor from various sources.
 * Priority: manual registration > globalThis.EasAnalyticsAPI > window.EasAnalyticsAPI
 */
export function resolveSdkClass(): SdkClass | null {
  if (_registeredSdkClass) return _registeredSdkClass;

  // Browser environment: globalThis / window
  if (typeof globalThis !== 'undefined' && (globalThis as any).EasAnalyticsAPI) {
    return (globalThis as any).EasAnalyticsAPI;
  }
  if (typeof window !== 'undefined' && (window as any).EasAnalyticsAPI) {
    return (window as any).EasAnalyticsAPI;
  }

  return null;
}
