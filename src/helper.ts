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
import analytics from './index';
import { registerSdkClass } from './registry';
import type { AnalyticsConfig, EventProperties, UserProperties } from './types';

// ─── Re-export ────────────────────────────────────────────────────────────────

export { registerSdkClass };

// ════════════════════════════════════════════════════════════════════════════════
// 第一部分：电商标准事件枚举
// ════════════════════════════════════════════════════════════════════════════════

/**
 * 电商标准事件名称
 *
 * 【基础事件】
 * - launch: 应用启动
 * - user_register: 用户注册
 * - userlogin: 用户登录
 * - eas_app_end: 用户关闭APP
 *
 * 【行为路径类】
 * - page_view: 页面进入/离开
 * - click: 点击元素
 * - scroll: 页面滚动
 * - share: 用户分享
 * - search: 搜索
 *
 * 【商品流程埋点】
 * - product_expose: 商品在列表中曝光
 * - product_click: 点击商品进入详情
 * - product_detail_view: 商品详情页加载完成
 * - product_detail_duration: 离开商详页时上报
 * - add_to_cart: 加入购物车
 * - remove_from_cart: 从购物车删除
 * - create_order: 提交订单
 * - payment_success: 支付成功
 * - payment_failure: 支付失败
 * - favorite: 收藏商品
 * - one_click_upload: 一件上传
 * - product_share: 分享商品
 * - submit_review: 发表评价
 */
export const EcommerceEvent = {
  // 基础事件
  LAUNCH: 'launch',
  USER_REGISTER: 'user_register',
  USER_LOGIN: 'userlogin',
  APP_END: 'eas_app_end',

  // 行为路径类
  PAGE_VIEW: 'page_view',
  CLICK: 'click',
  SCROLL: 'scroll',
  SHARE: 'share',
  SEARCH: 'search',

  // 商品流程埋点
  PRODUCT_EXPOSE: 'product_expose',
  PRODUCT_CLICK: 'product_click',
  PRODUCT_DETAIL_VIEW: 'product_detail_view',
  PRODUCT_DETAIL_DURATION: 'product_detail_duration',
  ADD_TO_CART: 'add_to_cart',
  REMOVE_FROM_CART: 'remove_from_cart',
  CREATE_ORDER: 'create_order',
  PAYMENT_SUCCESS: 'payment_success',
  PAYMENT_FAILURE: 'payment_failure',
  FAVORITE: 'favorite',
  ONE_CLICK_UPLOAD: 'one_click_upload',
  PRODUCT_SHARE: 'product_share',
  SUBMIT_REVIEW: 'submit_review',
} as const;

export type EcommerceEventName = typeof EcommerceEvent[keyof typeof EcommerceEvent];

// ════════════════════════════════════════════════════════════════════════════════
// 第二部分：电商标准事件属性类型定义
// ════════════════════════════════════════════════════════════════════════════════

// ─── 公共属性 ─────────────────────────────────────────────────────────────────

/**
 * 公共属性 - 所有事件均可携带的基础信息
 *
 * 【register_channel 注册渠道】
 * - 类型: string
 * - 说明: 用户注册渠道
 * - 取值: wx(微信)、qq(QQ)、tb(淘宝)、phone(电话)
 *
 * 【account_id 账户ID】
 * - 类型: string
 * - 说明: 用户账户唯一标识
 */
export interface CommonProperties extends EventProperties {
  /**
   * 注册渠道
   * @description 用户注册渠道
   * @type string
   * @example 'wx' | 'qq' | 'tb' | 'phone'
   */
  register_channel?: string;

  /**
   * 账户ID
   * @description 用户账户唯一标识
   * @type string
   * @example 'user_123456'
   */
  account_id?: string;
}

/**
 * 注册渠道枚举
 */
export type RegisterChannel = 'wx' | 'qq' | 'tb' | 'phone';

/**
 * 登录类型枚举
 */
export type LoginType = 'wx' | 'qq' | 'tb' | 'phone';

// ─── 页面属性 ─────────────────────────────────────────────────────────────────

/**
 * 页面属性 - page_view 事件属性
 *
 * 【page_name 页面名称】
 * - 类型: string
 * - 说明: 页面名称标识
 * - 取值: homepage(首页)、category(分类页)、product_detail(商品详情页)、search_result(搜索结果页)、cart(购物车页)、checkout(结算页)、order_confirm(订单确认页)、payment(支付页)、order_list(我的订单页)、user_center(个人中心)、coupon_center(优惠券中心)
 *
 * 【page_url 页面url】
 * - 类型: string
 * - 说明: 页面完整URL
 *
 * 【refer_page 来源页面】
 * - 类型: string
 * - 说明: 用户到达当前页面前的上一个页面名称
 *
 * 【duration 时长】
 * - 类型: int
 * - 说明: 页面停留时长（秒）
 */
