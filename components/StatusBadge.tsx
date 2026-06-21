import { ProductStatus } from "@/data/products";
import { CompanyStatus } from "@/data/companies";

type Status = ProductStatus | CompanyStatus;

const labels: Record<string, { en: string; ja: string; color: string }> = {
  preparing: { en: "Preparing Incorporation", ja: "設立準備中", color: "text-gray-500 border-gray-300" },
  "now-hiring": { en: "Now Hiring", ja: "採用中", color: "text-gray-700 border-gray-500" },
  "in-operation": { en: "In Operation", ja: "営業中", color: "text-black border-black" },
  "filing-bankruptcy": { en: "Filing for Bankruptcy", ja: "倒産手続き中", color: "text-red-700 border-red-700" },
  bankrupt: { en: "Bankrupt", ja: "倒産済み", color: "text-red-600 border-red-600" },
  archived: { en: "Archived", ja: "保管済み", color: "text-gray-400 border-gray-300" },
  "sold-out": { en: "Sold Out", ja: "完売", color: "text-gray-400 border-gray-300" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const label = labels[status] ?? { en: status, ja: status, color: "text-gray-500 border-gray-300" };
  return (
    <span
      className={`inline-block border px-2 py-0.5 text-[10px] uppercase tracking-widest font-mono ${label.color}`}
    >
      {label.en}
    </span>
  );
}
