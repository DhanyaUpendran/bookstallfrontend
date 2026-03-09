import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { checkout } from '../services/api';
import toast from 'react-hot-toast';
import './Cart.css';

export default function Cart() {
  const { cart, cartLoading, removeFromCart, updateQuantity, clearCart, loadCart } = useCart();
  const navigate = useNavigate();
  const [checkingOut, setCheckingOut] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [address, setAddress] = useState({ street: '', city: '', state: '', zipCode: '', country: 'India' });

  const totalPrice = cart?.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  const handleCheckout = async (e) => {
    e.preventDefault();
    setCheckingOut(true);
    try {
      const res = await checkout({ shippingAddress: address, paymentMethod: 'COD' });
      await loadCart();
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${res.data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
    } finally {
      setCheckingOut(false);
    }
  };

  if (cartLoading) return <div className="loader-wrap"><div className="spinner" /></div>;

  if (!cart?.items?.length) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some books to get started!</p>
            <Link to="/books" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Browse Books</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">{cart.items.length} item(s)</p>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item._id} className="cart-item card fade-up">
                <div className="cart-item-cover">
                  {item.book?.coverImage?.url
                    ? <img src={item.book.coverImage.url} alt={item.book?.title} />
                    : <span>📖</span>
                  }
                </div>

                <div className="cart-item-info">
                  <Link to={`/books/${item.book?._id}`} className="cart-item-title">
                    {item.book?.title || 'Book'}
                  </Link>
                  <p className="cart-item-author">by {item.book?.author}</p>
                  <p className="cart-item-price">₹{item.price.toFixed(2)} each</p>
                </div>

                <div className="cart-item-controls">
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(item.book._id, Math.max(1, item.quantity - 1))}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.book._id, item.quantity + 1)}>+</button>
                  </div>
                  <p className="cart-item-subtotal">₹{(item.price * item.quantity).toFixed(2)}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(item.book._id)}>🗑 Remove</button>
                </div>
              </div>
            ))}

            <button className="btn btn-ghost btn-sm" onClick={clearCart}>
              🗑 Clear Cart
            </button>
          </div>

          {/* Summary */}
          <div className="cart-summary card">
            <h2 className="summary-title">Order Summary</h2>

            {cart.items.map(item => (
              <div key={item._id} className="summary-row">
                <span>{item.book?.title?.substring(0, 22)}{item.book?.title?.length > 22 ? '…' : ''} ×{item.quantity}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}

            <div className="summary-divider" />
            <div className="summary-total">
              <span>Total</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            {!showCheckout ? (
              <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                onClick={() => setShowCheckout(true)}>
                Proceed to Checkout →
              </button>
            ) : (
              <form className="checkout-form" onSubmit={handleCheckout}>
                <h3>Shipping Address</h3>
                {[
                  { name: 'street',  label: 'Street',  placeholder: '123 Main St' },
                  { name: 'city',    label: 'City',    placeholder: 'Mumbai' },
                  { name: 'state',   label: 'State',   placeholder: 'Maharashtra' },
                  { name: 'zipCode', label: 'Zip Code',placeholder: '400001' },
                  { name: 'country', label: 'Country', placeholder: 'India' },
                ].map(f => (
                  <div className="form-group" key={f.name}>
                    <label>{f.label}</label>
                    <input className="form-control" required placeholder={f.placeholder}
                      value={address[f.name]} onChange={e => setAddress(a => ({ ...a, [f.name]: e.target.value }))} />
                  </div>
                ))}
                <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} type="submit" disabled={checkingOut}>
                  {checkingOut ? 'Placing Order…' : '✓ Place Order (COD)'}
                </button>
                <button type="button" className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                  onClick={() => setShowCheckout(false)}>Cancel</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