export interface EcommercePageViewProperties extends EventProperties {
  /**
   * 页面名称
   * @description 页面名称标识
   * @type string
   * @example 'homepage' | 'category' | 'product_detail' | 'search_result' | 'cart' | 'checkout' | 'order_confirm' | 'payment' | 'order_list' | 'user_center' | 'coupon_center'
   */
  page_name?: string;

  /**
   * 页面URL
   * @description 页面完整URL
   * @type string
   * @example '/product/123.html'
   */
  page_url?: string;

  /**
   * 来源页面
   * @description 用户到达当前页面前的上一个页面名称
   * @type string
   * @example 'homepage' | 'search_result'
   */
  refer_page?: string;

  /**
   * 页面停留时长
   * @description 页面停留时长（秒）
   * @type int
   * @example 30
   */
  duration?: number;
}

/**
 * 页面名称枚举
 */
export type PageName =
  | 'homepage'           // 首页
  | 'category'          // 分类页
  | 'product_detail'     // 商品详情页
  | 'search_result'      // 搜索结果页
  | 'cart'              // 购物车页
  | 'checkout'          // 结算页（填写订单）
  | 'order_confirm'      // 订单确认页
  | 'payment'           // 支付页
  | 'order_list'        // 我的订单页
  | 'user_center'       // 个人中心
  | 'coupon_center';    // 优惠券中心

// ─── 点击属性 ─────────────────────────────────────────────────────────────────

/**
 * 点击属性 - click 事件属性
 *
 * 【element_type 元素类型】
 * - 类型: string
 * - 说明: 点击的元素类型
 * - 取值: button(按钮)、link(链接)、image(图片)
 *
 * 【element_name 元素名称】
 * - 类型: string
 * - 说明: 点击的元素名称
 *
 * 【element_id 元素id】
 * - 类型: int
 * - 说明: 点击的元素ID
 */
export interface EcommerceClickProperties extends EventProperties {
  /**
   * 元素类型
   * @description 点击的元素类型
   * @type string
   * @example 'button' | 'link' | 'image'
   */
  element_type?: string;

  /**
   * 元素名称
   * @description 点击的元素名称
   * @type string
   * @example '立即购买按钮'
   */
  element_name?: string;

  /**
   * 元素ID
   * @description 点击的元素ID
   * @type string | number
   * @example 'btn_buy' 或 1001
   */
  element_id?: string | number;
}

/**
 * 元素类型枚举
 */
export type ElementType = 'button' | 'link' | 'image';

// ─── 滚动属性 ─────────────────────────────────────────────────────────────────

/**
 * 滚动属性 - scroll 事件属性
 *
 * 【scroll_depth 滚动深度百分比】
 * - 类型: int
 * - 说明: 页面滚动深度百分比（0-100）
 */
export interface ScrollProperties extends EventProperties {
  /**
   * 滚动深度百分比
   * @description 页面滚动深度百分比（0-100）
   * @type int
   * @example 50
   */
  scroll_depth?: number;
}

// ─── 分享属性 ─────────────────────────────────────────────────────────────────

/**
 * 分享属性 - share/product_share 事件属性
 *
 * 【share_target 分享目标】
 * - 类型: string
 * - 说明: 分享目标平台
 * - 取值: wx(微信好友)、wb(新浪微博)、qq_zone(QQ空间)、qq_friend(QQ好友)、link(链接)
 *
 * 【share_content_type 分享内容类型】
 * - 类型: string
 * - 说明: 分享内容类型
 * - 取值: store(店铺)、product(商品)
 *
 * 【share_content 分享内容】
 * - 类型: string
 * - 说明: 分享内容ID，如店铺id、商品id
 */
export interface ShareProperties extends EventProperties {
  /**
   * 分享目标
   * @description 分享目标平台
   * @type string
   * @example 'wx' | 'wb' | 'qq_zone' | 'qq_friend' | 'link'
   */
  share_target?: string;

  /**
   * 分享内容类型
   * @description 分享内容类型（类型已放开为 string，可直接传入新值）
   * @type string
   * @example 'store' | 'product'
   */
  share_content_type?: string;

