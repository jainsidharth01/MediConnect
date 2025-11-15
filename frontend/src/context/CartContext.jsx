import React, { createContext, useMemo, useState } from 'react';

export const CartContext = createContext();

const defaultItems = [
  { id: 'med1', name: 'Paracetamol 500mg', price: 25 },
  { id: 'med2', name: 'Ibuprofen 200mg', price: 40 },
  { id: 'med3', name: 'Cetirizine 10mg', price: 15 },
  { id: 'med4', name: 'ORS Pack', price: 20 },
  { id: 'med5', name: 'Antacid (Gelusil)', price: 35 },
  { id: 'med6', name: 'Cough Syrup (Dextromethorphan)', price: 85 },
  { id: 'med7', name: 'Vitamin C 500mg', price: 50 },
  { id: 'med8', name: 'Multivitamin Tabs', price: 120 },
  { id: 'med9', name: 'Band-aids (10pcs)', price: 30 },
  { id: 'med10', name: 'Digital Thermometer', price: 180 },
];

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({}); // {id: qty}

  const addToCart = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      if (!next[id]) return next;
      if (next[id] === 1) delete next[id]; else next[id] -= 1;
      return next;
    });
  };

  const clearItem = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const clearCart = () => setCart({});

  const itemsMap = useMemo(() => {
    const m = new Map();
    defaultItems.forEach((it) => m.set(it.id, it));
    return m;
  }, []);

  const cartItems = useMemo(() => {
    return Object.entries(cart).map(([id, qty]) => ({ ...itemsMap.get(id), qty }));
  }, [cart, itemsMap]);

  const total = useMemo(() => cartItems.reduce((s, it) => s + it.price * it.qty, 0), [cartItems]);

  const value = { defaultItems, cart, cartItems, total, addToCart, removeFromCart, clearItem, clearCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
