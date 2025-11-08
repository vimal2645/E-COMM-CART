import React from 'react';
import { removeFromCart } from '../services/api';

function Cart({ cart, onRemoveItem, onCheckout }) {
  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    onRemoveItem();
  };

  if (!cart.items || cart.items.length === 0) {
    return <div className="cart-empty">Your cart is empty</div>;
  }

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      <div className="cart-items">
        {cart.items.map(item => (
          <div key={item.productId} className="cart-item">
            <div className="item-info">
              <h4>{item.name}</h4>
              <p>₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</p>
            </div>
            <button 
              className="btn-remove"
              onClick={() => handleRemove(item.productId)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>Total: ₹{cart.total}</h3>
        <button className="btn-checkout" onClick={onCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
