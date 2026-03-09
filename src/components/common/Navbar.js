import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">📚</span>
          <span className="logo-text">PageTurner</span>
        </Link>

        {/* Desktop nav links */}
        <div className="navbar-links hide-mobile">
          <NavLink to="/books" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Browse</NavLink>
          {isAdmin && (
            <>
              <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
              <NavLink to="/admin/books" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Books</NavLink>
              <NavLink to="/admin/orders" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Orders</NavLink>
            </>
          )}
          {isLoggedIn && !isAdmin && (
            <>
              <NavLink to="/orders" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>My Orders</NavLink>
            </>
          )}
        </div>

        {/* Desktop right actions */}
        <div className="navbar-actions hide-mobile">
          {isLoggedIn && !isAdmin && (
            <Link to="/cart" className="cart-btn">
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          )}
          {isLoggedIn ? (
            <div className="user-menu">
              <span className="user-name">Hi, {user?.name?.split(' ')[0]}</span>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <>
              <Link to="/login"    className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="hamburger hide-desktop" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={menuOpen ? 'bar open' : 'bar'} />
          <span className={menuOpen ? 'bar open' : 'bar'} />
          <span className={menuOpen ? 'bar open' : 'bar'} />
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          <NavLink to="/books"  className="mobile-link">📖 Browse Books</NavLink>
          {isAdmin && <>
            <NavLink to="/admin/dashboard" className="mobile-link">📊 Dashboard</NavLink>
            <NavLink to="/admin/books"     className="mobile-link">📚 Manage Books</NavLink>
            <NavLink to="/admin/orders"    className="mobile-link">📦 Orders</NavLink>
          </>}
          {isLoggedIn && !isAdmin && <>
            <NavLink to="/cart"   className="mobile-link">🛒 Cart {cartCount > 0 && `(${cartCount})`}</NavLink>
            <NavLink to="/orders" className="mobile-link">📋 My Orders</NavLink>
          </>}
          <div className="mobile-divider" />
          {isLoggedIn
            ? <button className="mobile-link" onClick={handleLogout}>🚪 Logout</button>
            : <>
                <NavLink to="/login"    className="mobile-link">🔑 Login</NavLink>
                <NavLink to="/register" className="mobile-link">✨ Sign Up</NavLink>
              </>
          }
        </div>
      )}
    </nav>
  );
}
