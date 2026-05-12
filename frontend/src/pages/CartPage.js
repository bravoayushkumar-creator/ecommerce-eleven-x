import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import API from '../api';
import '../styles/Cart.css';

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const [form, setForm]       = useState({ name: '', email: '' });
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess]   = useState('');
  const [error, setError]       = useState('');

  const handlePlaceOrder = async () => {
    if (!form.name || !form.email) {
      setError('Please enter your name and email.');
      return;
    }
    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setOrdering(true);
    setError('');

    try {
      const payload = {
        customerName:  form.name,
        customerEmail: form.email,
        productIds:    cartItems.map(item => item.id),
        quantities:    cartItems.map(item => item.quantity),
      };

      const res = await API.post('/orders', payload);
      setSuccess(`Order #${res.data.id} placed successfully! Total: ₹${parseFloat(res.data.totalAmount).toFixed(2)}`);
      clearCart();
      setForm({ name: '', email: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to place order. Please try again.');
    } finally {
      setOrdering(false);
    }
  };

  if (cartItems.length === 0 && !success) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty</h2>
        <p>Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      {success && <div className="alert-success">{success}</div>}
      {error   && <div className="alert-error">{error}</div>}

      {cartItems.length > 0 && (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p>₹{parseFloat(item.price).toFixed(2)} each</p>
                </div>
                <div className="item-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">
                  ₹{(parseFloat(item.price) * item.quantity).toFixed(2)}
                </div>
                <button className="btn-remove" onClick={() => removeFromCart(item.id)}>✕</button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ₹{cartTotal.toFixed(2)}</h3>

            <div className="checkout-form">
              <h4>Checkout Details</h4>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <button
                className="btn-order"
                onClick={handlePlaceOrder}
                disabled={ordering}
              >
                {ordering ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
