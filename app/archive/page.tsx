import { companies, archivedCompanies } from "@/data/companies";
import CompanyArchiveCard from "@/components/CompanyArchiveCard";
import StatusBadge from "@/components/StatusBadge";
import Disclaimer from "@/components/Disclaimer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bankruptcy Archive — Paper Company™",
  description: "Every company ends. Some just make better merch.",
};

export default function ArchivePage() {
  const all = [...companies, ...archivedCompanies];

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
          倒産ログ — Bankruptcy Archive
        </p>
        <h1 className="text-3xl md:text-4xl font-serif mb-4">
          Bankruptcy Archive
        </h1>
        <p className="text-sm text-gray-500">
          Every company ends. Some just make better merch.
        </p>
      </div>

      {/* Status legend */}
      <div className="flex flex-wrap gap-3 mb-10 pb-6 border-b border-gray-200">
        {(["in-operation", "filing-bankruptcy", "bankrupt", "archived"] as const).map((s) => (
          <StatusBadge key={s} status={s} />
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        {all.map((company) => (
          <CompanyArchiveCard key={company.id} company={company} />
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-xs font-mono text-gray-400">
          Archive updated following each bankruptcy filing.
        </p>
        <p className="text-[11px] font-mono text-gray-300 mt-1">
          各倒産手続き完了後にアーカイブが更新されます。
        </p>
      </div>

      <div className="mt-6">
        <Disclaimer />
      </div>

    </div>
  );
}
