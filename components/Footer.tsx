import Link from "next/link";
import { siteCopy } from "@/data/siteCopy";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
              Paper Company™
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              {siteCopy.about.closingJa}
              <br />
              {siteCopy.about.closing}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
              Navigation
            </p>
            <div className="space-y-2">
              {[
                { href: "/shop", label: "Shop the Drop" },
              { href: "/film", label: "Film" },
                { href: "/archive", label: "Bankruptcy Archive" },
                { href: "/about", label: "About" },
                { href: "/faq", label: "FAQ" },
                { href: "/legal", label: "Legal" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block text-xs font-mono text-gray-500 hover:text-black transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
              Status
            </p>
            <p className="text-[11px] font-mono text-red-600">
              Bankruptcy filing in progress. Please stand by.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <p className="text-[10px] font-mono text-gray-300 leading-relaxed">
            {siteCopy.disclaimer.ja}
            <br />
            {siteCopy.disclaimer.en}
          </p>
          <p className="text-[10px] font-mono text-gray-300 mt-3">
            © {new Date().getFullYear()} Paper Company™. All rights reserved. No assets remain.
          </p>
        </div>
      </div>
    </footer>
  );
}
