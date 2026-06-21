import Link from "next/link";
import { products } from "@/data/products";
import { companies } from "@/data/companies";
import ProductCard from "@/components/ProductCard";
import StatusBadge from "@/components/StatusBadge";
import Disclaimer from "@/components/Disclaimer";
import Countdown from "@/components/Countdown";
import NewsletterForm from "@/components/NewsletterForm";

export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const currentCompany = companies[0];

  return (
    <div className="max-w-5xl mx-auto px-6">

      {/* Hero */}
      <section className="py-24 md:py-36 border-b border-gray-200">
        <div className="max-w-2xl">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-6">
            DROP 001 — {currentCompany?.name ?? "Paper Company Inc."}
          </p>
          <h1 className="text-4xl md:text-6xl font-serif leading-tight text-black mb-6">
            This Company Does Not Exist.
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-2 max-w-lg">
            A fictional company making real clothes for people tired of real brands.
          </p>
          <p className="text-xs font-mono text-gray-400 mb-10 max-w-lg">
            実在しない会社が、現実に着られる服を作っています。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="bg-black text-white text-xs font-mono uppercase tracking-widest px-6 py-3 hover:bg-gray-900 transition-colors"
            >
              Shop the Drop
            </Link>
            <Link
              href="/archive"
              className="border border-black text-black text-xs font-mono uppercase tracking-widest px-6 py-3 hover:bg-black hover:text-white transition-colors"
            >
              View Bankruptcy Filing
            </Link>
            <Link
              href="/about"
              className="border border-gray-300 text-gray-500 text-xs font-mono uppercase tracking-widest px-6 py-3 hover:border-black hover:text-black transition-colors"
            >
              Enter the Office
            </Link>
          </div>
        </div>
      </section>

      {/* Back Print Quote */}
      <section className="py-16 border-b border-gray-200">
        <div className="max-w-xl">
          <p className="text-[10px] font-mono text-gray-300 uppercase tracking-widest mb-4">
            Back Print — Drop 001
          </p>
          <blockquote className="text-sm font-mono text-gray-600 leading-relaxed italic border-l-2 border-gray-200 pl-6">
            &ldquo;If we were never real, why does it still say &lsquo;Paper Company&rsquo;?
            This company does not exist.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Company Status */}
      {currentCompany && (
        <section className="py-16 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-start gap-8">
            <div className="md:w-1/2">
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
                Current Filing Status
              </p>
              <h2 className="text-xl font-serif mb-2">{currentCompany.name}</h2>
              <div className="mb-4">
                <StatusBadge status={currentCompany.status} />
              </div>
              <p className="text-xs font-mono text-gray-500 leading-relaxed max-w-sm">
                {currentCompany.bankruptcyReasonEn}
              </p>
            </div>
            <div className="md:w-1/2">
              <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
                Time Remaining
              </p>
              <Countdown targetDate="2025-12-31T23:59:59" />
              <p className="text-[10px] font-mono text-gray-300 mt-3">
                Bankruptcy proceedings may conclude at any time.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="py-16 border-b border-gray-200">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">
              Employee Requisitions
            </p>
            <h2 className="text-2xl font-serif">Drop 001</h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-mono text-gray-400 uppercase tracking-widest hover:text-black transition-colors"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Archive CTA */}
      <section className="py-16 border-b border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
          <div className="md:w-1/2">
            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
              Bankruptcy Archive
            </p>
            <h2 className="text-2xl font-serif mb-3">
              Every company ends.
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              Some just make better merch.
            </p>
          </div>
          <div className="md:w-1/2">
            <Link
              href="/archive"
              className="inline-block border border-black text-black text-xs font-mono uppercase tracking-widest px-6 py-3 hover:bg-black hover:text-white transition-colors"
            >
              View All Bankrupt Companies →
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 border-b border-gray-200">
        <div className="max-w-md">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3">
            Recruitment Notice
          </p>
          <h2 className="text-xl font-serif mb-2">
            Join the waitlist.
          </h2>
          <p className="text-xs font-mono text-gray-400 mb-6">
            Or the next company. Whichever comes first.
          </p>
          <NewsletterForm />
          <p className="text-[10px] font-mono text-gray-300 mt-2">
            Email list integration pending. Applications noted.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8">
        <Disclaimer />
      </section>

    </div>
  );
}
