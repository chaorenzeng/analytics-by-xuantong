/**
 * 示例 3：React Context 方式使用埋点
 *
 * 适用场景：
 * - 需要在 Context 中配置 SDK
 * - 需要注入自定义的追踪函数
 * - 需要统一管理埋点逻辑
 */

import React, { createContext, useContext, useEffect, useCallback, useMemo } from 'react';
import AnalyticsHelper from 'analytics-by-xuantong';
import { EcommerceEvent } from 'analytics-by-xuantong/helper';


// ========== 类型定义 ==========

interface AnalyticsContextValue {
  // 基础追踪
  track: (event: string, properties?: Record<string, any>) => void;
  trackPageView: (pageName: string, extra?: Record<string, any>) => void;
  trackClick: (elementId: string, elementType: string, extra?: Record<string, any>) => void;

  // 电商事件
  trackProductClick: (productId: string, extra?: Record<string, any>) => void;
  trackAddToCart: (productId: string, quantity: number, price: number, extra?: Record<string, any>) => void;
  trackPurchase: (orderId: string, amount: number, extra?: Record<string, any>) => void;

  // 用户身份
  login: (userId: string) => void;
  logout: () => void;
  setVisitor: (visitorId: string) => void;

  // 状态
  isReady: boolean;
}


// ========== Context 创建 ==========

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);


// ========== Provider 组件 ==========

interface AnalyticsProviderProps {
  children: React.ReactNode;
  config: {
    appId: string;
    requestUrl: string;
    regUrl: string;
    fidUrl: string;
    pkgName: string;
    currentVersion: string;
    store?: string;
    cors?: boolean;
    enable?: boolean;
  };
  userId?: string;         // 已登录用户 ID
  visitorId?: string;      // 访客 ID
}

function AnalyticsProvider({
  children,
  config,
  userId,
  visitorId,
}: AnalyticsProviderProps) {
  const [isReady, setIsReady] = React.useState(false);

  // 初始化 SDK
  useEffect(() => {
    AnalyticsHelper.init({
      ...config,
      store: config.store || 'web',
      cors: config.cors ?? true,
      enable: config.enable ?? true,
    });

    // 设置用户身份（必须在 start 之前）
    if (visitorId) {
      AnalyticsHelper.setVisitor(visitorId);
    }
    if (userId) {
      AnalyticsHelper.login(userId);
    }

    // 启动
    AnalyticsHelper.start();
    setIsReady(true);
  }, []);

  // 基础追踪
  const track = useCallback((event: string, properties?: Record<string, any>) => {
    AnalyticsHelper.track(event, properties);
  }, []);

  const trackPageView = useCallback((pageName: string, extra?: Record<string, any>) => {
    AnalyticsHelper.track(EcommerceEvent.PAGE_VIEW, {
      page_name: pageName,
      ...extra,
    });
  }, []);

  const trackClick = useCallback((elementId: string, elementType: string, extra?: Record<string, any>) => {
    AnalyticsHelper.trackClick({
      element_id: elementId,
      element_type: elementType,
      ...extra,
    });
  }, []);

  // 电商事件
  const trackProductClick = useCallback((productId: string, extra?: Record<string, any>) => {
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_CLICK, {
      product_id: productId,
      ...extra,
    });
  }, []);

  const trackAddToCart = useCallback((productId: string, quantity: number, price: number, extra?: Record<string, any>) => {
    AnalyticsHelper.track(EcommerceEvent.ADD_TO_CART, {
      product_id: productId,
      quantity,
      price,
      ...extra,
    });
  }, []);

  const trackPurchase = useCallback((orderId: string, amount: number, extra?: Record<string, any>) => {
    AnalyticsHelper.track(EcommerceEvent.PAYMENT_SUCCESS, {
      order_id: orderId,
      payment_amount: amount,
      ...extra,
    });
  }, []);

  // 用户身份
  const login = useCallback((userId: string) => {
    AnalyticsHelper.login(userId);
  }, []);

  const logout = useCallback(() => {
    AnalyticsHelper.logout();
  }, []);

  const setVisitor = useCallback((visitorId: string) => {
    AnalyticsHelper.setVisitor(visitorId);
  }, []);

  const value = useMemo(() => ({
    track,
    trackPageView,
    trackClick,
    trackProductClick,
    trackAddToCart,
    trackPurchase,
    login,
    logout,
    setVisitor,
    isReady,
  }), [track, trackPageView, trackClick, trackProductClick, trackAddToCart, trackPurchase, login, logout, setVisitor, isReady]);

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}


