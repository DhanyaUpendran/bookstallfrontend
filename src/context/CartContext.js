import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCart as fetchCart, addToCart as apiAdd, removeFromCart as apiRemove, updateCartItem as apiUpdate, clearCart as apiClear } from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isLoggedIn, isAdmin } = useAuth();
  const [cart, setCart]         = useState({ items: [], totalPrice: 0, totalItems: 0 });
  const [cartLoading, setCartLoading] = useState(false);

  // Load cart when user logs in
  useEffect(() => {
    if (isLoggedIn && !isAdmin) loadCart();
    else setCart({ items: [], totalPrice: 0, totalItems: 0 });
  }, [isLoggedIn, isAdmin]);

  const loadCart = async () => {
    try {
      setCartLoading(true);
      const res = await fetchCart();
      setCart(res.data.cart);
    } catch {
      // silent fail
    } finally {
      setCartLoading(false);
    }
  };

  const addToCart = async (bookId, quantity = 1) => {
    try {
      const res = await apiAdd({ bookId, quantity });
      setCart(res.data.cart);
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add to cart');
    }
  };

  const removeFromCart = async (bookId) => {
    try {
      const res = await apiRemove(bookId);
      setCart(res.data.cart);
      toast.success('Removed from cart');
    } catch {
      toast.error('Could not remove item');
    }
  };

  const updateQuantity = async (bookId, quantity) => {
    try {
      const res = await apiUpdate(bookId, { quantity });
      setCart(res.data.cart);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update quantity');
    }
  };

  const clearCart = async () => {
    try {
      await apiClear();
      setCart({ items: [], totalPrice: 0, totalItems: 0 });
    } catch { /* silent */ }
  };

  const cartCount = cart?.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, cartLoading, cartCount, addToCart, removeFromCart, updateQuantity, clearCart, loadCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
