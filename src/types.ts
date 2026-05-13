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
  pkgName: string;
  currentVersion: string;
  store: string;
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

export interface AnalyticsSDK extends EasAnalyticsAPI {}

export {};
