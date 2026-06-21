"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import {
  CartItem,
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartTotal,
  getCartCount,
} from "@/lib/cart";
import { Product } from "@/data/products";

type CartContextType = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product, size: string, quantity?: number) => void;
  remove: (productId: string, size: string) => void;
  update: (productId: string, size: string, quantity: number) => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setItems(getCart());
  }, []);

  function add(product: Product, size: string, quantity = 1) {
    setItems(addToCart(product, size, quantity));
    setIsOpen(true);
  }

  function remove(productId: string, size: string) {
    setItems(removeFromCart(productId, size));
  }

  function update(productId: string, size: string, quantity: number) {
    setItems(updateQuantity(productId, size, quantity));
  }

  return (
    <CartContext.Provider
      value={{
        items,
        count: getCartCount(items),
        total: getCartTotal(items),
        add,
        remove,
        update,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
