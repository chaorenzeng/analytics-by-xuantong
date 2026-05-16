/**
 * 示例 1：React 类组件中使用埋点
 */

import React, { Component } from 'react';
import AnalyticsHelper from 'analytics-by-xuantong';
import { EcommerceEvent } from 'analytics-by-xuantong/helper';

// ========== SDK 初始化（通常在 App 入口或独立初始化文件）==========

// 在入口文件（如 App.tsx 或 main.tsx）中初始化一次
// AnalyticsHelper.init({
//   appId: 'your_app_id',
//   requestUrl: 'https://e5log1.fineboost.cn/track/h5/',
//   regUrl: 'https://spatial.fineboost.cn/egs',
//   fidUrl: 'https://epcfg.fineboost.cn/sapi/v5',
//   pkgName: 'com.xxx.xxx',
//   currentVersion: '1.0.0',
//   store: 'wx',
//   cors: true,
//   enable: true,
// });
// AnalyticsHelper.start();


// ========== 类组件中使用 ==========

interface Props {
  productId: string;
  productName: string;
  price: number;
}

class ProductCard extends Component<Props> {
  componentDidMount() {
    // 商品曝光
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_EXPOSE, {
      product_id: this.props.productId,
      product_name: this.props.productName,
      price: this.props.price,
      position: '0',
    });
  }

  handleClick = () => {
    // 商品点击
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_CLICK, {
      product_id: this.props.productId,
      product_name: this.props.productName,
      source: 'list',
    });
  };

  handleAddToCart = () => {
    // 加购
    AnalyticsHelper.track(EcommerceEvent.ADD_TO_CART, {
      product_id: this.props.productId,
      quantity: 1,
      price: this.props.price,
    });
  };

  render() {
    return (
      <div className="product-card">
        <h3>{this.props.productName}</h3>
        <p>¥{this.props.price}</p>
        <button onClick={this.handleClick}>查看详情</button>
        <button onClick={this.handleAddToCart}>加入购物车</button>
      </div>
    );
  }
}


// ========== 使用 Hooks 的类组件写法（React 16.8+）==========

function FunctionalProductCard({ productId, productName, price }: Props) {
  React.useEffect(() => {
    // 商品曝光（类比 componentDidMount）
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_EXPOSE, {
      product_id: productId,
      product_name: productName,
      price,
      position: '0',
    });
  }, [productId]);

  const handleClick = () => {
    AnalyticsHelper.track(EcommerceEvent.PRODUCT_CLICK, {
      product_id: productId,
      product_name: productName,
      source: 'list',
    });
  };

  const handleAddToCart = () => {
    AnalyticsHelper.track(EcommerceEvent.ADD_TO_CART, {
      product_id: productId,
      quantity: 1,
      price,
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

export { ProductCard, FunctionalProductCard };
