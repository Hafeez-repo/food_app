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
  // Add item — DB (logged in) or local (guest)
  // -------------------------------------------------------------------------
  const addToCart = useCallback(
    async (item, quantityToAdd = 1) => {
      if (user && token) {
        try {
          await cartApi.addToCart(item.id || item.food_id, quantityToAdd);
          // Refresh from DB for consistency
          const items = await cartApi.getCart();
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
        } catch (err) {
          console.error('[Cart] addToCart failed', err);
          throw err;
        }
      } else {
        // Guest — local only
        setCartItems((prev) => {
          const idx = prev.findIndex((i) => i.id === item.id);
          if (idx > -1) {
            const updated = [...prev];
            updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantityToAdd };
            return updated;
          }
          return [
            ...prev,
            {
              id: item.id,
              food_id: item.id,
              name: item.name,
              price: typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0,
              image: item.image,
              restaurant: item.restaurant || item.category || 'Foodie Partner',
              quantity: quantityToAdd,
            },
          ];
        });
      }
    },
    [user, token]
  );

  // -------------------------------------------------------------------------
  // Update quantity
  // -------------------------------------------------------------------------
  const updateQuantity = useCallback(
    async (itemId, newQuantity) => {
      if (newQuantity <= 0) {
        return removeFromCart(itemId);
      }
      if (user && token) {
        try {
          await cartApi.updateCartItem(itemId, newQuantity);
          setCartItems((prev) =>
            prev.map((i) => (i.id === itemId ? { ...i, quantity: newQuantity } : i))
          );
        } catch (err) {
          console.error('[Cart] updateQuantity failed', err);
        }
      } else {
        setCartItems((prev) =>
          prev.map((i) => (i.id === itemId ? { ...i, quantity: newQuantity } : i))
        );
      }
    },
    [user, token]
  );

  // -------------------------------------------------------------------------
  // Remove single item
  // -------------------------------------------------------------------------
  const removeFromCart = useCallback(
    async (itemId) => {
      if (user && token) {
        try {
          await cartApi.removeCartItem(itemId);
        } catch (err) {
          console.error('[Cart] removeFromCart failed', err);
        }
      }
      setCartItems((prev) => prev.filter((i) => i.id !== itemId));
    },
    [user, token]
  );

  // -------------------------------------------------------------------------
  // Clear entire cart
  // -------------------------------------------------------------------------
  const clearCart = useCallback(async () => {
    if (user && token) {
      try {
        await cartApi.clearCart();
      } catch (err) {
        console.error('[Cart] clearCart failed', err);
      }
    }
    setCartItems([]);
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
