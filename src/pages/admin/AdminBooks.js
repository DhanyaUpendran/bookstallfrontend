import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAdminBooks, deleteBook, getLowStock } from '../../services/api';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminBooks() {
  const [books, setBooks]         = useState([]);
  const [loading, setLoading]     = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, total: 0 });
  const [page, setPage]           = useState(1);
  const [lowStockOnly, setLowStockOnly] = useState(false);

  const loadBooks = async () => {
    setLoading(true);
    try {
      if (lowStockOnly) {
        const res = await getLowStock();
        setBooks(res.data.books);
        setPagination({ currentPage: 1, totalPages: 1, total: res.data.count });
      } else {
        const res = await getAdminBooks({ page, limit: 20 });
        setBooks(res.data.books);
        setPagination({ currentPage: res.data.currentPage, totalPages: res.data.totalPages, total: res.data.total, lowStockAlert: res.data.lowStockAlert });
      }
    } catch { setBooks([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadBooks(); }, [page, lowStockOnly]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Remove "${title}" from catalog?`)) return;
    try {
      await deleteBook(id);
      toast.success('Book removed');
      loadBooks();
    } catch { toast.error('Could not delete book'); }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="admin-page-header">
          <div>
            <h1 className="page-title">Manage Books</h1>
            <p className="page-subtitle">{pagination.total} books total {pagination.lowStockAlert > 0 && <span className="badge badge-red">{pagination.lowStockAlert} low stock</span>}</p>
          </div>
          <div style={{ display:'flex', gap:'0.75rem', flexWrap:'wrap', alignItems:'center' }}>
            <button className={`btn ${lowStockOnly ? 'btn-danger' : 'btn-ghost'} btn-sm`} onClick={() => setLowStockOnly(x => !x)}>
              ⚠️ {lowStockOnly ? 'Show All' : 'Low Stock Only'}
            </button>
            <Link to="/admin/books/new" className="btn btn-primary">+ Add Book</Link>
          </div>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="spinner" /></div>
        ) : books.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📚</div>
            <h3>No books found</h3>
            <Link to="/admin/books/new" className="btn btn-primary" style={{marginTop:'1rem'}}>Add First Book</Link>
          </div>
        ) : (
          <>
            <div className="admin-table-wrap card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Genre</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map(book => (
                    <tr key={book._id} className={!book.isActive ? 'inactive-row' : ''}>
                      <td>
                        <div className="table-book-info">
                          <div className="table-book-cover">
                            {book.coverImage?.url ? <img src={book.coverImage.url} alt="" /> : '📖'}
                          </div>
                          <div>
                            <p className="table-book-title">{book.title}</p>
                            <p className="table-book-author">{book.author}</p>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge badge-neutral">{book.genre}</span></td>
                      <td className="price-cell">₹{book.price.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${book.stock === 0 ? 'badge-red' : book.isLowStock ? 'badge-gold' : 'badge-green'}`}>
                          {book.stock}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${book.isActive ? 'badge-green' : 'badge-red'}`}>
                          {book.isActive ? 'Active' : 'Hidden'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <Link to={`/admin/books/edit/${book._id}`} className="btn btn-ghost btn-sm">✏️ Edit</Link>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book._id, book.title)}>🗑</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button className="btn btn-ghost btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
                <span className="page-info">Page {pagination.currentPage} of {pagination.totalPages}</span>
                <button className="btn btn-ghost btn-sm" disabled={page === pagination.totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
