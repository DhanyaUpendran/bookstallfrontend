import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Layout
import Navbar  from './components/common/Navbar';
import Footer  from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages - User
import Home        from './pages/Home';
import Books       from './pages/Books';
import BookDetail  from './pages/BookDetail';
import Login       from './pages/Login';
import Register    from './pages/Register';
import AdminLogin  from './pages/AdminLogin';
import Cart        from './pages/Cart';
import Orders      from './pages/Orders';
import OrderDetail from './pages/OrderDetail';

// Pages - Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBooks     from './pages/admin/AdminBooks';
import AdminBookForm  from './pages/admin/AdminBookForm';
import AdminOrders    from './pages/admin/AdminOrders';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          {/* Global toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1a0e05',
                color: '#fdf6ec',
                border: '1px solid #c8922a',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.9rem',
              },
              success: { iconTheme: { primary: '#c8922a', secondary: '#1a0e05' } },
            }}
          />

          <Navbar />

          <Routes>
            {/* Public */}
            <Route path="/"            element={<Home />} />
            <Route path="/books"       element={<Books />} />
            <Route path="/books/:id"   element={<BookDetail />} />
            <Route path="/login"       element={<Login />} />
            <Route path="/register"    element={<Register />} />
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* User protected */}
            <Route path="/cart"   element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
            <Route path="/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />

            {/* Admin protected */}
            <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/books"     element={<ProtectedRoute adminOnly><AdminBooks /></ProtectedRoute>} />
            <Route path="/admin/books/new" element={<ProtectedRoute adminOnly><AdminBookForm /></ProtectedRoute>} />
            <Route path="/admin/books/edit/:id" element={<ProtectedRoute adminOnly><AdminBookForm /></ProtectedRoute>} />
            <Route path="/admin/orders"    element={<ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>} />

            {/* 404 */}
            <Route path="*" element={
              <div className="page">
                <div className="container empty-state" style={{ paddingTop: '6rem' }}>
                  <div className="icon">🔍</div>
                  <h3>Page Not Found</h3>
                  <p>The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>Go Home</a>
                </div>
              </div>
            } />
          </Routes>

          <Footer />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