  /**
   * 分享内容
   * @description 分享内容ID，如店铺id、商品id
   * @type string
   * @example 'store_123' | 'product_456'
   */
  share_content?: string;
}

/**
 * 分享内容类型枚举（仅作参考）
 */
export type ShareContentType = 'store' | 'product';

/**
 * 分享目标枚举
 */
export type ShareTarget = 'wx' | 'wb' | 'qq_zone' | 'qq_friend' | 'link';

// ─── 搜索属性 ─────────────────────────────────────────────────────────────────

/**
 * 搜索属性 - search 事件属性
 *
 * 【search_keyword 搜索关键字】
 * - 类型: string
 * - 说明: 用户搜索的关键字
 *
 * 【search_result_count 搜索结果个数】
 * - 类型: int
 * - 说明: 搜索结果数量
 *
 * 【search_type 搜索类型】
 * - 类型: string
 * - 说明: 搜索类型
 * - 取值: store(店铺)、product(商品)、image(图片)
 */
export interface SearchProperties extends EventProperties {
  /**
   * 搜索关键字
   * @description 用户搜索的关键字
   * @type string
   * @example '运动鞋'
   */
  search_keyword?: string;

  /**
   * 搜索结果个数
   * @description 搜索结果数量
   * @type int
   * @example 100
   */
  search_result_count?: number;

  /**
   * 搜索类型
   * @description 搜索类型（类型已放开为 string，可直接传入新值）
   * @type string
   * @example 'product' | 'store' | 'image'
   */
  search_type?: string;
}

/**
 * 搜索类型枚举（仅作参考）
 */
export type SearchType = 'product' | 'store' | 'image';

// ─── 商品属性 ─────────────────────────────────────────────────────────────────

/**
 * 商品通用属性 - 商品相关事件的共享属性
 *
 * 【product_id 商品id】
 * - 类型: string
 * - 说明: 商品唯一标识
 *
 * 【product_name 商品名称】
 * - 类型: string
 * - 说明: 商品名称
 *
 * 【category 一级类目】
 * - 类型: string
 * - 说明: 商品所属一级类目
 *
 * 【store_id 店铺id】
 * - 类型: string
 * - 说明: 店铺唯一标识
 *
 * 【price 价格】
 * - 类型: numeric
 * - 说明: 商品价格（精确小数）
 *
 * 【position 位置索引】
 * - 类型: string
 * - 说明: 商品在列表中的位置索引
 *
 * 【source 来源】
 * - 类型: string
 * - 说明: 商品来源
 * - 取值: recommend(推荐)、search(搜索)、category(分类)
 */
export interface ProductProperties extends EventProperties {
  /**
   * 商品ID
   * @description 商品唯一标识
   * @type string
   * @example 'prod_123456'
   */
  product_id?: string;

  /**
   * 商品名称
   * @description 商品名称
   * @type string
   * @example '2024春季新品运动鞋'
   */
  product_name?: string;

  /**
   * 一级类目
   * @description 商品所属一级类目
   * @type string
   * @example '运动鞋' | '服装'
   */
  category?: string;

  /**
   * 店铺ID
   * @description 店铺唯一标识
   * @type string
   * @example 'store_789'
   */
  store_id?: string;

  /**
   * 价格
   * @description 商品价格（精确小数）
   * @type numeric
   * @example 299.00
   */
  price?: number;

  /**
   * 位置索引
   * @description 商品在列表中的位置索引
   * @type string
   * @example '0' | '1' | '2'
   */
  position?: string;

  /**
   * 来源
   * @description 商品来源（类型已放开为 string，可直接传入新值）
   * @type string
   * @example 'recommend' | 'search' | 'category'
   */
  source?: string;
}

/**
 * 商品来源枚举（仅作参考）
 */
export type ProductSource = 'recommend' | 'search' | 'category';

// ─── 商品曝光 ─────────────────────────────────────────────────────────────────

/**
 * 商品曝光属性 - product_expose 事件属性
 *
 * 继承自 ProductProperties，包含：
 * - product_id: 商品id
 * - product_name: 商品名称
 * - category: 一级类目
 * - store_id: 店铺id
 * - price: 价格
 * - position: 位置索引
 * - source: 来源
 */
export interface ProductExposeProperties extends ProductProperties {}

// ─── 商品点击 ─────────────────────────────────────────────────────────────────

