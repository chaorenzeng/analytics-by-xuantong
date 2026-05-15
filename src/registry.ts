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
 * Get the global object across environments.
 *
 * Uses globalThis when available (ES2020 / Node 12+),
 * falls back to window (browser).
 *
 * In Node.js < 12, this returns an empty object — but that's fine
 * because server-side usage requires explicit `registerSdkClass()` anyway.
 *
 * Supports Node.js 10+ and all modern browsers.
 */
function getGlobal(): any {
  if (typeof globalThis !== 'undefined') return globalThis;
  if (typeof window !== 'undefined') return window;
  return {};
}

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

  const g = getGlobal();

  // Browser environment: EasAnalyticsAPI on global object (from vendor script)
  if ((g as any).EasAnalyticsAPI) {
    return (g as any).EasAnalyticsAPI;
  }
  if (typeof window !== 'undefined' && (window as any).EasAnalyticsAPI) {
    return (window as any).EasAnalyticsAPI;
  }

  return null;
}
