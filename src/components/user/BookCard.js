import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './BookCard.css';

export default function BookCard({ book }) {
  const { addToCart } = useCart();
  const { isLoggedIn, isAdmin } = useAuth();

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(book._id, 1);
  };

  const isOutOfStock = book.stock === 0;

  return (
    <Link to={`/books/${book._id}`} className="book-card">
      <div className="book-cover-wrap">
        {book.coverImage?.url
          ? <img src={book.coverImage.url} alt={book.title} className="book-cover" />
          : <div className="book-cover-placeholder">
              <span>📖</span>
            </div>
        }
        <span className="book-genre-badge">{book.genre}</span>
        {isOutOfStock && <div className="out-of-stock-overlay">Out of Stock</div>}
      </div>

      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        <div className="book-footer">
          <span className="book-price">₹{book.price.toFixed(2)}</span>
          {isLoggedIn && !isAdmin && (
            <button
              className="btn btn-primary btn-sm add-btn"
              onClick={handleAdd}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Sold Out' : '+ Cart'}
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
