"use client";

import Link from "next/link";
import { useCart } from "./CartContext";
import { formatPrice } from "@/lib/formatPrice";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, remove, update } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={closeCart}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 flex flex-col border-l border-gray-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
              INTERNAL MEMO — HR DEPT.
            </p>
            <h2 className="text-sm font-serif">Department Requisitions</h2>
          </div>
          <button
            onClick={closeCart}
            className="text-gray-400 hover:text-black text-xl leading-none font-mono"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                Your department has no assigned items.
              </p>
              <p className="text-xs font-mono text-gray-300 mt-2">
                あなたの部署に割り当てられた備品はありません。
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">
                Items currently assigned to your department.
              </p>
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 border border-gray-100 p-3"
                >
                  <div className="w-16 h-16 bg-gray-50 flex items-center justify-center text-[9px] font-mono text-gray-300 shrink-0">
                    [IMG]
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-serif leading-snug">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] font-mono text-gray-400 mt-0.5">
                      Size: {item.size}
                    </p>
                    <p className="text-xs font-mono mt-1">
                      {formatPrice(item.product.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          update(item.product.id, item.size, item.quantity - 1)
                        }
                        className="w-6 h-6 border border-gray-200 text-xs font-mono flex items-center justify-center hover:border-black"
                      >
                        −
                      </button>
                      <span className="text-xs font-mono w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          update(item.product.id, item.size, item.quantity + 1)
                        }
                        className="w-6 h-6 border border-gray-200 text-xs font-mono flex items-center justify-center hover:border-black"
                      >
                        +
                      </button>
                      <button
                        onClick={() => remove(item.product.id, item.size)}
                        className="ml-auto text-[10px] font-mono text-gray-300 hover:text-red-600 uppercase tracking-widest"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex justify-between text-sm font-mono mb-4">
              <span className="text-gray-500 uppercase tracking-widest text-xs">
                Total
              </span>
              <span className="text-black">{formatPrice(total)}</span>
            </div>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block w-full bg-black text-white text-center text-xs font-mono uppercase tracking-widest py-3 hover:bg-gray-900 transition-colors"
            >
              View Department Requisitions
            </Link>
            {/* TODO: Replace with Shopify Checkout URL or Stripe payment link */}
            <button
              className="block w-full border border-black text-black text-center text-xs font-mono uppercase tracking-widest py-3 mt-2 hover:bg-black hover:text-white transition-colors"
              onClick={() => alert("Shopify / Stripe integration pending.")}
            >
              Proceed to Checkout
            </button>
            <p className="text-[10px] font-mono text-gray-300 text-center mt-2">
              Shopify / Stripe integration pending. Procurement request noted.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
