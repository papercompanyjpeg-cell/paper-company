"use client";

import { Product } from "@/data/products";

export type CartItem = {
  product: Product;
  size: string;
  quantity: number;
};

const CART_KEY = "paper-company-cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(product: Product, size: string, quantity = 1): CartItem[] {
  const cart = getCart();
  const existing = cart.find(
    (i) => i.product.id === product.id && i.size === size
  );
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ product, size, quantity });
  }
  saveCart(cart);
  return cart;
}

export function removeFromCart(productId: string, size: string): CartItem[] {
  const cart = getCart().filter(
    (i) => !(i.product.id === productId && i.size === size)
  );
  saveCart(cart);
  return cart;
}

export function updateQuantity(
  productId: string,
  size: string,
  quantity: number
): CartItem[] {
  const cart = getCart();
  const item = cart.find(
    (i) => i.product.id === productId && i.size === size
  );
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId, size);
    }
    item.quantity = quantity;
    saveCart(cart);
  }
  return cart;
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}
