import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBooks } from '../services/api';
import BookCard from '../components/user/BookCard';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    getBooks({ limit: 8, sort: '-createdAt' })
      .then(res => setFeatured(res.data.books))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text fade-up">
            <p className="hero-eyebrow">✦ Welcome to PageTurner</p>
            <h1 className="hero-heading">
              Every Story<br />
              <em>Begins Here</em>
            </h1>
            <p className="hero-sub">
              Thousands of books across every genre. Browse, discover, and have your next read delivered to your door.
            </p>
            <div className="hero-actions">
              <Link to="/books" className="btn btn-primary btn-lg">Browse Books</Link>
              <Link to="/register" className="btn btn-outline btn-lg">Join Free</Link>
            </div>
          </div>
          <div className="hero-decoration">
            <div className="book-stack">
              <div className="hbook hbook-1">📗</div>
              <div className="hbook hbook-2">📘</div>
              <div className="hbook hbook-3">📕</div>
              <div className="hbook hbook-4">📙</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="features-strip">
        <div className="container features-grid">
          {[
            { icon: '🚚', title: 'Fast Delivery',    desc: 'Delivered to your doorstep' },
            { icon: '🔒', title: 'Secure Payment',   desc: 'COD & online options'       },
            { icon: '📦', title: 'Easy Returns',     desc: '7-day hassle-free returns'  },
            { icon: '🎁', title: 'Special Offers',   desc: 'Deals every week'           },
          ].map(f => (
            <div key={f.title} className="feature-item">
              <span className="feature-icon">{f.icon}</span>
              <div>
                <strong>{f.title}</strong>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="container section">
        <div className="section-header">
          <div>
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-sub">Freshly added to the shelf</p>
          </div>
          <Link to="/books" className="btn btn-outline">View All →</Link>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="spinner" /></div>
        ) : (
          <div className="books-grid">
            {featured.map(book => <BookCard key={book._id} book={book} />)}
          </div>
        )}
      </section>
    </div>
  );
}
