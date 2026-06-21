import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/formatPrice";
import StatusBadge from "@/components/StatusBadge";
import Disclaimer from "@/components/Disclaimer";
import AddToCartButton from "./AddToCartButton";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} — Paper Company™`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const unavailable = product.status === "bankrupt" || product.status === "sold-out";

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Image */}
        <div>
          <div className="aspect-square bg-gray-50 border border-gray-200 flex items-center justify-center">
            <div className="text-center">
              <p className="text-[10px] font-mono text-gray-200 uppercase tracking-widest">
                [No Image On File]
              </p>
              <p className="text-[9px] font-mono text-gray-200 mt-1">
                Internal photo documentation misplaced.
              </p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square bg-gray-50 border border-gray-100 flex items-center justify-center"
              >
                <span className="text-[9px] font-mono text-gray-200">[{i}]</span>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
            {product.companyName} — Employee Issue
          </p>
          <h1 className="text-2xl font-serif mb-3 leading-snug">{product.name}</h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-xl font-mono">
              {formatPrice(product.price, product.currency)}
            </span>
            <StatusBadge status={product.status} />
          </div>

          <div className="border-t border-gray-100 pt-4 mb-6">
            <p className="text-sm text-gray-700 leading-relaxed mb-2">
              {product.description}
            </p>
            <p className="text-xs font-mono text-gray-400 leading-relaxed">
              {product.jpDescription}
            </p>
          </div>

          {!unavailable && (
            <AddToCartButton product={product} />
          )}

          {unavailable && (
            <div className="border border-gray-200 px-4 py-3">
              <p className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                This item is no longer available.
              </p>
              <p className="text-[11px] font-mono text-gray-300 mt-1">
                Please prepare for your next job hunt.
              </p>
            </div>
          )}

          {/* Company Dossier */}
          <div className="mt-8 border-t border-gray-100 pt-6 space-y-4">
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
              — Internal Company Dossier —
            </p>

            {product.supplyReason && (
              <div>
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                  Supply Reason
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">{product.supplyReason}</p>
                {product.supplyReasonJa && (
                  <p className="text-[11px] font-mono text-gray-400 mt-1">{product.supplyReasonJa}</p>
                )}
              </div>
            )}

            {product.retirementPolicy && (
              <div>
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                  Upon Resignation / Termination
                </p>
                <p className="text-xs text-gray-600 leading-relaxed">{product.retirementPolicy}</p>
                {product.retirementPolicyJa && (
                  <p className="text-[11px] font-mono text-gray-400 mt-1">{product.retirementPolicyJa}</p>
                )}
              </div>
            )}

            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                Material
              </p>
              <p className="text-xs text-gray-400 italic">
                {product.materialNote ?? "Material details currently unavailable due to an internal document misplacement."}
              </p>
            </div>

            <div>
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                Print Method
              </p>
              <p className="text-xs text-gray-400">
                {product.printMethod ?? "To be confirmed"}
              </p>
            </div>
          </div>

          {/* Shipping */}
          <div className="mt-6 border-t border-gray-100 pt-4">
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
              Fulfillment
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Shipping timeline varies by item.
              International shipping: Coming soon (UK, France, and other regions planned).
            </p>
            <p className="text-[10px] font-mono text-gray-300 mt-2">
              A retirement notice may be enclosed without prior notice.
              / 退職通知は、予告なく同封される場合があります。
            </p>
          </div>

          {/* Disclaimer */}
          <div className="mt-6">
            <Disclaimer />
          </div>
        </div>
      </div>

      {/* Size guide */}
      {product.sizes.length > 1 && (
        <div className="mt-16 border-t border-gray-200 pt-8">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-4">
            Size Reference — Staff Uniform Guide
          </p>
          <div className="overflow-x-auto">
            <table className="text-xs font-mono w-full max-w-lg border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 pr-6 text-gray-400 font-normal uppercase tracking-widest">Size</th>
                  <th className="text-left py-2 pr-6 text-gray-400 font-normal uppercase tracking-widest">Chest (cm)</th>
                  <th className="text-left py-2 pr-6 text-gray-400 font-normal uppercase tracking-widest">Length (cm)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: "S", chest: "88–92", length: "66" },
                  { size: "M", chest: "96–100", length: "69" },
                  { size: "L", chest: "104–108", length: "72" },
                  { size: "XL", chest: "112–116", length: "75" },
                ].map((row) => (
                  <tr key={row.size} className="border-b border-gray-100">
                    <td className="py-2 pr-6 text-gray-600">{row.size}</td>
                    <td className="py-2 pr-6 text-gray-600">{row.chest}</td>
                    <td className="py-2 pr-6 text-gray-600">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] font-mono text-gray-300 mt-3">
            Size data sourced from internal HR records. Accuracy unverified following departmental restructuring.
          </p>
        </div>
      )}
    </div>
  );
}
