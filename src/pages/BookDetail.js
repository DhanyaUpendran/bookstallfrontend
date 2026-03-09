import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBook } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './BookDetail.css';

export default function BookDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isLoggedIn, isAdmin } = useAuth();
  const [book, setBook]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty]         = useState(1);

  useEffect(() => {
    getBook(id)
      .then(res => setBook(res.data.book))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loader-wrap"><div className="spinner" /></div>;
  if (!book)   return <div className="container"><p>Book not found.</p><Link to="/books" className="btn btn-outline" style={{marginTop:'1rem'}}>← Back</Link></div>;

  const outOfStock = book.stock === 0;

  return (
    <div className="page">
      <div className="container">
        <Link to="/books" className="back-link">← Back to Books</Link>

        <div className="detail-grid fade-up">
          {/* Cover */}
          <div className="detail-cover-wrap">
            {book.coverImage?.url
              ? <img src={book.coverImage.url} alt={book.title} className="detail-cover" />
              : <div className="detail-cover-placeholder">📖</div>
            }
          </div>

          {/* Info */}
          <div className="detail-info">
            <span className="badge badge-gold">{book.genre}</span>
            <h1 className="detail-title">{book.title}</h1>
            <p className="detail-author">by <strong>{book.author}</strong></p>
            {book.isbn && <p className="detail-isbn">ISBN: {book.isbn}</p>}

            {book.description && (
              <div className="detail-desc">
                <h3>About this book</h3>
                <p>{book.description}</p>
              </div>
            )}

            <div className="detail-purchase">
              <div className="detail-price">₹{book.price.toFixed(2)}</div>

              <div className="stock-info">
                {outOfStock
                  ? <span className="badge badge-red">Out of Stock</span>
                  : <span className="badge badge-green">✓ In Stock ({book.stock} left)</span>
                }
              </div>

              {isLoggedIn && !isAdmin && !outOfStock && (
                <div className="qty-row">
                  <div className="qty-control">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(q => Math.min(book.stock, q + 1))}>+</button>
                  </div>
                  <button className="btn btn-primary btn-lg" onClick={() => addToCart(book._id, qty)}>
                    🛒 Add to Cart
                  </button>
                </div>
              )}

              {!isLoggedIn && (
                <p className="login-prompt">
                  <Link to="/login" className="gold-link">Login</Link> to purchase this book.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
