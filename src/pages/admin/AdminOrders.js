import React, { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../../services/api';
import toast from 'react-hot-toast';
import './Admin.css';

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
const STATUS_COLORS = { pending:'badge-gold', confirmed:'badge-green', shipped:'badge-gold', delivered:'badge-green', cancelled:'badge-red' };

export default function AdminOrders() {
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage]           = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });
  const [expanded, setExpanded]   = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllOrders({ page, limit: 20, ...(statusFilter && { status: statusFilter }) });
      setOrders(res.data.orders);
      setPagination({ totalPages: res.data.totalPages, total: res.data.total, revenue: res.data.totalRevenue });
    } catch { setOrders([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadOrders(); }, [page, statusFilter]);

  const handleStatusChange = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, { status });
      toast.success('Order status updated');
      loadOrders();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="admin-page-header">
          <div>
            <h1 className="page-title">All Orders</h1>
            <p className="page-subtitle">{pagination.total} orders · Revenue: ₹{(pagination.revenue || 0).toFixed(2)}</p>
          </div>
          <select className="form-control" style={{ width: '180px' }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state"><div className="icon">📦</div><h3>No orders found</h3></div>
        ) : (
          <>
            <div className="admin-table-wrap card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <React.Fragment key={order._id}>
                      <tr>
                        <td>
                          <button className="order-id-btn" onClick={() => setExpanded(expanded === order._id ? null : order._id)}>
                            #{order._id.slice(-8).toUpperCase()} {expanded === order._id ? '▲' : '▼'}
                          </button>
                          <p className="table-date">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                        </td>
                        <td>
                          <p style={{ fontWeight: 600 }}>{order.user?.name || '—'}</p>
                          <p style={{ fontSize: '0.78rem', color: 'var(--ink-light)' }}>{order.user?.email}</p>
                        </td>
                        <td>{order.items?.length} item(s)</td>
                        <td className="price-cell">₹{order.totalAmount?.toFixed(2)}</td>
                        <td><span className={`badge ${order.paymentStatus === 'paid' ? 'badge-green' : 'badge-gold'}`}>{order.paymentStatus}</span></td>
                        <td><span className={`badge ${STATUS_COLORS[order.status] || 'badge-neutral'}`}>{order.status}</span></td>
                        <td>
                          <select className="form-control" style={{ fontSize: '0.82rem', padding: '0.3rem 0.6rem' }}
                            value={order.status} onChange={e => handleStatusChange(order._id, e.target.value)}>
                            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                          </select>
                        </td>
                      </tr>
                      {/* Expandable row */}
                      {expanded === order._id && (
                        <tr className="expanded-row">
                          <td colSpan={7}>
                            <div className="expanded-items">
                              {order.items?.map(item => (
                                <div key={item._id} className="exp-item">
                                  <span>{item.title}</span>
                                  <span>×{item.quantity}</span>
                                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                              {order.shippingAddress?.city && (
                                <p className="exp-addr">📍 {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button className="btn btn-ghost btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
                <span className="page-info">Page {page} of {pagination.totalPages}</span>
                <button className="btn btn-ghost btn-sm" disabled={page === pagination.totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
