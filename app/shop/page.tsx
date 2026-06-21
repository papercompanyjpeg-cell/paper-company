import { products } from "@/data/products";
import { companies } from "@/data/companies";
import ProductCard from "@/components/ProductCard";
import StatusBadge from "@/components/StatusBadge";
import Disclaimer from "@/components/Disclaimer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Drop 001 — Paper Company™",
  description: "Employee requisitions from a company that does not exist.",
};

export default function ShopPage() {
  const currentCompany = companies[0];
  const activeProducts = products.filter(
    (p) => p.status !== "bankrupt"
  );
  const soldOut = products.filter((p) => p.status === "bankrupt" || p.status === "sold-out");

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
          Current Drop
        </p>
        <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif">
              This Company Does Not Exist
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-2">
              A farewell from Paper Company Inc.&ensp;/&ensp;Paper Company Inc.からの最後のご挨拶。
            </p>
          </div>
          {currentCompany && (
            <div className="shrink-0">
              <StatusBadge status={currentCompany.status} />
            </div>
          )}
        </div>
      </div>

      {/* Products grid */}
      <div className="mb-4">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-6">
          {activeProducts.length} Items Available — Inventory unconfirmed
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {activeProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {soldOut.length > 0 && (
        <div className="mt-12">
          <p className="text-[10px] font-mono text-gray-300 uppercase tracking-widest mb-4">
            Dissolved / Sold Out
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {soldOut.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-xs font-mono text-gray-400 mb-1">
          No restock will be announced.
        </p>
        <p className="text-xs font-mono text-gray-300">
          Please prepare for your next job hunt.
        </p>
      </div>

      <div className="mt-8">
        <Disclaimer />
      </div>

    </div>
  );
}
