import React, { useState } from "react";
import { useCart } from "contexts/CartContext";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";
import { useOrders } from "contexts/OrderContext";

const CheckoutPage: React.FC = () => {
  const { getTotalPrice, clearCart, cartItems } = useCart();
  const navigate = useNavigate();
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const { addOrder } = useOrders();
  const [orderId, setOrderId] = useState<string | null>(null);


  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    buildingNumber: "",
    apartmentNumber: "",
    city: "",
    postalCode: "",
    paymentMethod: "cod",
    shippingMethod: "gls"
  });

  const shippingOptions = [
    { id: "gls", name: "GLS", price: 15.00 },
    { id: "dpd", name: "DPD", price: 16.00 },
    { id: "dhl", name: "DHL", price: 17.00 },
    { id: "poczta", name: "Poczta Polska", price: 12.00 }
  ];

  const selectedShipping = shippingOptions.find(option => option.id === formData.shippingMethod) || shippingOptions[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmationDialog(true);
  };

  const closeSuccessDialog = () => {
    setShowSuccessDialog(false);
    navigate("/");
  };

  const confirmOrder = () => {
    const newOrder = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cartItems,
      total: getTotalPrice() + selectedShipping.price,
      shipping: selectedShipping,
      customerInfo: {
        phone: formData.phone,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        address: `${formData.street} ${formData.buildingNumber}, ${formData.city}`
      }
    };
    
    addOrder(newOrder);
    
    navigate("/order-confirmation", {
      state: {
        cartItems,
        formData,
        shipping: selectedShipping,
        total: getTotalPrice() + selectedShipping.price
      }
    });
    clearCart();
  };


  return (
    <div className="checkout-page">
      <h1>Finalize Your Order</h1>
      
      <form onSubmit={handleSubmit} className="checkout-form">
        <div className="form-columns">
            <div className="contact-column">
                <h2>Contact Information</h2>
            <div className="form-row">
                <div className="form-group">
                <label htmlFor="firstName">First Name*</label>
                <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                />
                </div>
                <div className="form-group">
                <label htmlFor="lastName">Last Name*</label>
                <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number*</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <h2>Shipping Address</h2>
            <div className="form-group">
              <label htmlFor="street">Street*</label>
              <input
                type="text"
                id="street"
                name="street"
                value={formData.street}
                onChange={handleChange}
                required
              />
            </div>
            <div className="address-row">
              <div className="form-group">
                <label htmlFor="buildingNumber">Building No.*</label>
                <input
                  type="text"
                  id="buildingNumber"
                  name="buildingNumber"
                  value={formData.buildingNumber}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="apartmentNumber">Apartment No.</label>
                <input
                  type="text"
                  id="apartmentNumber"
                  name="apartmentNumber"
                  value={formData.apartmentNumber}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="city">City*</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="postalCode">Postal Code*</label>
              <input
                type="text"
                id="postalCode"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
                pattern="[0-9]{2}-[0-9]{3}"
                placeholder="00-000"
              />
            </div>
          </div>

          <div className="options-column">
            <div className="payment-section">
              <h2>Payment Method</h2>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                  />
                  Pay on delivery
                </label>
              </div>
            </div>

            <div className="shipping-section">
              <h2>Shipping Method</h2>
              <div className="shipping-options">
                {shippingOptions.map(option => (
                  <div key={option.id} className="shipping-option">
                    <label>
                      <input
                        type="radio"
                        name="shippingMethod"
                        value={option.id}
                        checked={formData.shippingMethod === option.id}
                        onChange={handleChange}
                      />
                      {option.name} - {option.price.toFixed(2)} zł
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Order Value:</span>
                <span>{getTotalPrice().toFixed(2)} zł</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span>{selectedShipping.price.toFixed(2)} zł</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>{(getTotalPrice() + selectedShipping.price).toFixed(2)} zł</span>
              </div>
            </div>

            <button type="submit" className="confirm-order-btn">
              Confirm Purchase
            </button>
          </div>
        </div>
      </form>

      {showConfirmationDialog && (
              <div className="confirmation-dialog-overlay">
                <div className="confirmation-dialog">
                  <h3>Are you sure you want to place this order?</h3>
                  <p className="dialog-message">
                    Please review your order details before confirming.
                  </p>
                  <div className="dialog-buttons">
                    <button 
                      onClick={() => setShowConfirmationDialog(false)} 
                      className="cancel-btn"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={confirmOrder} 
                      className="confirm-btn"
                    >
                      Yes, Confirm Order
                    </button>
                  </div>
                </div>
              </div>
            )}
      
      {showSuccessDialog && (
        <div className="success-dialog-overlay">
          <div className="success-dialog">
            <div className="dialog-icon"></div>
            <h3>Thank you for your purchase!</h3>
            <p className="dialog-message">
              Your order has been placed successfully. We'll send you a confirmation email shortly.
            </p>
            <button onClick={closeSuccessDialog} className="close-btn">
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;