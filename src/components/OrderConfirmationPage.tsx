import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OrderConfirmationPage.css";
import { useOrders } from "contexts/OrderContext";

const OrderConfirmationPage: React.FC = () => {
  const { state } = useLocation();
  const { orders } = useOrders();
  const navigate = useNavigate();

   const orderIndex = orders.findIndex(o => o.id === state?.order?.id);
  const orderNumber = orderIndex !== -1 ? orders.length - orderIndex : 1;

   return (
    <div className="confirmation-page">
      <div className="confirmation-container">
        <div className="confirmation-header">
          <h1>Thank you for your order!</h1>
          <p className="confirmation-subtitle">
            Your order #{orderNumber} has been placed successfully.
          </p>
        </div>

        <div className="order-summary-section">
          <h2>Order Summary</h2>
          <div className="order-items">
            {state?.cartItems.map((item: any) => (
              <div key={item.id} className="order-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">x{item.quantity}</span>
                </div>
                <span className="item-price">{(item.price * item.quantity).toFixed(2)} zł</span>
              </div>
            ))}
          </div>
          <div className="order-totals">
            <div className="order-row">
                <span>Subtotal:</span>
                <span>{((state?.total ?? 0) - (state?.shipping.price ?? 0)).toFixed(2)} zł</span>
            </div>
            <div className="order-row">
              <span>Shipping:</span>
              <span>{state?.shipping.price.toFixed(2)} zł ({state?.shipping.name})</span>
            </div>
            <div className="order-row total">
              <span>Total:</span>
              <span>{state?.total.toFixed(2)} zł</span>
            </div>
          </div>
        </div>

        <div className="customer-info-section">
          <h2>Customer Information</h2>
          <div className="info-grid">
            <div className="info-column">
              <h3>Contact</h3>
              <p>{state?.formData.firstName} {state?.formData.lastName}</p>
              <p>{state?.formData.email}</p>
              <p>{state?.formData.phone}</p>
            </div>
            <div className="info-column">
              <h3>Shipping Address</h3>
              <p>{state?.formData.street} {state?.formData.buildingNumber}{state?.formData.apartmentNumber ? `/${state.formData.apartmentNumber}` : ''}</p>
              <p>{state?.formData.postalCode} {state?.formData.city}</p>
              <p>{state?.formData.country}</p>
            </div>
            <div className="info-column">
              <h3>Payment Method</h3>
              <p>{state?.formData.paymentMethod === 'cod' ? 'Pay on delivery' : 'Online payment'}</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate("/home")}
          className="back-to-home-btn"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;