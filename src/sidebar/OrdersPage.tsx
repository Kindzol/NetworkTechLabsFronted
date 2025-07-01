import React from "react";
import { useOrders } from "../contexts/OrderContext";
import "./OrdersPage.css";

const OrdersPage: React.FC = () => {
  const { orders } = useOrders();

  const sortedOrders = [...orders].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      
      {sortedOrders.length === 0 ? (
        <div className="empty-orders">
          <i className="fas fa-box-open"></i>
          <p>You haven't placed any orders yet</p>
          <a href="/medicines" className="shop-btn">Start Shopping</a>
        </div>
      ) : (
        <div className="orders-list">
          {sortedOrders.map((order, index) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order #{sortedOrders.length - index}</h3>
                <span className="order-date">
                  {new Date(order.date).toLocaleDateString()}
                </span>
              </div>
              
              <div className="order-details">
                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item.id} className="order-item">
                      <span className="item-name">{item.name}</span>
                      <span className="item-quantity">x{item.quantity}</span>
                      <span className="item-price">{item.price.toFixed(2)} zł</span>
                    </div>
                  ))}
                </div>
                
                <div className="order-summary">
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>{order.shipping.name} ({order.shipping.price.toFixed(2)} zł)</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>{order.total.toFixed(2)} zł</span>
                  </div>
                </div>
              </div>
              
              <div className="order-footer">
                <div className="customer-info">
                  <p>Shipped to: {order.customerInfo.firstName} {order.customerInfo.lastName}</p>
                  <p>Address: {order.customerInfo.address}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;