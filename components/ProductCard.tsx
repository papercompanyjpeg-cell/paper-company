import Link from "next/link";
import { Product } from "@/data/products";
import { formatPrice } from "@/lib/formatPrice";
import StatusBadge from "./StatusBadge";

export default function ProductCard({ product }: { product: Product }) {
  const unavailable = product.status === "bankrupt" || product.status === "sold-out";

  return (
    <Link
      href={`/product/${product.slug}`}
      className={`group block border border-gray-200 bg-white hover:border-black transition-colors ${unavailable ? "opacity-60" : ""}`}
    >
      <div className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-gray-200 text-xs font-mono uppercase tracking-widest">
          [No Image On File]
        </div>
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="mb-2">
          <StatusBadge status={product.status} />
        </div>
        <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-1">
          {product.companyName}
        </p>
        <h3 className="text-sm font-serif text-black leading-snug mb-2 group-hover:underline">
          {product.name}
        </h3>
        <p className="text-sm font-mono text-black">
          {formatPrice(product.price, product.currency)}
        </p>
        {product.sizes.length > 1 && (
          <p className="text-[11px] font-mono text-gray-400 mt-1">
            {product.sizes.join(" / ")}
          </p>
        )}
      </div>
    </Link>
  );
}
