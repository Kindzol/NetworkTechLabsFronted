import React, { useState } from "react";
import { useCart } from "contexts/CartContext";
import { Link, useNavigate } from "react-router-dom";
import "./ShoppingCart.css";

const Cart: React.FC = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
  } = useCart();
  
  const navigate = useNavigate();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToRemove, setItemToRemove] = useState<number | null>(null);
  const shippingCost = 12;

  const handleRemoveClick = (id: number) => {
    setItemToRemove(id);
    setShowConfirmDialog(true);
  };

  const confirmRemove = () => {
    if (itemToRemove !== null) {
      removeFromCart(itemToRemove);
    }
    setShowConfirmDialog(false);
    setItemToRemove(null);
  };

  const cancelRemove = () => {
    setShowConfirmDialog(false);
    setItemToRemove(null);
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/medicines" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">{item.image}</div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>Price: {item.price.toFixed(2)} zł</p>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
                <div className="item-total">
                  <p>{(item.price * item.quantity).toFixed(2)} zł</p>
                  <button 
                    onClick={() => handleRemoveClick(item.id)} 
                    className="remove-btn"
                  >
                    <i className="fas fa-trash-alt"></i> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Order summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{getTotalPrice().toFixed(2)} zł</span>
            </div>
            <div className="summary-row">
              <span>Shipping cost from:</span>
              <span>{shippingCost.toFixed(2)} zł</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{(getTotalPrice() + shippingCost).toFixed(2)} zł</span>
            </div>
            <button 
              className="checkout-btn"
              onClick={handleCheckout}
            >
            Proceed to Finalize Your Order
            </button>
          </div>
        </div>
      )}

      {showConfirmDialog && (
        <div className="confirm-dialog-overlay">
          <div className="confirm-dialog">
            <div className="dialog-icon">
              <i className="fas fa-exclamation-circle"></i>
            </div>
            <h3>Are you sure you want to remove this item?</h3>
            <p className="dialog-message">This action cannot be undone.</p>
            <div className="dialog-buttons">
              <button onClick={cancelRemove} className="cancel-btn">
                Cancel
              </button>
              <button onClick={confirmRemove} className="confirm-btn">
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;