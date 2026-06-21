import { siteCopy } from "@/data/siteCopy";

export default function Disclaimer() {
  return (
    <div className="border border-gray-200 bg-gray-50 px-4 py-3 text-[11px] text-gray-500 font-mono leading-relaxed">
      <p>{siteCopy.disclaimer.ja}</p>
      <p className="mt-1">{siteCopy.disclaimer.en}</p>
    </div>
  );
}
