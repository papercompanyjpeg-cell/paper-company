import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center">
      <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-4">
        Error 404 — DEPT. NOT FOUND
      </p>
      <h1 className="text-4xl font-serif mb-4">Department Not Found</h1>
      <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-md mx-auto">
        The department you are looking for has either been dissolved, outsourced,
        or never existed.
      </p>
      <p className="text-xs font-mono text-gray-300 mb-10">
        お探しの部署は解散、外部委託、または最初から存在しなかった可能性があります。
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="bg-black text-white text-xs font-mono uppercase tracking-widest px-6 py-3 hover:bg-gray-900 transition-colors"
        >
          Return to HQ
        </Link>
        <Link
          href="/shop"
          className="border border-gray-300 text-gray-500 text-xs font-mono uppercase tracking-widest px-6 py-3 hover:border-black hover:text-black transition-colors"
        >
          Browse Open Positions
        </Link>
      </div>
    </div>
  );
}
