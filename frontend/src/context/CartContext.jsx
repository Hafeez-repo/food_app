import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartApi } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [syncing, setSyncing] = useState(false);

  // -------------------------------------------------------------------------
  // Load cart: from DB if logged in, from localStorage if guest
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (user && token) {
      // Logged in — load from DB
      setSyncing(true);
      cartApi
        .getCart()
        .then((items) => {
          setCartItems(
            items.map((ci) => ({
              id: ci.food_id,
              food_id: ci.food_id,
              name: ci.name,
              price: ci.price,
              image: ci.image,
              restaurant: ci.restaurant,
              category: ci.category,
              quantity: ci.quantity,
            }))
          );
        })
        .catch((err) => console.error('[Cart] DB load failed', err))
        .finally(() => setSyncing(false));
    } else {
      // Guest — load from localStorage
      try {
        const saved = localStorage.getItem('foodie_cart');
        setCartItems(saved ? JSON.parse(saved) : []);
      } catch {
        setCartItems([]);
      }
    }
  }, [user, token]);

  // Persist to localStorage when guest (logged-in cart lives in DB)
  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem('foodie_cart', JSON.stringify(cartItems));
      } catch (e) {
        console.error('[Cart] localStorage save failed', e);
      }
    }
  }, [cartItems, user]);

  // -------------------------------------------------------------------------
  // Add item — Optimistic UI update (Instant feedback, zero latency)
  // -------------------------------------------------------------------------
  const addToCart = useCallback(
    async (item, quantityToAdd = 1) => {
      const foodId = item.id || item.food_id;
      const parsedPrice = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
      const restaurantName = item.restaurant || item.category || 'Foodie Partner';

      // 1. Immediately update UI state (Optimistic: 0ms latency)
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.id === foodId || i.food_id === foodId);
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantityToAdd };
          return updated;
        }
        return [
          ...prev,
          {
            id: foodId,
            food_id: foodId,
            name: item.name,
            price: parsedPrice,
            image: item.image,
            restaurant: restaurantName,
            category: item.category,
            quantity: quantityToAdd,
          },
        ];
      });

      // 2. Synchronize with backend asynchronously in background if user is logged in
      if (user && token) {
        try {
          await cartApi.addToCart(foodId, quantityToAdd);
        } catch (err) {
          console.error('[Cart] Background sync failed', err);
          // If network error, we can silently log or rollback if desired
        }
      }
    },
    [user, token]
  );

  // -------------------------------------------------------------------------
  // Update quantity — Optimistic UI update
  // -------------------------------------------------------------------------
  const updateQuantity = useCallback(
    async (itemId, newQuantity) => {
      if (newQuantity <= 0) {
        return removeFromCart(itemId);
      }
      // Instant UI update
      setCartItems((prev) =>
        prev.map((i) => (i.id === itemId || i.food_id === itemId ? { ...i, quantity: newQuantity } : i))
      );
      if (user && token) {
        try {
          await cartApi.updateCartItem(itemId, newQuantity);
        } catch (err) {
          console.error('[Cart] updateQuantity sync failed', err);
        }
      }
    },
    [user, token]
  );

  // -------------------------------------------------------------------------
  // Remove single item — Optimistic UI update
  // -------------------------------------------------------------------------
  const removeFromCart = useCallback(
    async (itemId) => {
      setCartItems((prev) => prev.filter((i) => i.id !== itemId && i.food_id !== itemId));
      if (user && token) {
        try {
          await cartApi.removeCartItem(itemId);
        } catch (err) {
          console.error('[Cart] removeFromCart sync failed', err);
        }
      }
    },
    [user, token]
  );

  // -------------------------------------------------------------------------
  // Clear entire cart — Optimistic UI update
  // -------------------------------------------------------------------------
  const clearCart = useCallback(async () => {
    setCartItems([]);
    if (user && token) {
      try {
        await cartApi.clearCart();
      } catch (err) {
        console.error('[Cart] clearCart sync failed', err);
      }
    }
  }, [user, token]);

  // -------------------------------------------------------------------------
  // Derived values
  // -------------------------------------------------------------------------
  const totalItemsCount = cartItems.reduce((acc, item) => acc + (item.quantity || 0), 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        syncing,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItemsCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
