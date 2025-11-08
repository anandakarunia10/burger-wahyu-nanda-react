import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [selectedAddons, setSelectedAddons] = useState(() => {
    const savedAddons = localStorage.getItem("selectedAddons");
    return savedAddons ? JSON.parse(savedAddons) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("selectedAddons", JSON.stringify(selectedAddons));
  }, [selectedAddons]);

  // ===== FUNGSI CART =====
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { ...product, quantity: 1, toppings: [], addons: [] }];
      }
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((p) => p.id !== id));
  const increaseQuantity = (id) =>
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
    );
  const decreaseQuantity = (id) =>
    setCart((prev) =>
      prev.map((p) =>
        p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p
      )
    );

  const updateToppings = (id, toppings) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, toppings } : p)));

  const updateAddons = (id, addons) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, addons } : p)));

  const clearCart = () => setCart([]);

  // ===== FUNGSI TEMP ADDONS =====
  const addTempAddon = (addon) => {
    setSelectedAddons((prev) => {
      const exists = prev.find((a) => a.name === addon.name);
      if (exists) return prev;
      return [...prev, { ...addon, quantity: 1 }];
    });
  };

  const removeTempAddon = (name) =>
    setSelectedAddons((prev) => prev.filter((a) => a.name !== name));

  const clearTempAddons = () => setSelectedAddons([]);

  // ===== FUNGSI REMOVE ITEM KHUSUS =====
  const removeItems = (itemsToRemove) => {
    setCart((prevCart) =>
      prevCart.filter(
        (cartItem) => !itemsToRemove.some((removed) => removed.id === cartItem.id)
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        updateToppings,
        updateAddons,
        selectedAddons,
        addTempAddon,
        removeTempAddon,
        clearTempAddons,
        removeItems, // bisa dipanggil di Checkout
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}