/**
 * 商品点击属性 - product_click 事件属性
 *
 * 继承自 ProductProperties，包含：
 * - product_id: 商品id
 * - product_name: 商品名称
 * - category: 一级类目
 * - store_id: 店铺id
 * - price: 价格
 * - source: 来源
 */
export interface ProductClickProperties extends ProductProperties {}

// ─── 商品详情 ─────────────────────────────────────────────────────────────────

/**
 * 商品详情属性 - product_detail_view 事件属性
 *
 * 继承自 ProductProperties，额外包含：
 * 【stock_status 库存状态】
 * - 类型: string
 * - 说明: 库存状态
 * - 取值: in_stock(有货)、out_of_stock(缺货)、back_order(可订购)
 */
export interface ProductDetailViewProperties extends ProductProperties {
  /**
   * 库存状态
   * @description 库存状态
   * @type string
   * @example 'in_stock' | 'out_of_stock' | 'back_order'
   */
  stock_status?: string;
}

/**
 * 库存状态枚举
 */
export type StockStatus = 'in_stock' | 'out_of_stock' | 'back_order';

/**
 * 商品详情时长属性 - product_detail_duration 事件属性
 *
 * 包含：
 * - product_id: 商品id
 * - store_id: 店铺id
 * - duration: 页面停留时长（秒）
 * - is_view_gallery: 是否看了主图轮播
 * - is_view_reviews: 是否看了评价
 */
export interface ProductDetailDurationProperties extends EventProperties {
  /**
   * 商品ID
   * @description 商品唯一标识
   * @type string
   */
  product_id?: string;

  /**
   * 店铺ID
   * @description 店铺唯一标识
   * @type string
   */
  store_id?: string;

  /**
   * 停留时长
   * @description 页面停留时长（秒）
   * @type int
   */
  duration?: number;

  /**
   * 是否看了主图轮播
   * @description 是否查看了商品主图轮播
   * @type string
   * @example 'true' | 'false'
   */
  is_view_gallery?: string;

  /**
   * 是否看了评价
   * @description 是否查看了商品评价
   * @type string
   * @example 'true' | 'false'
   */
  is_view_reviews?: string;
}

// ─── 购物车属性 ───────────────────────────────────────────────────────────────

/**
 * 购物车商品属性 - add_to_cart/remove_from_cart 事件属性
 *
 * 继承自 ProductProperties，额外包含：
 * 【sku_id SKU编码】
 * - 类型: string
 * - 说明: 商品SKU编码
 *
 * 【quantity 加购数量】
 * - 类型: int
 * - 说明: 加入购物车的数量
 *
 * 【cart_total 购物车内总数】
 * - 类型: int
 * - 说明: 购物车中商品总数
 */
export interface CartProperties extends ProductProperties {
  /**
   * SKU编码
   * @description 商品SKU编码
   * @type string
   * @example 'sku_123456'
   */
  sku_id?: string;

  /**
   * 加购数量
   * @description 加入购物车的数量
   * @type int
   * @example 2
   */
  quantity?: number;

  /**
   * 购物车内总数
   * @description 购物车中商品总数
   * @type int
   * @example 5
   */
  cart_total?: number;
}

// ─── 订单属性 ─────────────────────────────────────────────────────────────────

/**
 * 订单属性 - create_order 事件属性
 *
 * 【order_id 订单id】
 * - 类型: string
 * - 说明: 订单唯一标识
 *
 * 【product_list 订单列表】
 * - 类型: string
 * - 说明: 订单商品列表，含 product_id+quantity+price
 *
 * 【order_amount 订单金额】
 * - 类型: numeric
 * - 说明: 订单总金额
 */
export interface OrderProperties extends EventProperties {
  /**
   * 订单ID
   * @description 订单唯一标识
   * @type string
   * @example 'order_20240315_001'
   */
  order_id?: string;

  /**
   * 订单列表
   * @description 订单商品列表，含 product_id+quantity+price
   * @type string
   * @example '[{"product_id":"123","quantity":2,"price":299}]'
   */
  product_list?: string;

  /**
   * 订单金额
   * @description 订单总金额（精确小数）
   * @type numeric
   * @example 598.00
   */
  order_amount?: number;
}

// ─── 支付属性 ─────────────────────────────────────────────────────────────────

/**
 * 支付成功属性 - payment_success 事件属性
 *
 * 继承自 OrderProperties，额外包含：
 * 【payment_amount 支付金额】
 * - 类型: numeric
 * - 说明: 实际支付金额
 *
 * 【payment_method 支付方式】
 * - 类型: string
 * - 说明: 支付方式
 */
