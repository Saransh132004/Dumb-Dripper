import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

// ✅ Define the product type used across the app
export type ProductType = {
  id: number;
  images: string[];
  title: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  badge: string;
  category: string;
  description: string;
  color?: string;
  size?: string;
  quantity?: number;
};

type CartContextType = {
  cart: ProductType[];
  cartItems: ProductType[]; // ✅ This needs to match the value returned
  addToCart: (product: ProductType) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<ProductType[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      setCart(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    const handleStorage = () => {
      const stored = localStorage.getItem("cart");
      if (stored) {
        setCart(JSON.parse(stored));
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addToCart = (product: ProductType) => {
    const existing = cart.find(
      (item) =>
        item.id === product.id &&
        item.size === product.size &&
        item.color === product.color
    );

    let updatedCart;

    if (existing) {
      updatedCart = cart.map((item) =>
        item.id === product.id &&
        item.size === product.size &&
        item.color === product.color
          ? { ...item, quantity: (item.quantity ?? 1) + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <CartContext.Provider value={{ cart, cartItems: cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
