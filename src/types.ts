/**
 * 玄通数据埋点 SDK 类型定义
 *
 * 官方文档版本：5.3.4
 *
 * 根据官方文档：
 * 1. 用户识别规则：访客ID(__did)、账号ID(__bid)、玄通用户ID(__fid)
 * 2. 属性规范：事件属性、用户属性、公共事件属性
 * 3. 初始化顺序：创建实例 → 设置访客ID/账户ID → 设置公共属性 → 调用init()
 *
 * 系统预置字段（需自行上报）：
 * - __activite_days: 活跃天数，使用 userAdd 每日首次打开调用一次
 * - __first_start_time: 首次启动时间（十位时间戳），使用 userSetOnce 游戏首次启动调用一次
 * - __first_version: 首次登录版本号，使用 userSetOnce 游戏首次启动调用一次
 *
 * 系统预置事件（需自行上报）：
 * - launch: 应用启动，记录APP打开
 * - userlogin: 用户登录，记录用户登录帐号
 * - eas_app_end: 用户关闭APP，记录关闭APP和调入后台
 */

/**
 * 玄通 SDK 配置参数接口
 *
 * 必填参数：
 * - appId: 项目 APP ID，必需，可在玄通数据后台项目管理页查看
 * - requestUrl: 上报地址，必需
 *   - 国内：https://e5log1.fineboost.cn/track/h5/
 *   - 国外：https://e5log1.fineboost.com/track/h5/
 * - regUrl: 请求reg地址，必需
 *   - 国内：https://spatial.fineboost.cn/egs
 *   - 国外：https://spatial.fineboost.com/egs
 * - fidUrl: 请求fid地址，必需
 *   - 国内：https://epcfg.fineboost.cn/sapi/v5
 *   - 国外：https://epcfg.fineboost.com/sapi/v5
 * - pkgName: 包名（平台应用id），根据规则上传
 * - currentVersion: 当前版本，游戏/应用当前版本号
 * - store: 投放市场，国内涉及方投归因小游戏必须按规则填写
 *   - 微信: wx
 *   - 抖音: tt
 *   - 美团: mt
 *
 * 可选参数：
 * - logShow: 日志打印，默认true，false不输出log日志
 * - cors: 跨域配置，默认false，true支持跨域【5.2.3及以上版本支持】
 * - enable: 是否启用埋点，默认true
 * - debug: 调试模式，默认false，开启后输出调试日志
 * - gettimeUrl: 获取服务器时间戳地址（可选），调用getTime接口必须配置
 *   - 国内：https://spatial.fineboost.cn/gettime
 *   - 国外：https://spatial.fineboost.com/gettime
 * - attrInfoUrl: 方投归因信息地址（可选），调用getAttrInfo接口必须配置
 *   - 国内：https://ft-att.fineboost.cn/attr/v1/getInfo
 * - testMode: 测试模式，1上报测试数据，默认0【5.2.3及以上版本支持】
 *
 * 注意：请求域名在微信、抖音小游戏后台request合法域名字段需配置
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
 * 事件属性接口
 *
 * 根据官方属性规范：
 * - 事件名：字母开头，可包含数字、字母和下划线，长度最大50字符
 * - 属性名：字母开头，可包含字母和下划线，长度最大50字符，不可以"__"开头
 * - 数据类型：string、int、numeric、double、datetime、timestamp、boolean、array
 */
export interface EventProperties {
  [key: string]: string | number | boolean | Date | undefined | null | any[];
}

/**
 * 用户属性接口
 *
 * 用户属性分类（根据官方文档）：
 * 1. 固定属性：注册时间、注册来源渠道、性别、用户名、首次付费时间等（使用 userSetOnce）
 * 2. 最新状态：最后上线时间、最后付费时间等（使用 userSet）
 * 3. 累计值：累计付费次数、累计付费金额、累计登录次数等（使用 userAdd）
 */
export interface UserProperties {
  [key: string]: string | number | boolean | Date | undefined | null | any[];
}

export interface AnalyticsSDK extends EasAnalyticsAPI {}

export {};
