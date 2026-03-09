import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../services/api';
import './Orders.css';

const STATUS_STEPS = ['pending', 'confirmed', 'shipped', 'delivered'];
const STATUS_COLORS = { pending: 'badge-gold', confirmed: 'badge-green', shipped: 'badge-gold', delivered: 'badge-green', cancelled: 'badge-red' };

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id).then(res => setOrder(res.data.order)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loader-wrap"><div className="spinner" /></div>;
  if (!order)  return <div className="container"><p>Order not found</p></div>;

  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="page">
      <div className="container">
        <Link to="/orders" className="back-link">← Back to Orders</Link>

        <div className="order-detail-header fade-up">
          <div>
            <h1 className="page-title">Order Details</h1>
            <p className="page-subtitle">#{order._id.slice(-8).toUpperCase()} · {new Date(order.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</p>
          </div>
          <span className={`badge ${STATUS_COLORS[order.status] || 'badge-neutral'}`} style={{ fontSize: '0.95rem', padding: '0.4rem 1rem' }}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>

        {/* Progress tracker (only for non-cancelled) */}
        {order.status !== 'cancelled' && (
          <div className="order-progress card fade-up">
            {STATUS_STEPS.map((step, i) => (
              <div key={step} className={`progress-step ${i <= currentStep ? 'done' : ''}`}>
                <div className="progress-dot">{i < currentStep ? '✓' : i + 1}</div>
                <span>{step.charAt(0).toUpperCase() + step.slice(1)}</span>
                {i < STATUS_STEPS.length - 1 && <div className={`progress-line ${i < currentStep ? 'done' : ''}`} />}
              </div>
            ))}
          </div>
        )}

        <div className="order-detail-grid">
          {/* Items */}
          <div className="order-items-card card">
            <h2>Items Ordered</h2>
            {order.items.map(item => (
              <div key={item._id} className="order-detail-item">
                <div className="odi-cover">
                  {item.coverImage ? <img src={item.coverImage} alt={item.title} /> : '📖'}
                </div>
                <div className="odi-info">
                  <p className="odi-title">{item.title}</p>
                  <p className="odi-author">by {item.author}</p>
                </div>
                <div className="odi-right">
                  <p className="odi-qty">×{item.quantity}</p>
                  <p className="odi-price">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
            <div className="order-total-row">
              <span>Total</span>
              <strong>₹{order.totalAmount.toFixed(2)}</strong>
            </div>
          </div>

          {/* Shipping + payment */}
          <div>
            {order.shippingAddress?.street && (
              <div className="info-card card">
                <h3>Shipping Address</h3>
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            )}
            <div className="info-card card" style={{ marginTop: '1rem' }}>
              <h3>Payment</h3>
              <p>Method: <strong>{order.paymentMethod || 'COD'}</strong></p>
              <p>Status: <span className={`badge ${order.paymentStatus === 'paid' ? 'badge-green' : 'badge-gold'}`}>{order.paymentStatus}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