export interface PaymentSuccessProperties extends OrderProperties {
  /**
   * 支付金额
   * @description 实际支付金额（精确小数）
   * @type numeric
   * @example 588.00
   */
  payment_amount?: number;

  /**
   * 支付方式
   * @description 支付方式
   * @type string
   * @example 'wechat' | 'alipay' | 'credit_card'
   */
  payment_method?: string;
}

/**
 * 支付失败属性 - payment_failure 事件属性
 *
 * 【order_id 订单id】
 * - 类型: string
 * - 说明: 订单唯一标识
 *
 * 【fail_reason 失败原因】
 * - 类型: string
 * - 说明: 支付失败原因
 *
 * 【payment_method 支付方式】
 * - 类型: string
 * - 说明: 支付方式
 */
export interface PaymentFailureProperties extends EventProperties {
  /**
   * 订单ID
   * @description 订单唯一标识
   * @type string
   */
  order_id?: string;

  /**
   * 失败原因
   * @description 支付失败原因
   * @type string
   * @example '余额不足' | '网络超时'
   */
  fail_reason?: string;

  /**
   * 支付方式
   * @description 支付方式
   * @type string
   */
  payment_method?: string;
}

// ─── 收藏属性 ─────────────────────────────────────────────────────────────────

/**
 * 收藏属性 - favorite 事件属性
 *
 * 【product_id 商品id】
 * - 类型: string
 * - 说明: 商品唯一标识
 *
 * 【action 动作】
 * - 类型: string
 * - 说明: 收藏/取消收藏
 * - 取值: add(添加)、remove(移除)
 */
export interface FavoriteProperties extends EventProperties {
  /**
   * 商品ID
   * @description 商品唯一标识
   * @type string
   */
  product_id?: string;

  /**
   * 动作
   * @description 收藏/取消收藏（类型已放开为 string，可直接传入新值）
   * @type string
   * @example 'add' | 'remove'
   */
  action?: string;
}

/**
 * 收藏动作枚举（仅作参考）
 */
export type FavoriteAction = 'add' | 'remove';

// ─── 一键上传属性 ─────────────────────────────────────────────────────────────

/**
 * 一键上传属性 - one_click_upload 事件属性
 *
 * 【ecommerce_platform 电商平台】
 * - 类型: string
 * - 说明: 电商平台名称
 *
 * 【platform_type 平台类型】
 * - 类型: string
 * - 说明: 平台类型
 * - 取值: 国内、海外
 */
export interface OneClickUploadProperties extends EventProperties {
  /**
   * 电商平台
   * @description 电商平台名称
   * @type string
   * @example 'taobao' | 'jd'
   */
  ecommerce_platform?: string;

/**
 * 平台类型
 * @description 平台类型（类型已放开为 string，可直接传入新值）
 * @type string
 * @example 'domestic' | 'overseas'
 */
  platform_type?: string;
}

/**
 * 平台类型枚举（仅作参考）
 */
export type PlatformType = 'domestic' | 'overseas';

// ─── 分享商品属性 ─────────────────────────────────────────────────────────────

/**
 * 分享商品属性 - product_share 事件属性
 *
 * 【product_id 商品id】
 * - 类型: string
 * - 说明: 商品唯一标识
 *
 * 【share_target 分享方式】
 * - 类型: string
 * - 说明: 分享方式
 * - 取值: 微信好友、下载图片
 */
export interface ProductShareProperties extends EventProperties {
  /**
   * 商品ID
   * @description 商品唯一标识
   * @type string
   */
  product_id?: string;

  /**
   * 分享方式
   * @description 分享方式
   * @type string
   * @example 'wechat_friend' | 'download_image'
   */
  share_target?: string;
}

// ─── 发表评价属性 ─────────────────────────────────────────────────────────────

/**
 * 发表评价属性 - submit_review 事件属性
 *
 * 【product_id 商品id】
 * - 类型: string
 * - 说明: 商品唯一标识
 *
 * 【rating 评分】
 * - 类型: int
 * - 说明: 评分（1-5分）
 *
 * 【has_images 是否带图】
 * - 类型: string
 * - 说明: 是否带有图片评价
 */
export interface SubmitReviewProperties extends EventProperties {
  /**
   * 商品ID
   * @description 商品唯一标识
   * @type string
   */
  product_id?: string;

