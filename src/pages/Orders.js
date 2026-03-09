import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../services/api';
import './Orders.css';

const STATUS_COLORS = {
  pending:   'badge-gold',
  confirmed: 'badge-green',
  shipped:   'badge-gold',
  delivered: 'badge-green',
  cancelled: 'badge-red',
};

export default function Orders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(res => setOrders(res.data.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader-wrap"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">My Orders</h1>
        <p className="page-subtitle">{orders.length} order(s) placed</p>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📋</div>
            <h3>No orders yet</h3>
            <p>Browse our catalog and place your first order!</p>
            <Link to="/books" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Browse Books</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <Link to={`/orders/${order._id}`} key={order._id} className="order-card card fade-up">
                <div className="order-card-header">
                  <div>
                    <p className="order-id">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div className="order-right">
                    <span className={`badge ${STATUS_COLORS[order.status] || 'badge-neutral'}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <strong className="order-total">₹{order.totalAmount.toFixed(2)}</strong>
                  </div>
                </div>

                <div className="order-items-preview">
                  {order.items.slice(0, 3).map(item => (
                    <div key={item._id} className="order-item-chip">
                      <span className="item-chip-cover">{item.coverImage ? <img src={item.coverImage} alt={item.title} /> : '📖'}</span>
                      <span className="item-chip-title">{item.title}</span>
                      <span className="item-chip-qty">×{item.quantity}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && <span className="more-items">+{order.items.length - 3} more</span>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
