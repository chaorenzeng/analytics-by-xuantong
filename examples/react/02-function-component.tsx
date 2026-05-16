/**
 * 示例 2：React 函数组件中使用埋点（推荐写法）
 */

import React, { useEffect, useCallback } from 'react';
import AnalyticsHelper from 'analytics-by-xuantong';
import { EcommerceEvent } from 'analytics-by-xuantong/helper';


// ========== 页面级埋点 ==========

interface PageProps {
  pageName: string;
}

/**
 * 页面浏览埋点 Hook
 */
function usePageTracking(pageName: string) {
  useEffect(() => {
    // 页面浏览
    AnalyticsHelper.track(EcommerceEvent.PAGE_VIEW, {
      page_name: pageName,
    });

    // 如果需要记录页面停留时长，可以在组件卸载时处理
    const startTime = Date.now();

    return () => {
      const duration = Math.round((Date.now() - startTime) / 1000);
      // 可以发送自定义停留时长事件
      AnalyticsHelper.track('page_stay_duration', {
        page_name: pageName,
        duration_seconds: duration,
      });
    };
  }, [pageName]);
}


// ========== 示例页面组件 ==========

/**
 * 商品列表页
 */
function ProductListPage() {
  usePageTracking('product_list');

  return (
    <div>
      <h1>商品列表</h1>
      {/* 商品列表 */}
    </div>
  );
}

/**
 * 商品详情页
 */
interface ProductDetailProps {
  productId: string;
  productName: string;
  price: number;
  stockStatus: string;
}

function ProductDetailPage({ productId, productName, price, stockStatus }: ProductDetailProps) {
  usePageTracking('product_detail');

  // 商品详情浏览（带额外参数）
  useEffect(() => {
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_DETAIL_VIEW, {
      product_id: productId,
      product_name: productName,
      price,
      stock_status: stockStatus,
    });
  }, [productId]);

  const handleAddToCart = useCallback(() => {
    AnalyticsHelper.track(EcommerceEvent.ADD_TO_CART, {
      product_id: productId,
      product_name: productName,
      quantity: 1,
      price,
    });
  }, [productId, productName, price]);

  return (
    <div>
      <h1>{productName}</h1>
      <p>¥{price}</p>
      <p>库存：{stockStatus}</p>
      <button onClick={handleAddToCart}>加入购物车</button>
    </div>
  );
}


// ========== 通用事件追踪 Hook ==========

/**
 * 追踪点击事件的 Hook
 */
function useTrackClick() {
  const trackClick = useCallback((elementId: string, elementType: string, extra?: Record<string, any>) => {
    AnalyticsHelper.trackClick({
      element_id: elementId,
      element_type: elementType,
      ...extra,
    });
  }, []);

  return trackClick;
}

/**
 * 使用示例
 */
function ClickTrackerExample() {
  const trackClick = useTrackClick();

  return (
    <div>
      <button
        onClick={() => trackClick('btn_search', 'button', { source: 'home' })}
      >
        搜索
      </button>

      <button
        onClick={() => trackClick('btn_filter', 'button', { filter_type: 'price' })}
      >
        筛选
      </button>
    </div>
  );
}


// ========== 搜索事件 ==========

function useSearchTracking() {
  const handleSearch = useCallback((keyword: string, resultCount: number) => {
    AnalyticsHelper.track(EcommerceEvent.SEARCH, {
      search_keyword: keyword,
      search_result_count: resultCount,
    });
  }, []);

  return handleSearch;
}

export {
  usePageTracking,
  useTrackClick,
  useSearchTracking,
  ProductListPage,
  ProductDetailPage,
  ClickTrackerExample,
};