// ========== Hook 使用 ==========

/**
 * 在组件中使用 Analytics Context
 */
function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
}


// ========== 使用示例 ==========

/**
 * 商品卡片组件
 */
function ProductCardWithContext({ productId, productName, price }: {
  productId: string;
  productName: string;
  price: number;
}) {
  const { trackProductClick, trackAddToCart } = useAnalytics();

  const handleClick = () => {
    trackProductClick(productId, {
      product_name: productName,
      source: 'recommend',
    });
  };

  const handleAddToCart = () => {
    trackAddToCart(productId, 1, price, {
      product_name: productName,
    });
  };

  return (
    <div className="product-card">
      <h3>{productName}</h3>
      <p>¥{price}</p>
      <button onClick={handleClick}>查看详情</button>
      <button onClick={handleAddToCart}>加入购物车</button>
    </div>
  );
}

/**
 * 页面组件
 */
function PageWithContext({ pageName }: { pageName: string }) {
  const { trackPageView, trackClick, isReady } = useAnalytics();

  useEffect(() => {
    trackPageView(pageName);
  }, [pageName]);

  if (!isReady) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{pageName}</h1>
      <button onClick={() => trackClick('btn_back', 'button')}>返回</button>
    </div>
  );
}


// ========== 导出的实例引用 ==========

/**
 * 导出已实例化的 AnalyticsHelper 单例
 *
 * 类组件可直接 import 此实例，无需关心初始化
 *
 * @example
 * // 类组件写法
 * import { analyticsHelper } from './03-with-context';
 *
 * class ProductCard extends Component {
 *   componentDidMount() {
 *     analyticsHelper.track('product_expose', { product_id: 'xxx' });
 *   }
 *
 *   handleClick = () => {
 *     analyticsHelper.track(EcommerceEvent.PRODUCT_CLICK, {
 *       product_id: this.props.productId,
 *     });
 *   };
 * }
 *
 * // 或在组件中混合使用
 * import { analyticsHelper } from './03-with-context';
 * import { useAnalytics } from './03-with-context';
 *
 * class MyComponent extends Component {
 *   render() {
 *     return (
 *       <div>
 *         {/* 直接用实例 */}
 *         <button onClick={() => analyticsHelper.track('btn_click')}>点击</button>
 *
 *         {/* 或用 Hook */}
 *         <FunctionComponent />
 *       </div>
 *     );
 *   }
 * }
 */
const analyticsHelper = AnalyticsHelper;
export { analyticsHelper };


// ========== App 入口示例 ==========

/*
// App.tsx
import { AnalyticsProvider } from './examples/react/03-with-context';

function App() {
  return (
    <AnalyticsProvider
      config={{
        appId: 'your_app_id',
        requestUrl: 'https://e5log1.fineboost.cn/track/h5/',
        regUrl: 'https://spatial.fineboost.cn/egs',
        fidUrl: 'https://epcfg.fineboost.cn/sapi/v5',
        pkgName: 'com.xxx.xxx',
        currentVersion: '1.0.0',
      }}
      userId="user_12345"  // 可选：已登录用户
    >
      <Router>
        <Routes>
          <Route path="/product-list" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </Router>
    </AnalyticsProvider>
  );
}
*/


export {
  AnalyticsProvider,
  useAnalytics,
  ProductCardWithContext,
  PageWithContext,
};
