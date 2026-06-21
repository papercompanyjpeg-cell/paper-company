"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/components/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!selectedSize) return;
    add(product, selectedSize, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      {product.sizes.length > 1 && (
        <div className="mb-4">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
            Size — Employee Uniform Request
          </p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`border px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors ${
                  selectedSize === size
                    ? "border-black bg-black text-white"
                    : "border-gray-200 text-gray-600 hover:border-black"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleAdd}
        className="w-full bg-black text-white text-xs font-mono uppercase tracking-widest py-4 hover:bg-gray-900 transition-colors"
      >
        {added ? "Added to Department →" : "Add to Department"}
      </button>
      <p className="text-[10px] font-mono text-gray-300 mt-2 text-center">
        Adding to cart = filing an internal requisition.
      </p>
    </div>
  );
}