  /**
   * 评分
   * @description 评分（1-5分）
   * @type int
   * @example 5
   */
  rating?: number;

  /**
   * 是否带图
   * @description 是否带有图片评价
   * @type string
   * @example 'yes' | 'no'
   */
  has_images?: string;
};

// ════════════════════════════════════════════════════════════════════════════════
// 第三部分：用户属性类型定义
// ════════════════════════════════════════════════════════════════════════════════

/**
 * 电商用户属性 - 用户相关属性
 *
 * 【account_id 账户ID】
 * - 类型: string
 * - 接口: user_setonce
 * - 说明: 账号ID（多角色场景）
 *
 * 【register_channel 注册渠道】
 * - 类型: string
 * - 接口: user_setonce
 * - 取值: wx、qq、tb、phone
 *
 * 【phone 绑定手机号】
 * - 类型: string
 * - 接口: user_setonce
 * - 说明: 绑定账号时上传，没有则为空string
 *
 * 【email 绑定邮箱】
 * - 类型: string
 * - 接口: user_setonce
 * - 说明: 绑定账号时上传，没有则为空string
 *
 * 【register_time 注册时间】
 * - 类型: datetime
 * - 接口: user_setonce
 *
 * 【first_login_time 首次登录时间】
 * - 类型: datetime
 * - 接口: user_setonce
 *
 * 【last_login_time 最后登录时间】
 * - 类型: datetime
 * - 接口: user_set
 *
 * 【first_pay_time 首次付费时间】
 * - 类型: datetime
 * - 接口: user_setonce
 *
 * 【last_pay_time 最后付费时间】
 * - 类型: datetime
 * - 接口: user_set
 *
 * 【total_revenue 累计付费金额】
 * - 类型: numeric
 * - 接口: user_add
 *
 * 【total_login 累计登录次数】
 * - 类型: int
 * - 接口: user_add
 *
 * 【total_order 累计订单数量】
 * - 类型: int
 * - 接口: user_add
 */
export interface EcommerceUserProperties extends UserProperties {
  /**
   * 账户ID
   * @description 账号ID（多角色场景）
   * @type string
   * @接口 user_setonce
   */
  account_id?: string;

  /**
   * 注册渠道
   * @description 用户注册渠道
   * @type string
   * @取值 'wx' | 'qq' | 'tb' | 'phone'
   * @接口 user_setonce
   */
  register_channel?: string;

  /**
   * 绑定手机号
   * @description 绑定账号时上传，没有则为空string
   * @type string
   * @接口 user_setonce
   */
  phone?: string;

  /**
   * 绑定邮箱
   * @description 绑定账号时上传，没有则为空string
   * @type string
   * @接口 user_setonce
   */
  email?: string;

  /**
   * 注册时间
   * @description 账号新增时设置
   * @type datetime (格式: yyyy-MM-dd HH:mm:ss)
   * @接口 user_setonce
   */
  register_time?: string;

  /**
   * 首次登录时间
   * @description 首次登录时记录
   * @type datetime (格式: yyyy-MM-dd HH:mm:ss)
   * @接口 user_setonce
   */
  first_login_time?: string;

  /**
   * 最后登录时间
   * @description 每次登出时设置
   * @type datetime (格式: yyyy-MM-dd HH:mm:ss)
   * @接口 user_set
   */
  last_login_time?: string;

  /**
   * 首次付费时间
   * @description 首次付费时记录
   * @type datetime (格式: yyyy-MM-dd HH:mm:ss)
   * @接口 user_setonce
   */
  first_pay_time?: string;

  /**
   * 最后付费时间
   * @description 每次付费时覆盖原来记录
   * @type datetime (格式: yyyy-MM-dd HH:mm:ss)
   * @接口 user_set
   */
  last_pay_time?: string;

  /**
   * 累计付费金额
   * @description 每次付费完成时累加
   * @type numeric
   * @接口 user_add
   */
  total_revenue?: number;

  /**
   * 累计登录次数
   * @description 每次登录时累加
   * @type int
   * @接口 user_add
   */
  total_login?: number;

  /**
   * 累计订单数量
   * @description 每次订单完成时累加
   * @type int
   * @接口 user_add
   */
  total_order?: number;
}

// ════════════════════════════════════════════════════════════════════════════════
// 第四部分：通用调用方法类
// ════════════════════════════════════════════════════════════════════════════════

/** Safely get current page path (compatible with Node.js) */
function getPathname(): string {
  if (typeof window !== 'undefined' && window.location) {
    return window.location.pathname;
  }
  return '';
}

