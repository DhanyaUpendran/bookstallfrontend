import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">📚 PageTurner</span>
          <p>Your favourite corner for books.</p>
        </div>
        <div className="footer-links">
          <Link to="/books">Browse</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Sign Up</Link>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} PageTurner. All rights reserved.</p>
      </div>
    </footer>
  );
}
