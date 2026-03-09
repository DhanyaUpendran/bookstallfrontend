import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../../services/api';
import './Admin.css';

export default function AdminDashboard() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then(res => setData(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader-wrap"><div className="spinner" /></div>;

  const { stats, lowStockBooks, recentOrders } = data || {};

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Overview of your bookstore</p>

        {/* Stats grid */}
        <div className="stats-grid fade-up">
          {[
            { label: 'Total Users',    value: stats?.totalUsers,    icon: '👥', color: 'stat-blue' },
            { label: 'Total Books',    value: stats?.totalBooks,    icon: '📚', color: 'stat-green' },
            { label: 'Total Orders',   value: stats?.totalOrders,   icon: '📦', color: 'stat-gold' },
            { label: 'Pending Orders', value: stats?.pendingOrders, icon: '⏳', color: 'stat-rust' },
            // { label: 'Revenue (Paid)', value: `₹${(stats?.totalRevenue || 0).toFixed(2)}`, icon: '💰', color: 'stat-green' },
            // { label: 'Paid Orders',    value: stats?.paidOrders,    icon: '✅', color: 'stat-blue' },
          ].map(s => (
            <div key={s.label} className={`stat-card card ${s.color}`}>
              <div className="stat-icon">{s.icon}</div>
              <div>
                <div className="stat-value">{s.value ?? '–'}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          {/* Low Stock Alert */}
          <div className="card dash-card">
            <div className="dash-card-header">
              <h2>⚠️ Low Stock Alert</h2>
              <Link to="/admin/books?filter=low" className="btn btn-outline btn-sm">View All</Link>
            </div>
            {lowStockBooks?.length === 0 ? (
              <p className="no-alert">All books are well-stocked ✓</p>
            ) : (
              <div className="low-stock-list">
                {lowStockBooks?.map(book => (
                  <div key={book._id} className="low-stock-item">
                    <div className="ls-cover">
                      {book.coverImage?.url ? <img src={book.coverImage.url} alt="" /> : '📖'}
                    </div>
                    <div className="ls-info">
                      <p className="ls-title">{book.title}</p>
                      <p className="ls-author">{book.author}</p>
                    </div>
                    <span className={`badge ${book.stock === 0 ? 'badge-red' : 'badge-gold'}`}>
                      {book.stock === 0 ? 'Out of Stock' : `${book.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent orders */}
          <div className="card dash-card">
            <div className="dash-card-header">
              <h2>🕑 Recent Orders</h2>
              <Link to="/admin/orders" className="btn btn-outline btn-sm">View All</Link>
            </div>
            {recentOrders?.length === 0 ? (
              <p className="no-alert">No orders yet</p>
            ) : (
              <div className="recent-orders-list">
                {recentOrders?.map(order => (
                  <div key={order._id} className="recent-order-item">
                    <div>
                      <p className="ro-id">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="ro-user">{order.user?.name || 'User'} — {order.user?.email}</p>
                    </div>
                    <div className="ro-right">
                      <span className={`badge ${order.status === 'delivered' ? 'badge-green' : order.status === 'cancelled' ? 'badge-red' : 'badge-gold'}`}>{order.status}</span>
                      <strong className="ro-amount">₹{order.totalAmount?.toFixed(2)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick links */}
        <div className="quick-links fade-up">
          <Link to="/admin/books"      className="quick-link card">📚<span>Manage Books</span></Link>
          <Link to="/admin/books/new"  className="quick-link card">➕<span>Add New Book</span></Link>
          <Link to="/admin/orders"     className="quick-link card">📦<span>All Orders</span></Link>
        </div>
      </div>
    </div>
  );
}