/** Safely get current page URL (compatible with Node.js), returns decoded URL (Chinese characters not encoded) */
function getHref(): string {
  if (typeof window !== 'undefined' && window.location) {
    try {
      return decodeURIComponent(window.location.href);
    } catch {
      return window.location.href;
    }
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

/** Safely get referrer URL (compatible with Node.js), returns decoded URL (Chinese characters not encoded) */
function getReferrer(): string {
  if (typeof document !== 'undefined') {
    try {
      return decodeURIComponent(document.referrer);
    } catch {
      return document.referrer;
    }
  }
  return '';
}

/**
 * AnalyticsHelper utility class
 *
 * Provides static method wrappers for simplified tracking calls.
 * Includes both basic SDK methods and e-commerce specific tracking methods.
 */
export class AnalyticsHelper {
  // ─── 初始化方法 ─────────────────────────────────────────────────────────────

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

  // ─── 基础事件 ────────────────────────────────────────────────────────────────

  /**
   * 记录应用启动
   *
   * 【事件】launch
   * 【说明】记录APP打开
   * 【采集时机】SDK系统采集
   */
  static trackLaunch(): void {
    analytics.track(EcommerceEvent.LAUNCH);
  }

  /**
   * 用户注册
   *
   * 【事件】user_register
   * 【采集时机】注册成功时
   */
  static trackUserRegister(properties?: {
    register_channel?: string;
    invite_code?: string;
    account_id?: string;
  }): void {
    analytics.track(EcommerceEvent.USER_REGISTER, properties);
  }

  /**
   * 用户登录
   *
   * 【事件】userlogin
   * 【采集时机】登录成功时
   */
  static trackUserLogin(properties?: {
    login_type?: string;
    account_id?: string;
  }): void {
    analytics.track(EcommerceEvent.USER_LOGIN, properties);
  }

  /**
   * 应用关闭
   *
   * 【事件】eas_app_end
   * 【采集时机】关闭APP或调入后台时
   */
  static trackAppEnd(properties?: {
    /**
     * 退出类型
     * @description 退出类型（类型已放开为 string，可直接传入新值）
     * @type string
     * @example 'normal' | 'crash'
     */
    exit_type?: string;
    last_page?: string;
    duration?: number;
  }): void {
    analytics.track(EcommerceEvent.APP_END, properties);
  }

  // ─── 行为路径类事件 ──────────────────────────────────────────────────────────

  /**
   * Page view event
   *
   * Auto-fills default properties: page name, URL, title, referrer.
   *
   * @param properties Page view properties (optional)
   */
  static trackPageView(properties?: EcommercePageViewProperties): void {
    const defaultProperties: EcommercePageViewProperties = {
      page_name: properties?.page_name || (getPathname() as PageName),
      page_url: getHref(),
      refer_page: getReferrer(),
    };

    analytics.track(EcommerceEvent.PAGE_VIEW, { ...defaultProperties, ...properties });
  }

  /**
   * 元素点击
   *
   * 【事件】click
   * 【采集时机】用户点击元素时
   */
  static trackClick(properties?: EcommerceClickProperties): void {
    analytics.track(EcommerceEvent.CLICK, properties);
  }

  /**
   * 页面滚动
   *
   * 【事件】scroll
   * 【采集时机】页面滚动时（可抽样）
   */
  static trackScroll(properties?: ScrollProperties): void {
    analytics.track(EcommerceEvent.SCROLL, properties);
  }

  /**
   * 用户分享
   *
   * 【事件】share
   * 【采集时机】分享操作完成时
   */
  static trackShare(properties?: ShareProperties): void {
    analytics.track(EcommerceEvent.SHARE, properties);
  }

  /**
   * 搜索
   *
   * 【事件】search
   * 【采集时机】搜索结果返回时
   */
  static trackSearch(properties?: SearchProperties): void {
    analytics.track(EcommerceEvent.SEARCH, properties);
  }

  // ─── 商品流程事件 ────────────────────────────────────────────────────────────

  /**
   * 商品曝光
   *
   * 【事件】product_expose
   * 【说明】商品在列表中曝光
   * 【采集时机】商品进入可视区域时
   */
  static trackProductExpose(properties?: ProductExposeProperties): void {
    analytics.track(EcommerceEvent.PRODUCT_EXPOSE, properties);
  }

  /**
   * 商品点击
   *
   * 【事件】product_click
   * 【说明】点击商品进入详情
   * 【采集时机】点击商品卡片时
   */
  static trackProductClick(properties?: ProductClickProperties): void {
    analytics.track(EcommerceEvent.PRODUCT_CLICK, properties);
  }

  /**
   * 商品详情页加载
   *
   * 【事件】product_detail_view
   * 【说明】商品详情页加载完成
   * 【采集时机】商品详情页加载完成时
   */
  static trackProductDetailView(properties?: ProductDetailViewProperties): void {
    analytics.track(EcommerceEvent.PRODUCT_DETAIL_VIEW, properties);
  }

  /**
   * 离开商品详情页
   *
   * 【事件】product_detail_duration
   * 【说明】离开商详页时上报
   * 【采集时机】离开商品详情页时
   */
  static trackProductDetailDuration(properties?: ProductDetailDurationProperties): void {
    analytics.track(EcommerceEvent.PRODUCT_DETAIL_DURATION, properties);
  }

  /**
   * 加入购物车
   *
   * 【事件】add_to_cart
   * 【采集时机】点击加入购物车按钮时
   */
  static trackAddToCart(properties?: CartProperties): void {
    analytics.track(EcommerceEvent.ADD_TO_CART, properties);
  }

  /**
   * 从购物车删除
   *
   * 【事件】remove_from_cart
   * 【采集时机】从购物车删除商品时
   */
  static trackRemoveFromCart(properties?: CartProperties): void {
    analytics.track(EcommerceEvent.REMOVE_FROM_CART, properties);
  }

  /**
   * 提交订单
   *
   * 【事件】create_order
   * 【采集时机】点击提交订单按钮时
   */
  static trackCreateOrder(properties?: OrderProperties): void {
    analytics.track(EcommerceEvent.CREATE_ORDER, properties);
  }

  /**
   * 支付成功
   *
   * 【事件】payment_success
   * 【采集时机】支付成功回调时
   */
  static trackPaymentSuccess(properties?: PaymentSuccessProperties): void {
    analytics.track(EcommerceEvent.PAYMENT_SUCCESS, properties);
  }

  /**
   * 支付失败
   *
   * 【事件】payment_failure
   * 【采集时机】支付失败时
   */
  static trackPaymentFailure(properties?: PaymentFailureProperties): void {
    analytics.track(EcommerceEvent.PAYMENT_FAILURE, properties);
  }

  /**
   * 收藏商品
   *
   * 【事件】favorite
   * 【采集时机】收藏/取消收藏操作时
   */
  static trackFavorite(properties?: FavoriteProperties): void {
    analytics.track(EcommerceEvent.FAVORITE, properties);
  }

  /**
   * 一键上传
   *
   * 【事件】one_click_upload
   * 【采集时机】一键上传操作完成时
   */
  static trackOneClickUpload(properties?: OneClickUploadProperties): void {
    analytics.track(EcommerceEvent.ONE_CLICK_UPLOAD, properties);
  }

  /**
   * 分享商品
   *
   * 【事件】product_share
   * 【采集时机】分享商品操作完成时
   */
  static trackProductShare(properties?: ProductShareProperties): void {
    analytics.track(EcommerceEvent.PRODUCT_SHARE, properties);
  }

  /**
   * 发表评价
   *
   * 【事件】submit_review
   * 【采集时机】提交评价成功时
   */
  static trackSubmitReview(properties?: SubmitReviewProperties): void {
    analytics.track(EcommerceEvent.SUBMIT_REVIEW, properties);
  }

  // ─── 通用事件 ────────────────────────────────────────────────────────────────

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
  static trackProductView(properties: ProductProperties): void {
    analytics.track('product_view', properties);
  }

  /**
   * Checkout event
   *
   * @param properties Order properties
   */
  static trackCheckout(properties: ProductProperties): void {
    analytics.track('checkout', properties);
  }

  /**
   * Purchase complete event
   *
   * @param properties Order properties
   */
  static trackPurchase(properties: ProductProperties): void {
    analytics.track('purchase', properties);
  }

  // ─── 用户属性方法 ────────────────────────────────────────────────────────────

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

  // ─── 支付事件 ────────────────────────────────────────────────────────────────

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

  // ─── 工具方法 ────────────────────────────────────────────────────────────────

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

// ════════════════════════════════════════════════════════════════════════════════
// 导出所有类型
// ════════════════════════════════════════════════════════════════════════════════

export default AnalyticsHelper;
