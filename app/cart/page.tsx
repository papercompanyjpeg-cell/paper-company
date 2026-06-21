"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { formatPrice } from "@/lib/formatPrice";

export default function CartPage() {
  const { items, total, remove, update } = useCart();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
          INTERNAL MEMO — HR / PROCUREMENT DEPT.
        </p>
        <h1 className="text-3xl font-serif">Department Requisitions</h1>
        <p className="text-xs font-mono text-gray-400 mt-2">
          Items currently assigned to your department.
          <br />
          現在、あなたの部署に割り当てられている備品です。
        </p>
      </div>

      {items.length === 0 ? (
        <div className="border border-gray-200 p-12 text-center">
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2">
            No items on requisition.
          </p>
          <p className="text-[11px] font-mono text-gray-300 mb-6">
            Your department has submitted no requests.
          </p>
          <Link
            href="/shop"
            className="text-xs font-mono uppercase tracking-widest text-black border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors"
          >
            Browse Employee Requisitions →
          </Link>
        </div>
      ) : (
        <>
          <div className="border-t border-gray-200">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-6 py-6 border-b border-gray-100"
              >
                <div className="w-20 h-20 bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                  <span className="text-[9px] font-mono text-gray-200">[IMG]</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-0.5">
                    {item.product.companyName}
                  </p>
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="text-sm font-serif hover:underline block"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-[11px] font-mono text-gray-400 mt-0.5">
                    Size: {item.size}
                  </p>
                  <p className="text-sm font-mono mt-1">
                    {formatPrice(item.product.price)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="flex items-center border border-gray-200">
                    <button
                      onClick={() =>
                        update(item.product.id, item.size, item.quantity - 1)
                      }
                      className="w-8 h-8 text-xs font-mono flex items-center justify-center hover:bg-gray-50"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-xs font-mono">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        update(item.product.id, item.size, item.quantity + 1)
                      }
                      className="w-8 h-8 text-xs font-mono flex items-center justify-center hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-sm font-mono font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                  <button
                    onClick={() => remove(item.product.id, item.size)}
                    className="text-[10px] font-mono text-gray-300 uppercase tracking-widest hover:text-red-600 transition-colors"
                  >
                    Cancel Request
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border border-gray-200 p-6">
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-4">
              Requisition Summary
            </p>
            <div className="flex justify-between text-sm font-mono mb-6">
              <span className="text-gray-500">Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <p className="text-[10px] font-mono text-gray-300 mb-4">
              Taxes and shipping calculated at checkout. International shipping: coming soon.
            </p>

            {/* TODO: Replace onClick with Shopify Checkout URL or Stripe payment link */}
            <button
              className="w-full bg-black text-white text-xs font-mono uppercase tracking-widest py-4 hover:bg-gray-900 transition-colors"
              onClick={() => alert("Shopify / Stripe integration pending. Your procurement request has been noted.")}
            >
              Proceed to Checkout
            </button>
            <p className="text-[10px] font-mono text-gray-300 text-center mt-2">
              Shopify / Stripe integration pending.
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <p className="text-xs font-mono text-gray-400">
                Your employment has been temporarily approved.
              </p>
              <p className="text-[11px] font-mono text-gray-300 mt-1">
                あなたの一時的な入社が承認されました。
              </p>
              <p className="text-[11px] font-mono text-gray-300 mt-1">
                退職通知は、予告なく同封される場合があります。
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
