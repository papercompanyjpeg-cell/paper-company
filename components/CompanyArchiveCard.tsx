import { Company } from "@/data/companies";
import StatusBadge from "./StatusBadge";

export default function CompanyArchiveCard({ company }: { company: Company }) {
  return (
    <div className="border border-gray-200 bg-white p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">
            CASE FILE — {company.date ?? "Date Unknown"}
          </p>
          <h3 className="text-lg font-serif text-black">{company.name}</h3>
          {company.tagline && (
            <p className="text-xs font-mono text-gray-500 mt-1 italic">
              &ldquo;{company.tagline}&rdquo;
            </p>
          )}
        </div>
        <div className="shrink-0">
          <StatusBadge status={company.status} />
        </div>
      </div>

      {company.industry && (
        <div className="flex gap-6 text-[11px] font-mono text-gray-400 uppercase tracking-widest mb-4 border-t border-gray-100 pt-3">
          <span>Industry: {company.industry}</span>
          {company.employeeCount && <span>Staff: {company.employeeCount}</span>}
          {company.founded && <span>Est. {company.founded}</span>}
          {company.dissolved && <span>Dissolved: {company.dissolved}</span>}
        </div>
      )}

      <div className="border-l-2 border-red-200 pl-4">
        <p className="text-[10px] font-mono text-red-600 uppercase tracking-widest mb-1">
          Reason for Bankruptcy
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          {company.bankruptcyReasonEn}
        </p>
        <p className="text-xs text-gray-400 mt-2 leading-relaxed">
          {company.bankruptcyReasonJa}
        </p>
      </div>

      {company.dropTitle && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
            Associated Drop: {company.dropTitle}
          </p>
        </div>
      )}
    </div>
  );
}
