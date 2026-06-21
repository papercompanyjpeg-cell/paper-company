import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Looks — Paper Company™",
  description: "Visual records. Internal use only.",
};

const placeholders = Array.from({ length: 9 }, (_, i) => i + 1);

export default function LooksPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      <div className="mb-12">
        <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
          Visual Archive — Drop 001
        </p>
        <h1 className="text-3xl font-serif mb-2">Looks</h1>
        <p className="text-xs font-mono text-gray-400">
          Internal photo documentation. Distribution restricted.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {placeholders.map((i) => (
          <div
            key={i}
            className="aspect-square bg-gray-50 border border-gray-100 flex items-center justify-center"
          >
            <div className="text-center">
              <p className="text-[9px] font-mono text-gray-200 uppercase tracking-widest">
                PHOTO {String(i).padStart(3, "0")}
              </p>
              <p className="text-[8px] font-mono text-gray-200 mt-1">
                [Image Pending]
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-gray-200 pt-6">
        <p className="text-xs font-mono text-gray-400">
          Photography documentation scheduled for next fiscal quarter.
        </p>
        <p className="text-[11px] font-mono text-gray-300 mt-1">
          写真資料の整備は次の会計四半期に予定されています。
        </p>
      </div>

    </div>
  );
}
