"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartContext";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/looks", label: "Looks" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const { count, openCart } = useCart();

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Paper Company"
              width={160}
              height={40}
              className="h-8 w-auto"
              onError={() => {}}
              priority
            />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            className="relative text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
          >
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-black text-white text-[9px] font-mono w-4 h-4 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden border-t border-gray-100 px-6 py-2 flex gap-4 overflow-x-auto">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-[11px] font-mono uppercase tracking-widest text-gray-500 whitespace-nowrap"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
